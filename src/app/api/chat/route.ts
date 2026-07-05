import { NextResponse } from 'next/server';
import { searchDocuments, buildRAGContext, getYalaKnowledgeContext, getHybridContext } from '@/lib/ai/rag';
import { ELLA_SYSTEM_PROMPT, YALA_SYSTEM_PROMPT } from '@/lib/ai/prompts';
import { streamChatResponse } from '@/lib/ai/llm';
import { validateAllCitations } from '@/lib/ai/citation-validator';
import type { Citation } from '@/types';

interface ChatRequestBody {
  module: 'ella' | 'yala';
  message: string;
  history: { role: string; content: string }[];
}

export async function POST(request: Request) {
  try {
    const body: ChatRequestBody = await request.json();
    const { module, message, history } = body;

    // Check if API key is configured
    const apiKey = process.env.OPENROUTER_API_KEY;
    if (!apiKey || apiKey === 'your-api-key-here') {
      return NextResponse.json(
        { error: 'AI service not configured. Set OPENROUTER_API_KEY.' },
        { status: 503 }
      );
    }

    const systemPrompt =
      module === 'ella' ? ELLA_SYSTEM_PROMPT : YALA_SYSTEM_PROMPT;

    let ragContext: string | undefined;
    let searchResults: Awaited<ReturnType<typeof searchDocuments>> | undefined;

    if (module === 'ella') {
      // Hybrid RAG: BM25 + LightRAG knowledge graph for legal research
      ragContext = await getHybridContext(message, 'ella', { limit: 6 });
      // Also get raw search results for citation enrichment
      searchResults = searchDocuments(message, { limit: 6 });
    } else if (module === 'yala') {
      // YALA: knowledge base context + hybrid legal context
      const knowledgeContext = getYalaKnowledgeContext(message);
      const hybridContext = await getHybridContext(message, 'yala', {
        docTypes: ['ordinance', 'ra7160'],
        limit: 3,
      });
      ragContext = [knowledgeContext, hybridContext].filter(Boolean).join('\n\n---\n\n') || undefined;
      searchResults = searchDocuments(message, { docTypes: ['ordinance', 'ra7160'], limit: 3 });
    }

    // Build messages array from history + new message
    const messages: { role: 'user' | 'assistant'; content: string }[] = [
      ...history
        .filter((h) => h.role === 'user' || h.role === 'assistant')
        .map((h) => ({
          role: h.role as 'user' | 'assistant',
          content: h.content,
        })),
      { role: 'user' as const, content: message },
    ];

    const stream = await streamChatResponse(systemPrompt, messages, ragContext);

    // Create a readable stream for the response
    const encoder = new TextEncoder();
    const readableStream = new ReadableStream({
      async start(controller) {
        try {
          // Collect the full response text for post-stream citation validation
          let fullText = '';

          for await (const chunk of stream) {
            const content = chunk.choices[0]?.delta?.content;
            if (content) {
              fullText += content;
              controller.enqueue(
                encoder.encode(`data: ${JSON.stringify({ text: content })}\n\n`)
              );
            }
          }

          // Post-stream citation validation for ELLA responses
          if (module === 'ella' && fullText) {
            const validationResult = validateAllCitations(fullText);

            // Build enriched citations array from search results + validation
            const citations: Citation[] = searchResults
              ? searchResults.slice(0, 5).map((r) => {
                  // Check if this search result was cited in the response
                  const citedSection = validationResult.citations.find(
                    (c) =>
                      c.reference.docType === r.doc_type &&
                      (c.reference.sectionNumber === r.section_number ||
                        c.reference.sectionNumber === r.ordinance_number)
                  );

                  return {
                    section: r.section_number || r.ordinance_number || r.id,
                    title: r.title,
                    text: r.snippet,
                    relevance: r.relevance,
                    doc_type: r.doc_type,
                    verified: citedSection ? citedSection.verified : true,
                    confidence: citedSection ? citedSection.confidence : 'high',
                    doc_id: citedSection?.docId || r.id,
                  };
                })
              : [];

            // If there are unverified citations not covered by search results, add warnings
            for (const unverified of validationResult.unverified) {
              const alreadyIncluded = citations.some(
                (c) => c.section === unverified.reference.sectionNumber
              );
              if (!alreadyIncluded) {
                citations.push({
                  section: unverified.reference.sectionNumber,
                  title: unverified.title || 'Unverified Citation',
                  text: unverified.reference.raw,
                  relevance: 0,
                  doc_type: unverified.reference.docType,
                  verified: false,
                  confidence: unverified.confidence,
                  doc_id: unverified.docId || undefined,
                });
              }
            }

            if (citations.length > 0) {
              controller.enqueue(
                encoder.encode(`data: ${JSON.stringify({ citations })}\n\n`)
              );
            }
          }

          controller.enqueue(encoder.encode('data: [DONE]\n\n'));
          controller.close();
        } catch (err) {
          controller.error(err);
        }
      },
    });

    return new Response(readableStream, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        Connection: 'keep-alive',
      },
    });
  } catch (error) {
    console.error('Chat API error:', error);
    const message =
      error instanceof Error ? error.message : 'An error occurred processing your request.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
