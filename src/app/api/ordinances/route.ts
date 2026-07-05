import { NextRequest, NextResponse } from "next/server";
import { searchDocuments } from "@/lib/ai/rag";
import { getOrdinancePublishConfig } from "@/lib/data/cms";
import type { SearchIndex, DocumentRecord } from "@/types";
import * as fs from "fs";
import * as path from "path";

let cachedOrdinances: DocumentRecord[] | null = null;

function getAllOrdinances(): DocumentRecord[] {
  if (cachedOrdinances) return cachedOrdinances;

  const indexPath = path.join(process.cwd(), "src/lib/data/search-index.json");
  const index = JSON.parse(fs.readFileSync(indexPath, "utf-8")) as SearchIndex;
  cachedOrdinances = index.documents.filter((d) => d.doc_type === "ordinance");
  return cachedOrdinances;
}

function isPublished(doc: DocumentRecord, config: ReturnType<typeof getOrdinancePublishConfig>): boolean {
  if (config.excludedIds.includes(doc.id)) return false;
  if (config.includedIds.includes(doc.id)) return true;

  const year = doc.series_year;
  if (!year) return false;

  const [minYear, maxYear] = config.defaultYearRange;
  return year >= minYear && year <= maxYear;
}

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const q = searchParams.get("q") || "";
  const yearParam = searchParams.get("year");
  const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10));
  const limit = Math.min(50, Math.max(1, parseInt(searchParams.get("limit") || "12", 10)));

  const config = getOrdinancePublishConfig();

  let results: { id: string; title: string; snippet: string; ordinance_number?: string; series_year?: number; date_enacted?: string }[];

  if (q.trim()) {
    const searchResults = searchDocuments(q, { docTypes: ["ordinance"], limit: 100 });
    const allOrdinances = getAllOrdinances();
    const docMap = new Map(allOrdinances.map((d) => [d.id, d]));

    results = searchResults
      .filter((r) => {
        const doc = docMap.get(r.id);
        return doc ? isPublished(doc, config) : false;
      })
      .map((r) => {
        const doc = docMap.get(r.id)!;
        return {
          id: r.id,
          title: r.title,
          snippet: r.snippet,
          ordinance_number: doc.ordinance_number,
          series_year: doc.series_year,
          date_enacted: doc.date_enacted,
        };
      });
  } else {
    const allOrdinances = getAllOrdinances();
    results = allOrdinances
      .filter((doc) => isPublished(doc, config))
      .filter((doc) => {
        if (yearParam) {
          return doc.series_year === parseInt(yearParam, 10);
        }
        return true;
      })
      .sort((a, b) => {
        // Primary: year descending
        const yearDiff = (b.series_year || 0) - (a.series_year || 0);
        if (yearDiff !== 0) return yearDiff;
        // Secondary: date_enacted descending (most recent ordinance first within a year)
        const dateA = a.date_enacted ? new Date(a.date_enacted).getTime() : 0;
        const dateB = b.date_enacted ? new Date(b.date_enacted).getTime() : 0;
        if (dateB !== dateA) return dateB - dateA;
        // Tertiary: ordinance number ascending (numeric) as tiebreaker
        const numA = parseInt(a.ordinance_number || "0", 10);
        const numB = parseInt(b.ordinance_number || "0", 10);
        return numA - numB;
      })
      .map((doc) => ({
        id: doc.id,
        title: doc.title,
        snippet: doc.snippet,
        ordinance_number: doc.ordinance_number,
        series_year: doc.series_year,
        date_enacted: doc.date_enacted,
      }));
  }

  if (yearParam && q.trim()) {
    const year = parseInt(yearParam, 10);
    results = results.filter((r) => r.series_year === year);
  }

  const total = results.length;
  const start = (page - 1) * limit;
  const paginated = results.slice(start, start + limit);

  const allOrdinances = getAllOrdinances();
  const publishedYears = [...new Set(
    allOrdinances
      .filter((doc) => isPublished(doc, config))
      .map((d) => d.series_year)
      .filter((y): y is number => y != null)
  )].sort((a, b) => b - a);

  return NextResponse.json({
    ordinances: paginated,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
    availableYears: publishedYears,
  });
}
