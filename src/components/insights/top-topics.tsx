'use client';

import { TrendingUp } from 'lucide-react';

interface TopTopicsProps {
  topics: { category: string; count: number }[];
}

export default function TopTopics({ topics }: TopTopicsProps) {
  if (topics.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-900">
          <TrendingUp className="h-4 w-4 text-purple-600" />
          Top 5 Topics
        </h3>
        <p className="text-sm text-slate-400">No conversations yet</p>
      </div>
    );
  }

  const maxCount = topics[0]?.count || 1;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-900">
        <TrendingUp className="h-4 w-4 text-purple-600" />
        Top 5 Topics
      </h3>
      <div className="space-y-3">
        {topics.map((topic, i) => (
          <div key={topic.category}>
            <div className="mb-1 flex items-center justify-between">
              <span className="text-xs font-medium text-slate-700">
                {i + 1}. {topic.category}
              </span>
              <span className="text-xs font-semibold text-slate-500">
                {topic.count}
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-purple-500 transition-all"
                style={{ width: `${(topic.count / maxCount) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
