'use client';

import { Search, X } from 'lucide-react';
import { useCallback, useState } from 'react';

interface SearchFiltersProps {
  onSearch: (filters: {
    search: string;
    module: string;
    dateFrom: string;
    dateTo: string;
  }) => void;
}

export default function SearchFilters({ onSearch }: SearchFiltersProps) {
  const [search, setSearch] = useState('');
  const [module, setModule] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const handleSubmit = useCallback(() => {
    onSearch({ search, module, dateFrom, dateTo });
  }, [search, module, dateFrom, dateTo, onSearch]);

  const handleReset = () => {
    setSearch('');
    setModule('');
    setDateFrom('');
    setDateTo('');
    onSearch({ search: '', module: '', dateFrom: '', dateTo: '' });
  };

  const hasFilters = search || module || dateFrom || dateTo;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        {/* Keyword search */}
        <div className="flex-1">
          <label className="mb-1 block text-xs font-medium text-slate-500">
            Keyword Search
          </label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
              placeholder="Search messages..."
              className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-sm focus:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-100"
            />
          </div>
        </div>

        {/* Module filter */}
        <div className="w-full sm:w-36">
          <label className="mb-1 block text-xs font-medium text-slate-500">
            Module
          </label>
          <select
            value={module}
            onChange={(e) => setModule(e.target.value)}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-100"
          >
            <option value="">All</option>
            <option value="ella">E.L.L.A.</option>
            <option value="yala">Y.A.L.A.</option>
          </select>
        </div>

        {/* Date from */}
        <div className="w-full sm:w-36">
          <label className="mb-1 block text-xs font-medium text-slate-500">
            From
          </label>
          <input
            type="date"
            value={dateFrom}
            onChange={(e) => setDateFrom(e.target.value)}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-100"
          />
        </div>

        {/* Date to */}
        <div className="w-full sm:w-36">
          <label className="mb-1 block text-xs font-medium text-slate-500">
            To
          </label>
          <input
            type="date"
            value={dateTo}
            onChange={(e) => setDateTo(e.target.value)}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-100"
          />
        </div>

        {/* Action buttons */}
        <div className="flex gap-2">
          <button
            onClick={handleSubmit}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          >
            Search
          </button>
          {hasFilters && (
            <button
              onClick={handleReset}
              className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-50"
              title="Clear filters"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
