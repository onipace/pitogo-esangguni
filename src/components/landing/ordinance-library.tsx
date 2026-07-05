"use client";

import { useState, useEffect, useCallback } from "react";
import { Search, ChevronRight } from "lucide-react";
import OrdinanceDetailModal from "./ordinance-detail-modal";

interface OrdinanceResult {
  id: string;
  title: string;
  snippet: string;
  ordinance_number?: string;
  series_year?: number;
  date_enacted?: string;
}

interface ApiResponse {
  ordinances: OrdinanceResult[];
  total: number;
  page: number;
  totalPages: number;
  availableYears: number[];
}

/** Derive a short type label and badge style from the ordinance ID prefix */
function getOrdinanceType(id: string): { label: string; className: string } | null {
  if (id.startsWith("ord-AO-")) return { label: "Appropriation", className: "bg-gov-gold/15 text-gov-navy/70" };
  if (id.startsWith("ord-MO-")) return { label: "Municipal", className: "bg-gov-blue/8 text-gov-navy/60" };
  return null;
}

export default function OrdinanceLibrary() {
  const [query, setQuery] = useState("");
  const [year, setYear] = useState("");
  const [page, setPage] = useState(1);
  const [data, setData] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const fetchOrdinances = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (query.trim()) params.set("q", query.trim());
      if (year) params.set("year", year);
      params.set("page", String(page));
      params.set("limit", "9");

      const res = await fetch(`/api/ordinances?${params.toString()}`);
      if (res.ok) {
        const json = await res.json();
        setData(json);
      }
    } catch {
      // Silently fail for landing page
    } finally {
      setLoading(false);
    }
  }, [query, year, page]);

  useEffect(() => {
    fetchOrdinances();
  }, [fetchOrdinances]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    fetchOrdinances();
  };

  return (
    <>
      <section id="ordinances" className="w-full bg-gov-slate px-4 py-20 lg:py-28">
        <div className="mx-auto max-w-6xl">
          {/* Section Header */}
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold tracking-[0.2em] text-gov-gold uppercase">
              Public Records
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-gov-navy md:text-4xl">
              Ordinance Library
            </h2>
            <div className="mx-auto mt-4 h-1 w-12 rounded-full bg-gov-gold/60" />
            <p className="mt-4 text-sm text-gov-navy/50">
              Browse and search municipal ordinances enacted by the Sangguniang Bayan ng Pitogo.
              Click any card to view the full text.
            </p>
          </div>

          {/* Search Controls */}
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <form onSubmit={handleSearch} className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gov-navy/30" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search ordinances..."
                className="h-12 w-full rounded-lg border border-gov-blue-light bg-white pl-10 pr-4 text-base text-gov-navy placeholder:text-gov-navy/30 outline-none transition-all focus:border-gov-blue focus:ring-2 focus:ring-gov-blue/20 sm:h-11 sm:text-sm"
              />
            </form>
            <select
              value={year}
              onChange={(e) => {
                setYear(e.target.value);
                setPage(1);
              }}
              className="h-12 rounded-lg border border-gov-blue-light bg-white px-4 text-base text-gov-navy outline-none transition-all focus:border-gov-blue focus:ring-2 focus:ring-gov-blue/20 sm:h-11 sm:text-sm"
            >
              <option value="">All Years</option>
              {data?.availableYears.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>

          {/* Results */}
          <div className="mt-8">
            {loading ? (
              <div className="flex items-center justify-center py-16">
                <div className="h-6 w-6 animate-spin rounded-full border-2 border-gov-navy/20 border-t-gov-navy" />
              </div>
            ) : data && data.ordinances.length > 0 ? (
              <>
                <p className="mb-4 text-xs font-medium text-gov-navy/40">
                  {data.total} ordinance{data.total !== 1 ? "s" : ""} found
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {data.ordinances.map((ord) => (
                    <button
                      key={ord.id}
                      onClick={() => setSelectedId(ord.id)}
                      className="group flex flex-col rounded-xl border border-gov-blue-light bg-white p-5 text-left transition-all hover:border-gov-blue/40 hover:shadow-[var(--shadow-gov)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gov-blue active:scale-[0.99]"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex flex-wrap gap-1.5">
                          {(() => {
                            const type = getOrdinanceType(ord.id);
                            return type ? (
                              <span className={`inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${type.className}`}>
                                {type.label}
                              </span>
                            ) : null;
                          })()}
                          {ord.ordinance_number && (
                            <span className="inline-flex rounded-full bg-gov-blue/10 px-2.5 py-0.5 text-[10px] font-semibold text-gov-blue">
                              No. {ord.ordinance_number}
                            </span>
                          )}
                          {ord.series_year && (
                            <span className="inline-flex rounded-full bg-gov-navy/5 px-2 py-0.5 text-[10px] font-medium text-gov-navy/50">
                              {ord.series_year}
                            </span>
                          )}
                        </div>
                        <ChevronRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gov-navy/20 transition-transform group-hover:translate-x-0.5 group-hover:text-gov-blue" />
                      </div>
                      <h3 className="mt-2 text-sm font-semibold leading-snug text-gov-navy line-clamp-2">
                        {ord.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-gov-navy/50 line-clamp-3">
                        {ord.snippet}
                      </p>
                      <p className="mt-auto pt-3 text-[10px] font-semibold tracking-wide text-gov-blue opacity-0 transition-opacity group-hover:opacity-100">
                        View full text →
                      </p>
                    </button>
                  ))}
                </div>

                {/* Pagination */}
                {data.totalPages > 1 && (
                  <div className="mt-8 flex items-center justify-center gap-2">
                    <button
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      disabled={page <= 1}
                      className="min-h-[44px] rounded-lg border border-gov-blue-light bg-white px-5 py-2.5 text-xs font-medium text-gov-navy transition-colors hover:bg-gov-slate active:scale-[0.98] disabled:opacity-40"
                    >
                      Previous
                    </button>
                    <span className="px-3 text-xs text-gov-navy/50">
                      Page {data.page} of {data.totalPages}
                    </span>
                    <button
                      onClick={() => setPage((p) => Math.min(data.totalPages, p + 1))}
                      disabled={page >= data.totalPages}
                      className="min-h-[44px] rounded-lg border border-gov-blue-light bg-white px-5 py-2.5 text-xs font-medium text-gov-navy transition-colors hover:bg-gov-slate active:scale-[0.98] disabled:opacity-40"
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="flex flex-col items-center py-16 text-center">
                <Search className="h-8 w-8 text-gov-navy/20" />
                <p className="mt-3 text-sm font-medium text-gov-navy/40">
                  No ordinances found matching your search
                </p>
                <p className="mt-1 text-xs text-gov-navy/30">
                  Try adjusting your search terms or year filter
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Detail modal / drawer */}
      <OrdinanceDetailModal
        ordinanceId={selectedId}
        onClose={() => setSelectedId(null)}
      />
    </>
  );
}
