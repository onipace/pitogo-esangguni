'use client';

import { ChevronLeft, ChevronRight, Eye } from 'lucide-react';

interface Session {
  id: string;
  userName: string;
  userEmail: string;
  module: 'ella' | 'yala';
  title: string;
  messageCount: number;
  lastActivity: string;
}

interface SessionsTableProps {
  sessions: Session[];
  total: number;
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onViewSession: (id: string) => void;
  loading: boolean;
}

export default function SessionsTable({
  sessions,
  total,
  page,
  totalPages,
  onPageChange,
  onViewSession,
  loading,
}: SessionsTableProps) {
  if (loading) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
        <p className="text-sm text-slate-400">Loading sessions...</p>
      </div>
    );
  }

  if (sessions.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
        <p className="text-sm text-slate-400">No chat sessions found</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white">
      {/* Desktop table */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full text-sm">
          <thead className="border-b border-slate-100 bg-slate-50">
            <tr>
              <th className="px-4 py-3 text-left font-medium text-slate-600">User</th>
              <th className="px-4 py-3 text-left font-medium text-slate-600">Module</th>
              <th className="px-4 py-3 text-left font-medium text-slate-600">Title</th>
              <th className="px-4 py-3 text-center font-medium text-slate-600">Msgs</th>
              <th className="px-4 py-3 text-left font-medium text-slate-600">Last Active</th>
              <th className="px-4 py-3 text-center font-medium text-slate-600">View</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {sessions.map((s) => (
              <tr key={s.id} className="hover:bg-slate-50">
                <td className="px-4 py-3">
                  <div className="font-medium text-slate-800">{s.userName}</div>
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-block rounded px-2 py-0.5 text-xs font-semibold ${
                      s.module === 'ella'
                        ? 'bg-indigo-50 text-indigo-700'
                        : 'bg-amber-50 text-amber-700'
                    }`}
                  >
                    {s.module === 'ella' ? 'E.L.L.A.' : 'Y.A.L.A.'}
                  </span>
                </td>
                <td className="max-w-[200px] truncate px-4 py-3 text-slate-600">
                  {s.title}
                </td>
                <td className="px-4 py-3 text-center text-slate-600">
                  {s.messageCount}
                </td>
                <td className="px-4 py-3 text-slate-500">
                  {new Date(s.lastActivity).toLocaleDateString('en-PH', {
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </td>
                <td className="px-4 py-3 text-center">
                  <button
                    onClick={() => onViewSession(s.id)}
                    className="rounded p-1.5 text-slate-400 hover:bg-indigo-50 hover:text-indigo-600"
                    title="View conversation"
                  >
                    <Eye className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile card layout */}
      <div className="divide-y divide-slate-100 md:hidden">
        {sessions.map((s) => (
          <div
            key={s.id}
            className="flex items-center justify-between p-4"
            onClick={() => onViewSession(s.id)}
          >
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-slate-800">
                  {s.userName}
                </span>
                <span
                  className={`rounded px-1.5 py-0.5 text-xs font-semibold ${
                    s.module === 'ella'
                      ? 'bg-indigo-50 text-indigo-700'
                      : 'bg-amber-50 text-amber-700'
                  }`}
                >
                  {s.module === 'ella' ? 'ELLA' : 'YALA'}
                </span>
              </div>
              <p className="mt-0.5 truncate text-xs text-slate-500">{s.title}</p>
              <p className="mt-0.5 text-xs text-slate-400">
                {s.messageCount} messages &middot;{' '}
                {new Date(s.lastActivity).toLocaleDateString('en-PH', {
                  month: 'short',
                  day: 'numeric',
                })}
              </p>
            </div>
            <Eye className="h-4 w-4 shrink-0 text-slate-400" />
          </div>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3">
          <span className="text-xs text-slate-500">
            {total} session{total !== 1 ? 's' : ''} total
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => onPageChange(page - 1)}
              disabled={page <= 1}
              className="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:bg-slate-50 disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="text-xs text-slate-600">
              {page} / {totalPages}
            </span>
            <button
              onClick={() => onPageChange(page + 1)}
              disabled={page >= totalPages}
              className="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:bg-slate-50 disabled:opacity-40"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
