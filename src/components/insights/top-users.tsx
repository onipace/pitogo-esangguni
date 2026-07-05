'use client';

import { Users } from 'lucide-react';

interface TopUser {
  userId: string;
  name: string;
  messageCount: number;
  ellaCount: number;
  yalaCount: number;
}

interface TopUsersProps {
  users: TopUser[];
}

export default function TopUsers({ users }: TopUsersProps) {
  if (users.length === 0) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-900">
          <Users className="h-4 w-4 text-indigo-600" />
          Top 5 Active Users
        </h3>
        <p className="text-sm text-slate-400">No activity yet</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-900">
        <Users className="h-4 w-4 text-indigo-600" />
        Top 5 Active Users
      </h3>
      <div className="space-y-3">
        {users.map((user, i) => (
          <div
            key={user.userId}
            className="flex items-center justify-between rounded-lg border border-slate-100 px-3 py-2"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700">
                {i + 1}
              </span>
              <span className="text-sm font-medium text-slate-800">
                {user.name}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="rounded bg-indigo-50 px-1.5 py-0.5 text-xs font-medium text-indigo-700">
                E:{user.ellaCount}
              </span>
              <span className="rounded bg-amber-50 px-1.5 py-0.5 text-xs font-medium text-amber-700">
                Y:{user.yalaCount}
              </span>
              <span className="text-xs font-semibold text-slate-500">
                {user.messageCount}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
