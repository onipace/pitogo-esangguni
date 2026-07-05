import { NextRequest, NextResponse } from "next/server";
import { getDocumentFullText } from "@/lib/ai/rag";
import { getOrdinancePublishConfig } from "@/lib/data/cms";
import * as fs from "fs";
import * as path from "path";
import type { SearchIndex, DocumentRecord } from "@/types";

let cachedOrdinances: DocumentRecord[] | null = null;

function getAllOrdinances(): DocumentRecord[] {
  if (cachedOrdinances) return cachedOrdinances;
  const indexPath = path.join(process.cwd(), "src/lib/data/search-index.json");
  const index = JSON.parse(fs.readFileSync(indexPath, "utf-8")) as SearchIndex;
  cachedOrdinances = index.documents.filter((d) => d.doc_type === "ordinance");
  return cachedOrdinances;
}

function isPublished(
  doc: DocumentRecord,
  config: ReturnType<typeof getOrdinancePublishConfig>
): boolean {
  if (config.excludedIds.includes(doc.id)) return false;
  if (config.includedIds.includes(doc.id)) return true;
  const year = doc.series_year;
  if (!year) return false;
  const [minYear, maxYear] = config.defaultYearRange;
  return year >= minYear && year <= maxYear;
}

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  if (!id || typeof id !== "string" || !/^[\w-]+$/.test(id)) {
    return NextResponse.json({ error: "Invalid ordinance ID" }, { status: 400 });
  }

  const config = getOrdinancePublishConfig();
  const allOrdinances = getAllOrdinances();
  const doc = allOrdinances.find((d) => d.id === id);

  if (!doc) {
    return NextResponse.json({ error: "Ordinance not found" }, { status: 404 });
  }

  if (!isPublished(doc, config)) {
    return NextResponse.json({ error: "Ordinance not available" }, { status: 403 });
  }

  const fullText = getDocumentFullText(id);

  return NextResponse.json({
    id: doc.id,
    title: doc.title,
    ordinance_number: doc.ordinance_number,
    series_year: doc.series_year,
    date_enacted: doc.date_enacted,
    snippet: doc.snippet,
    full_text: fullText,
  });
}
