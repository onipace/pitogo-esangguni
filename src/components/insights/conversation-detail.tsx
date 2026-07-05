'use client';

import { X, User, Bot } from 'lucide-react';
import { useEffect, useState } from 'react';

interface Message {
  id: string;
  role: string;
  content: string;
  createdAt: string;
}

interface SessionDetail {
  id: string;
  module: 'ella' | 'yala';
  title: string;
  userName: string;
  userEmail: string;
  createdAt: string;
  messages: Message[];
}

interface ConversationDetailProps {
  sessionId: string | null;
  onClose: () => void;
}

export default function ConversationDetail({
  sessionId,
  onClose,
}: ConversationDetailProps) {
  const [data, setData] = useState<SessionDetail | null>(null);
  const [loading, setLoading] = useState(false);

  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    if (!sessionId) {
      setData(null);
      return;
    }

    setLoading(true);
    fetch(`/api/insights/sessions/${sessionId}`)
      .then((r) => r.json())
      .then((d) => setData(d))
      .catch(() => setData(null))
      .finally(() => setLoading(false));
  }, [sessionId]);
  /* eslint-enable react-hooks/set-state-in-effect */

  if (!sessionId) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 z-50 bg-black/40"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-over panel */}
      <div className="fixed inset-y-0 right-0 z-50 flex w-full max-w-lg flex-col bg-white shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div className="min-w-0 flex-1">
            {loading ? (
              <p className="text-sm text-slate-400">Loading...</p>
            ) : data ? (
              <>
                <h3 className="truncate text-sm font-semibold text-slate-900">
                  {data.title}
                </h3>
                <div className="mt-1 flex items-center gap-2">
                  <span className="text-xs text-slate-500">{data.userName}</span>
                  <span
                    className={`rounded px-1.5 py-0.5 text-xs font-semibold ${
                      data.module === 'ella'
                        ? 'bg-indigo-50 text-indigo-700'
                        : 'bg-amber-50 text-amber-700'
                    }`}
                  >
                    {data.module === 'ella' ? 'E.L.L.A.' : 'Y.A.L.A.'}
                  </span>
                  <span className="text-xs text-slate-400">
                    {new Date(data.createdAt).toLocaleDateString('en-PH', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </span>
                </div>
              </>
            ) : (
              <p className="text-sm text-slate-400">Session not found</p>
            )}
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {loading && (
            <p className="text-center text-sm text-slate-400">Loading messages...</p>
          )}
          {!loading && data && data.messages.length === 0 && (
            <p className="text-center text-sm text-slate-400">No messages</p>
          )}
          {!loading &&
            data?.messages.map((msg) => (
              <div
                key={msg.id}
                className={`mb-4 flex gap-3 ${
                  msg.role === 'user' ? '' : 'flex-row-reverse'
                }`}
              >
                <div
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                    msg.role === 'user'
                      ? 'bg-slate-100 text-slate-600'
                      : 'bg-indigo-100 text-indigo-600'
                  }`}
                >
                  {msg.role === 'user' ? (
                    <User className="h-3.5 w-3.5" />
                  ) : (
                    <Bot className="h-3.5 w-3.5" />
                  )}
                </div>
                <div
                  className={`max-w-[80%] rounded-lg px-3 py-2 text-sm ${
                    msg.role === 'user'
                      ? 'bg-slate-100 text-slate-800'
                      : 'bg-indigo-50 text-slate-800'
                  }`}
                >
                  <p className="whitespace-pre-wrap">{msg.content}</p>
                  <p className="mt-1 text-xs text-slate-400">
                    {new Date(msg.createdAt).toLocaleTimeString('en-PH', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
              </div>
            ))}
        </div>
      </div>
    </>
  );
}
