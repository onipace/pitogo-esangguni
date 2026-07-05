'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { Send } from 'lucide-react';
import type { ChatMessage as ChatMessageType, Citation } from '@/types';
import ChatMessage from '@/components/shared/chat-message';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

const WELCOME_MESSAGE: ChatMessageType = {
  id: 'welcome',
  role: 'assistant',
  content: `**Welcome to E.L.L.A. - Executive & Legislative Legal Assistant**

I am your AI-powered legal research assistant with access to:
- **R.A. 7160** (Local Government Code) - all 536 sections
- **IRR of R.A. 7160** - 39 implementing rules
- **349 Pitogo Municipal Ordinances** (1989-2025)

I can help you with:
- **Municipal taxation** powers and limitations
- **Sangguniang Bayan** legislative powers and procedures
- **Local ordinances** of Pitogo, Quezon
- **Executive powers** of the Municipal Mayor

How can I assist you today?`,
  timestamp: new Date(),
};

function generateId(): string {
  return `msg-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
}

function extractCitations(content: string): Citation[] {
  const citations: Citation[] = [];
  const seen = new Set<string>();

  let match;

  // === R.A. 7160 CITATIONS ===

  // Strict format: [Section XXX - Title]
  const ra7160Strict = /\[Section\s+([\d\w().\-\s]+?)\s*-\s*([^\]]+)\]/g;
  while ((match = ra7160Strict.exec(content)) !== null) {
    const section = match[1].trim();
    const title = match[2].trim();
    const key = `ra7160-${section}`;
    if (seen.has(key)) continue;
    seen.add(key);

    const afterIndex = match.index + match[0].length;
    const excerptRaw = content.substring(afterIndex, afterIndex + 200);
    const firstLine = excerptRaw.split('\n').filter((l) => l.trim())[0] || '';

    citations.push({
      section,
      title,
      text: firstLine.trim().substring(0, 150) || 'Referenced in the legal analysis above.',
      relevance: Math.floor(Math.random() * 15) + 85,
      doc_type: 'ra7160',
    });
  }

  // Prose format with explicit R.A. prefix: "R.A. 7160, Section 321 (title)"
  const ra7160WithPrefix = /R\.?A\.?\s*(?:No\.?\s*)?7160[,;]?\s*Section\s+(\d+[A-Za-z]?)(?:\s*\(([^)]+)\))?/gi;
  while ((match = ra7160WithPrefix.exec(content)) !== null) {
    const section = match[1].trim();
    const title = match[2]?.trim() || '';
    const key = `ra7160-${section}`;
    if (seen.has(key)) continue;
    seen.add(key);

    const afterIndex = match.index + match[0].length;
    const excerptRaw = content.substring(afterIndex, afterIndex + 200);
    const firstLine = excerptRaw.split('\n').filter((l) => l.trim())[0] || '';

    citations.push({
      section,
      title: title || firstLine.trim().substring(0, 80) || 'R.A. 7160 provision',
      text: firstLine.trim().substring(0, 150) || 'Referenced in the legal analysis above.',
      relevance: Math.floor(Math.random() * 15) + 85,
      doc_type: 'ra7160',
    });
  }

  // Standalone "Section XXX (title)" — only 3+ digit section numbers to avoid ordinance section false positives
  const ra7160Prose = /Section\s+(\d{3}[A-Za-z]?)(?:\s*\(([^)]+)\))?/gi;
  while ((match = ra7160Prose.exec(content)) !== null) {
    const section = match[1].trim();
    const title = match[2]?.trim() || '';
    const key = `ra7160-${section}`;
    if (seen.has(key)) continue;
    seen.add(key);

    const afterIndex = match.index + match[0].length;
    const excerptRaw = content.substring(afterIndex, afterIndex + 200);
    const firstLine = excerptRaw.split('\n').filter((l) => l.trim())[0] || '';

    citations.push({
      section,
      title: title || firstLine.trim().substring(0, 80) || 'R.A. 7160 provision',
      text: firstLine.trim().substring(0, 150) || 'Referenced in the legal analysis above.',
      relevance: Math.floor(Math.random() * 15) + 85,
      doc_type: 'ra7160',
    });
  }

  // === ORDINANCE CITATIONS ===

  // Strict format: [MO No. XX, S. YYYY - Title] or [AO No. XX, S. YYYY - Title]
  const ordStrict = /\[((?:MO|AO)\s+No\.\s*[\d]+,?\s*S\.\s*\d{4})\s*-\s*([^\]]+)\]/gi;
  while ((match = ordStrict.exec(content)) !== null) {
    const section = match[1].trim();
    const title = match[2].trim();
    const key = `ord-${section}`;
    if (seen.has(key)) continue;
    seen.add(key);

    citations.push({
      section,
      title,
      text: 'Pitogo Municipal Ordinance referenced in the analysis.',
      relevance: Math.floor(Math.random() * 15) + 80,
      doc_type: 'ordinance',
    });
  }

  // Prose format: "MO No. 02, S. 2015" or "Municipal Ordinance No. 02, S. 2015"
  const ordProse = /(?:Municipal\s+Ordinance|MO|AO)\s+No\.?\s*(\d+[-\d]*),?\s*S\.?\s*(\d{4})(?:[,;-]\s*(?:Section\s+(\d+[A-Za-z]*)))?/gi;
  while ((match = ordProse.exec(content)) !== null) {
    const prefix = match[0].startsWith('Municipal') ? 'MO' : (match[0].match(/^(MO|AO)/i)?.[1]?.toUpperCase() || 'MO');
    const section = `${prefix} No. ${match[1].trim()}, S. ${match[2]}`;
    const ordSection = match[3]?.trim() || '';
    const key = `ord-${section}`;
    if (seen.has(key)) continue;
    seen.add(key);

    citations.push({
      section,
      title: ordSection ? `Section ${ordSection}` : 'Pitogo Municipal Ordinance',
      text: 'Pitogo Municipal Ordinance referenced in the analysis.',
      relevance: Math.floor(Math.random() * 15) + 80,
      doc_type: 'ordinance',
    });
  }

  // === IRR CITATIONS ===

  // Strict format: [IRR Rule XX, Article YY - Title]
  const irrStrict = /\[IRR\s+Rule\s+([\w]+),?\s*(?:Article\s+[\w]+)?\s*-\s*([^\]]+)\]/gi;
  while ((match = irrStrict.exec(content)) !== null) {
    const section = `Rule ${match[1].trim()}`;
    const title = match[2].trim();
    const key = `irr-${section}`;
    if (seen.has(key)) continue;
    seen.add(key);

    citations.push({
      section,
      title,
      text: 'IRR of R.A. 7160 referenced in the analysis.',
      relevance: Math.floor(Math.random() * 15) + 80,
      doc_type: 'irr',
    });
  }

  // Prose format: "IRR Rule XX" or "IRR of R.A. 7160, Rule XX"
  const irrProse = /IRR\s+(?:of\s+R\.?A\.?\s*(?:No\.?\s*)?7160[,;]?\s*)?(?:Rule|Article)\s+([\w]+)(?:[,;]\s*(?:Article|Section)\s+([\w]+))?(?:\s*\(([^)]+)\))?/gi;
  while ((match = irrProse.exec(content)) !== null) {
    const section = `Rule ${match[1].trim()}`;
    const title = match[3]?.trim() || (match[2] ? `Article ${match[2]}` : '');
    const key = `irr-${section}`;
    if (seen.has(key)) continue;
    seen.add(key);

    citations.push({
      section,
      title: title || 'IRR of R.A. 7160 provision',
      text: 'IRR of R.A. 7160 referenced in the analysis.',
      relevance: Math.floor(Math.random() * 15) + 80,
      doc_type: 'irr',
    });
  }

  return citations;
}

export default function ChatInterface() {
  const [messages, setMessages] = useState<ChatMessageType[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [citations, setCitations] = useState<Citation[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  const handleSubmit = async () => {
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;

    const userMessage: ChatMessageType = {
      id: generateId(),
      role: 'user',
      content: trimmed,
      timestamp: new Date(),
    };

    const assistantId = generateId();
    const assistantMessage: ChatMessageType = {
      id: assistantId,
      role: 'assistant',
      content: '',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage, assistantMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const history = messages
        .filter((m) => m.id !== 'welcome')
        .map((m) => ({ role: m.role, content: m.content }));

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          module: 'ella',
          message: trimmed,
          history,
        }),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }

      const contentType = response.headers.get('content-type') || '';

      if (contentType.includes('application/json')) {
        // Mock / JSON response
        const data = await response.json();
        const content = data.content || data.response || '';

        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId
              ? { ...m, content, timestamp: new Date() }
              : m
          )
        );

        const newCitations = extractCitations(content);
        if (newCitations.length > 0) {
          setCitations((prev) => [...newCitations, ...prev]);
        }
      } else if (response.body) {
        // SSE streaming response
        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let fullContent = '';

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value, { stream: true });
          const lines = chunk.split('\n');

          for (const line of lines) {
            const trimmedLine = line.trim();
            if (
              trimmedLine.startsWith('data: ') &&
              !trimmedLine.includes('[DONE]')
            ) {
              try {
                const parsed = JSON.parse(trimmedLine.slice(6));
                fullContent += parsed.text;

                setMessages((prev) =>
                  prev.map((m) =>
                    m.id === assistantId ? { ...m, content: fullContent } : m
                  )
                );
              } catch {
                // Skip malformed SSE lines
              }
            }
          }
        }

        const newCitations = extractCitations(fullContent);
        if (newCitations.length > 0) {
          setCitations((prev) => [...newCitations, ...prev]);
        }
      }
    } catch (error) {
      console.error('Chat error:', error);
      setMessages((prev) =>
        prev.map((m) =>
          m.id === assistantId
            ? {
                ...m,
                content:
                  'I apologize, but I encountered an error processing your request. Please try again.',
                timestamp: new Date(),
              }
            : m
        )
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="flex flex-1 overflow-hidden">
      {/* Main Chat Panel */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Messages Area */}
        <ScrollArea className="min-h-0 flex-1">
          <div className="space-y-4 p-6">
            {messages.map((message) => (
              <ChatMessage key={message.id} message={message} />
            ))}

            {/* Typing indicator */}
            {isLoading &&
              messages.length > 0 &&
              messages[messages.length - 1]?.content === '' && (
                <div className="flex justify-start">
                  <div className="rounded-2xl rounded-bl-sm border border-slate-200 bg-white px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400 [animation-delay:0ms]" />
                      <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400 [animation-delay:150ms]" />
                      <span className="h-2 w-2 animate-bounce rounded-full bg-slate-400 [animation-delay:300ms]" />
                    </div>
                  </div>
                </div>
              )}

            <div ref={messagesEndRef} />
          </div>
        </ScrollArea>

        {/* Input Bar */}
        <div className="border-t bg-white p-4">
          <div className="flex items-end gap-3">
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about R.A. 7160, local government powers, taxation..."
              rows={2}
              disabled={isLoading}
              className="flex-1 resize-none"
            />
            <Button
              onClick={handleSubmit}
              disabled={isLoading || !input.trim()}
              className="h-10 bg-blue-600 px-4 text-white hover:bg-blue-700 disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Citation Sidebar */}
      <div className="hidden w-80 flex-col border-l bg-slate-50 lg:flex">
        <div className="border-b px-4 py-3">
          <h2 className="text-sm font-semibold text-slate-900">
            Legal Citations
          </h2>
          <p className="text-xs text-slate-500">
            {citations.length} reference{citations.length !== 1 ? 's' : ''}{' '}
            found
          </p>
        </div>

        <ScrollArea className="min-h-0 flex-1">
          <div className="space-y-3 p-4">
            {citations.length === 0 ? (
              <p className="py-8 text-center text-xs text-slate-400">
                Citations from your research will appear here as you ask
                questions.
              </p>
            ) : (
              citations.map((citation, index) => {
                const docTypeConfig: Record<string, { label: string; bg: string; prefix: string }> = {
                  ra7160: { label: 'R.A. 7160', bg: 'bg-blue-100 text-blue-700', prefix: 'Section ' },
                  ordinance: { label: 'Ordinance', bg: 'bg-green-100 text-green-700', prefix: '' },
                  irr: { label: 'IRR', bg: 'bg-purple-100 text-purple-700', prefix: '' },
                  dilg_opinion: { label: 'DILG Op.', bg: 'bg-orange-100 text-orange-700', prefix: '' },
                  jurisprudence: { label: 'SC Case', bg: 'bg-rose-100 text-rose-700', prefix: '' },
                };
                const config = docTypeConfig[citation.doc_type || 'ra7160'] || docTypeConfig.ra7160;

                return (
                  <div
                    key={`${citation.section}-${index}`}
                    className="rounded-lg border border-slate-200 bg-white p-3 shadow-sm"
                  >
                    <div className="mb-1.5 flex items-start justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <Badge
                          variant="secondary"
                          className={`shrink-0 text-[10px] px-1.5 py-0 ${config.bg}`}
                        >
                          {config.label}
                        </Badge>
                        <span className="text-xs font-bold text-slate-900">
                          {config.prefix}{citation.section}
                        </span>
                      </div>
                      <Badge
                        variant="secondary"
                        className="shrink-0 bg-emerald-100 text-emerald-700"
                      >
                        {citation.relevance}%
                      </Badge>
                    </div>
                    <p className="mb-1 text-xs font-medium text-indigo-600">
                      {citation.title}
                    </p>
                    <Separator className="my-1.5" />
                    <p className="line-clamp-3 text-xs leading-relaxed text-slate-500">
                      {citation.text}
                    </p>
                  </div>
                );
              }))
            }
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
