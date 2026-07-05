'use client';

import { MessageCircle, MessagesSquare, BookOpen, Calendar } from 'lucide-react';

interface StatsCardsProps {
  totalSessions: number;
  totalMessages: number;
  sessionsByModule: { ella: number; yala: number };
  sessionsToday: number;
  sessionsThisWeek: number;
}

export default function StatsCards({
  totalSessions,
  totalMessages,
  sessionsByModule,
  sessionsToday,
  sessionsThisWeek,
}: StatsCardsProps) {
  const cards = [
    {
      label: 'Total Sessions',
      value: totalSessions,
      icon: MessageCircle,
      color: 'text-indigo-600',
      bg: 'bg-indigo-50',
    },
    {
      label: 'Total Messages',
      value: totalMessages,
      icon: MessagesSquare,
      color: 'text-emerald-600',
      bg: 'bg-emerald-50',
    },
    {
      label: 'E.L.L.A. Sessions',
      value: sessionsByModule.ella,
      icon: BookOpen,
      color: 'text-purple-600',
      bg: 'bg-purple-50',
    },
    {
      label: 'This Week',
      value: sessionsThisWeek,
      subtitle: `${sessionsToday} today`,
      icon: Calendar,
      color: 'text-amber-600',
      bg: 'bg-amber-50',
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
          >
            <div className="flex items-center gap-3">
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${card.bg}`}
              >
                <Icon className={`h-5 w-5 ${card.color}`} />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">{card.value}</p>
                <p className="text-xs text-slate-500">{card.label}</p>
                {'subtitle' in card && card.subtitle && (
                  <p className="text-xs text-slate-400">{card.subtitle}</p>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
