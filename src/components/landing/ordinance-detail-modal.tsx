"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { X, FileText, Calendar, Hash, Printer } from "lucide-react";

interface OrdinanceDetail {
  id: string;
  title: string;
  ordinance_number?: string;
  series_year?: number;
  date_enacted?: string;
  snippet: string;
  full_text: string | null;
}

interface OrdinanceDetailModalProps {
  ordinanceId: string | null;
  onClose: () => void;
}

/** Convert basic markdown + Wikilinks to safe HTML */
function renderMarkdown(text: string): string {
  return (
    text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\[\[([^\]]+)\]\]/g, "<strong>$1</strong>")
      .replace(/^### (.+)$/gm, '<h3 class="ord-h3">$1</h3>')
      .replace(/^## (.+)$/gm, '<h2 class="ord-h2">$1</h2>')
      .replace(/^# (.+)$/gm, '<h1 class="ord-h1">$1</h1>')
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.+?)\*/g, "<em>$1</em>")
      .replace(/^---$/gm, "<hr />")
      .replace(/^- (.+)$/gm, '<li class="ord-li">$1</li>')
      .replace(/(<li[^>]*>[\s\S]*?<\/li>(\n|$))+/g, (m) => `<ul class="ord-ul">${m}</ul>`)
      .replace(/\n\n+/g, "</p><p>")
      .replace(/\n/g, "<br />")
  );
}

export default function OrdinanceDetailModal({
  ordinanceId,
  onClose,
}: OrdinanceDetailModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const [detail, setDetail] = useState<OrdinanceDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchDetail = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    setDetail(null);
    try {
      const res = await fetch(`/api/ordinances/${encodeURIComponent(id)}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json: OrdinanceDetail = await res.json();
      setDetail(json);
    } catch {
      setError("Could not load ordinance details. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (ordinanceId) fetchDetail(ordinanceId);
  }, [ordinanceId, fetchDetail]);

  useEffect(() => {
    if (!ordinanceId) return;
    const timer = setTimeout(() => closeRef.current?.focus(), 50);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, [ordinanceId, onClose]);

  useEffect(() => {
    if (ordinanceId) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [ordinanceId]);

  if (!ordinanceId) return null;

  const formatDate = (dateStr?: string) => {
    if (!dateStr) return null;
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString("en-PH", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const htmlContent = detail?.full_text ? renderMarkdown(detail.full_text) : null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
        aria-hidden="true"
        onClick={onClose}
      />

      {/* Side drawer — left side so YALA widget (bottom-right) doesn't overlap */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={detail?.title ?? "Ordinance details"}
        className="fixed inset-y-0 left-0 z-50 flex w-full max-w-2xl flex-col bg-white shadow-2xl dark:bg-gray-950"
      >
        {/* Header */}
        <div className="flex shrink-0 items-start justify-between gap-3 border-b border-gov-blue-light px-6 py-4 dark:border-gray-800">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gov-blue/10">
              <FileText className="h-4 w-4 text-gov-blue" />
            </span>
            <div className="min-w-0">
              <p className="text-[10px] font-semibold tracking-widest text-gov-gold uppercase">
                Ordinance
              </p>
              <p className="truncate text-sm font-bold text-gov-navy dark:text-white">
                {loading ? "Loading…" : (detail?.ordinance_number ?? "Details")}
              </p>
            </div>
          </div>
          <button
            ref={closeRef}
            onClick={onClose}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-gov-navy/40 transition-colors hover:bg-gov-slate hover:text-gov-navy dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto">
          {loading && (
            <div className="flex flex-col items-center justify-center py-24">
              <div className="h-8 w-8 animate-spin rounded-full border-2 border-gov-navy/20 border-t-gov-blue" />
              <p className="mt-4 text-sm text-gov-navy/40">Loading ordinance…</p>
            </div>
          )}

          {error && (
            <div className="flex flex-col items-center justify-center px-6 py-24 text-center">
              <p className="text-sm font-medium text-red-500">{error}</p>
              <button
                onClick={() => ordinanceId && fetchDetail(ordinanceId)}
                className="mt-4 rounded-lg bg-gov-navy px-4 py-2 text-xs font-semibold text-white hover:bg-gov-blue"
              >
                Retry
              </button>
            </div>
          )}

          {detail && !loading && (
            <div className="px-6 py-6">
              {/* Metadata badges */}
              <div className="flex flex-wrap gap-2">
                {detail.ordinance_number && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-gov-blue/10 px-3 py-1 text-xs font-semibold text-gov-blue">
                    <Hash className="h-3 w-3" />
                    {detail.ordinance_number}
                  </span>
                )}
                {detail.series_year && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-gov-navy/8 px-3 py-1 text-xs font-medium text-gov-navy/60 dark:bg-gray-800 dark:text-gray-300">
                    Series {detail.series_year}
                  </span>
                )}
                {detail.date_enacted && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-gov-gold/10 px-3 py-1 text-xs font-medium text-gov-navy/60 dark:text-gray-300">
                    <Calendar className="h-3 w-3" />
                    {formatDate(detail.date_enacted)}
                  </span>
                )}
              </div>

              {/* Title */}
              <h2 className="mt-4 text-lg font-bold leading-snug text-gov-navy dark:text-white">
                {detail.title}
              </h2>

              <div className="mt-4 h-px w-full bg-gov-blue-light dark:bg-gray-800" />

              {/* Full text or fallback snippet */}
              {htmlContent ? (
                <div
                  className="ord-prose mt-5"
                  dangerouslySetInnerHTML={{ __html: `<p>${htmlContent}</p>` }}
                />
              ) : (
                <p className="mt-5 text-sm leading-relaxed text-gov-navy/70 dark:text-gray-300">
                  {detail.snippet}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        {detail && !loading && (
          <div className="flex shrink-0 items-center justify-between border-t border-gov-blue-light px-6 py-3 dark:border-gray-800">
            <p className="text-[10px] text-gov-navy/30 dark:text-gray-600">
              Sangguniang Bayan ng Pitogo · Official Records
            </p>
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-gov-blue-light bg-white px-3 py-1.5 text-xs font-medium text-gov-navy transition-colors hover:bg-gov-slate dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-gray-800"
            >
              <Printer className="h-3 w-3" />
              Print
            </button>
          </div>
        )}
      </div>
    </>
  );
}
