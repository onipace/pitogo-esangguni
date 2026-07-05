'use client';

import { useState } from 'react';
import { Loader2, FileSearch } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { ReviewResultsPanel } from '@/components/obra/draft-wizard';
import type { ReviewResult } from '@/types';

export default function DraftReviewer() {
  const [draftText, setDraftText] = useState('');
  const [isReviewing, setIsReviewing] = useState(false);
  const [reviewResult, setReviewResult] = useState<ReviewResult | null>(null);

  const handleAnalyze = async () => {
    if (!draftText.trim()) return;
    setIsReviewing(true);
    setReviewResult(null);
    try {
      const response = await fetch('/api/obra/review', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ draft: draftText }),
      });
      const data: ReviewResult = await response.json();
      setReviewResult(data);
    } catch (error) {
      console.error('Failed to review draft:', error);
    } finally {
      setIsReviewing(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6 py-3">
      <div>
        <h3 className="mb-1 text-lg font-semibold text-slate-900">
          Review an Existing Draft
        </h3>
        <p className="mb-4 text-sm text-slate-500">
          Paste an existing ordinance draft below and analyze it for compliance
          with R.A. 7160 and proper legislative structure.
        </p>

        <Textarea
          placeholder="Paste your ordinance draft text here..."
          rows={12}
          value={draftText}
          onChange={(e) => setDraftText(e.target.value)}
          className="mb-4 font-mono text-sm"
        />

        <Button
          onClick={handleAnalyze}
          disabled={!draftText.trim() || isReviewing}
          className="gap-2 bg-emerald-600 text-white hover:bg-emerald-700 disabled:opacity-50"
        >
          {isReviewing ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <FileSearch className="h-4 w-4" />
              Analyze Draft
            </>
          )}
        </Button>
      </div>

      {isReviewing && (
        <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white py-12">
          <Loader2 className="h-8 w-8 animate-spin text-emerald-600" />
          <p className="mt-3 text-sm font-medium text-slate-600">
            Analyzing compliance with R.A. 7160...
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Checking legal basis, structure, and potential risks
          </p>
        </div>
      )}

      {reviewResult && !isReviewing && (
        <ReviewResultsPanel result={reviewResult} />
      )}
    </div>
  );
}
