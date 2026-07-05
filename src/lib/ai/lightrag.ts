/**
 * LightRAG Client - Queries the LightRAG knowledge graph service
 * for semantic + graph-based legal retrieval.
 *
 * The service runs as a Docker container alongside eSangguni.
 * Falls back gracefully if the service is unavailable.
 */

const LIGHTRAG_URL = process.env.LIGHTRAG_SERVICE_URL || "http://lightrag-service:8020";
const LIGHTRAG_TIMEOUT = 30000; // 30s timeout

export interface LightRAGResponse {
  context: string;
  mode: string;
  query_time_ms: number;
  sources: string[];
}

export interface LightRAGHybridResponse {
  merged_context: string;
  lightrag_context: string;
  bm25_context: string;
  query_time_ms: number;
}

/**
 * Query LightRAG for semantic + graph-based retrieval context.
 * Returns null if the service is unavailable (graceful fallback).
 */
export async function queryLightRAG(
  question: string,
  assistant: "ella" | "obra" | "yala",
  mode = "hybrid"
): Promise<LightRAGResponse | null> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), LIGHTRAG_TIMEOUT);

    const res = await fetch(`${LIGHTRAG_URL}/query`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        question,
        mode,
        top_k: assistant === "yala" ? 5 : 8,
        assistant,
      }),
      signal: controller.signal,
    });

    clearTimeout(timeout);

    if (!res.ok) {
      console.error(`[LightRAG] Query failed: ${res.status} ${res.statusText}`);
      return null;
    }

    return await res.json();
  } catch (error) {
    // Graceful fallback - LightRAG being down should not break the chat
    console.warn(`[LightRAG] Service unavailable: ${error instanceof Error ? error.message : "Unknown error"}`);
    return null;
  }
}

/**
 * Query LightRAG with hybrid endpoint (combined with BM25 results).
 */
export async function queryLightRAGHybrid(
  question: string,
  bm25Results?: Array<{ title: string; snippet: string }>
): Promise<LightRAGHybridResponse | null> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), LIGHTRAG_TIMEOUT);

    const res = await fetch(`${LIGHTRAG_URL}/query/hybrid`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        question,
        bm25_results: bm25Results,
        top_k: 10,
      }),
      signal: controller.signal,
    });

    clearTimeout(timeout);

    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

/**
 * Health check - verify LightRAG service is reachable.
 */
export async function checkLightRAGHealth(): Promise<boolean> {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);

    const res = await fetch(`${LIGHTRAG_URL}/health`, { signal: controller.signal });
    clearTimeout(timeout);

    if (!res.ok) return false;
    const data = await res.json();
    return data.status === "healthy" && data.rag_loaded === true;
  } catch {
    return false;
  }
}
