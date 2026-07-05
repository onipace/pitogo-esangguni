'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState, useCallback } from 'react';
import Header from '@/components/shared/header';
import StatsCards from '@/components/insights/stats-cards';
import TopTopics from '@/components/insights/top-topics';
import TopUsers from '@/components/insights/top-users';
import SearchFilters from '@/components/insights/search-filters';
import SessionsTable from '@/components/insights/sessions-table';
import ConversationDetail from '@/components/insights/conversation-detail';

interface Stats {
  totalSessions: number;
  totalMessages: number;
  sessionsByModule: { ella: number; yala: number };
  sessionsToday: number;
  sessionsThisWeek: number;
  topTopics: { category: string; count: number }[];
  topUsers: {
    userId: string;
    name: string;
    messageCount: number;
    ellaCount: number;
    yalaCount: number;
  }[];
}

interface SessionItem {
  id: string;
  userName: string;
  userEmail: string;
  module: 'ella' | 'yala';
  title: string;
  messageCount: number;
  lastActivity: string;
}

interface Filters {
  search: string;
  module: string;
  dateFrom: string;
  dateTo: string;
}

const ALLOWED_ROLES = ['admin', 'member'];

export default function InsightsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [stats, setStats] = useState<Stats | null>(null);
  const [sessions, setSessions] = useState<SessionItem[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loadingSessions, setLoadingSessions] = useState(false);
  const [filters, setFilters] = useState<Filters>({
    search: '',
    module: '',
    dateFrom: '',
    dateTo: '',
  });
  const [selectedSessionId, setSelectedSessionId] = useState<string | null>(null);

  const userRole = (session?.user as { role?: string } | undefined)?.role;

  // Role guard
  useEffect(() => {
    if (status === 'authenticated' && (!userRole || !ALLOWED_ROLES.includes(userRole))) {
      router.replace('/portal');
    }
  }, [status, userRole, router]);

  // Fetch stats
  useEffect(() => {
    fetch('/api/insights/stats')
      .then((r) => r.json())
      .then((d) => {
        if (!d.error) setStats(d);
      })
      .catch(() => {});
  }, []);

  // Fetch sessions
  const fetchSessions = useCallback(
    (p: number, f: Filters) => {
      setLoadingSessions(true);
      const params = new URLSearchParams();
      params.set('page', String(p));
      params.set('limit', '20');
      if (f.module) params.set('module', f.module);
      if (f.search) params.set('search', f.search);
      if (f.dateFrom) params.set('dateFrom', f.dateFrom);
      if (f.dateTo) params.set('dateTo', f.dateTo);

      fetch(`/api/insights/sessions?${params.toString()}`)
        .then((r) => r.json())
        .then((d) => {
          if (!d.error) {
            setSessions(d.sessions);
            setTotal(d.total);
            setPage(d.page);
            setTotalPages(d.totalPages);
          }
        })
        .catch(() => {})
        .finally(() => setLoadingSessions(false));
    },
    []
  );

  // Initial data load
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    fetchSessions(1, filters);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  /* eslint-enable react-hooks/set-state-in-effect */

  const handleSearch = (newFilters: Filters) => {
    setFilters(newFilters);
    setPage(1);
    fetchSessions(1, newFilters);
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    fetchSessions(newPage, filters);
  };

  // Loading state
  if (status === 'loading') {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <p className="text-sm text-slate-400">Loading...</p>
      </div>
    );
  }

  // Unauthorized
  if (!userRole || !ALLOWED_ROLES.includes(userRole)) {
    return null;
  }

  return (
    <>
      <Header title="Chat Insights" />

      <div className="space-y-6 p-6">
        {/* Stats Cards */}
        {stats && (
          <StatsCards
            totalSessions={stats.totalSessions}
            totalMessages={stats.totalMessages}
            sessionsByModule={stats.sessionsByModule}
            sessionsToday={stats.sessionsToday}
            sessionsThisWeek={stats.sessionsThisWeek}
          />
        )}

        {/* Top Topics + Top Users */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <TopTopics topics={stats?.topTopics || []} />
          <TopUsers users={stats?.topUsers || []} />
        </div>

        {/* Search & Filters */}
        <SearchFilters onSearch={handleSearch} />

        {/* Sessions Table */}
        <SessionsTable
          sessions={sessions}
          total={total}
          page={page}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          onViewSession={setSelectedSessionId}
          loading={loadingSessions}
        />
      </div>

      {/* Conversation Detail Slide-over */}
      <ConversationDetail
        sessionId={selectedSessionId}
        onClose={() => setSelectedSessionId(null)}
      />
    </>
  );
}
