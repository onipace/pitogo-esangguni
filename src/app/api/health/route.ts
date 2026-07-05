import { NextResponse } from "next/server";
import * as fs from "fs";
import * as path from "path";

interface HealthDoc {
  doc_type: string;
  [key: string]: unknown;
}

interface HealthResponse {
  status: "ok" | "degraded" | "error";
  timestamp: number;
  instance: string;
  knowledge_base: {
    total_docs: number;
    by_type: Record<string, number>;
    index_loaded: boolean;
  };
  uptime_seconds: number;
}

const startTime = Date.now();

function getKBStats(): HealthResponse["knowledge_base"] {
  // Try multiple possible paths for the search index (standalone build CWD may differ)
  const candidates = [
    path.join(process.cwd(), "src/lib/data/search-index.json"),
    "/app/src/lib/data/search-index.json",
    path.join(process.cwd(), ".next/standalone/src/lib/data/search-index.json"),
  ];

  for (const indexPath of candidates) {
    try {
      if (!fs.existsSync(indexPath)) continue;
      const docs: HealthDoc[] = JSON.parse(
        fs.readFileSync(indexPath, "utf-8")
      );
      const byType: Record<string, number> = {};
      for (const doc of docs) {
        const type = doc.doc_type || "unknown";
        byType[type] = (byType[type] || 0) + 1;
      }
      return { total_docs: docs.length, by_type: byType, index_loaded: true };
    } catch {
      continue;
    }
  }
  return { total_docs: 0, by_type: {}, index_loaded: false };
}

export async function GET() {
  const kb = getKBStats();
  const status: HealthResponse["status"] = kb.index_loaded ? "ok" : "degraded";

  return NextResponse.json({
    status,
    timestamp: Date.now(),
    instance: process.env.INSTANCE_ROLE || "app",
    knowledge_base: kb,
    uptime_seconds: Math.floor((Date.now() - startTime) / 1000),
  });
}
