'use client';

import Link from 'next/link';
import { useSession } from 'next-auth/react';
import { BookOpen, FileText, MessageCircle, Database, Scale, ScrollText } from 'lucide-react';
import Header from '@/components/shared/header';

const modules = [
  {
    name: 'E.L.L.A.',
    fullName: 'Executive & Legislative Legal Assistant',
    description:
      'AI-powered legal research on R.A. 7160 (Local Government Code). Ask questions about municipal powers, taxation, and legislative procedures.',
    icon: BookOpen,
    href: '/portal/ella',
    color: 'bg-indigo-50',
    iconColor: 'text-indigo-600',
    borderColor: 'border-indigo-200',
    buttonBg: 'bg-indigo-600 hover:bg-indigo-700',
    label: 'Open E.L.L.A.',
  },
  {
    name: 'O.B.R.A.',
    fullName: 'Ordinance Builder & Research Assistant',
    description:
      'Draft and review municipal ordinances with AI assistance. Ensures compliance with R.A. 7160 and proper legislative structure.',
    icon: FileText,
    href: '/portal/obra',
    color: 'bg-emerald-50',
    iconColor: 'text-emerald-600',
    borderColor: 'border-emerald-200',
    buttonBg: 'bg-emerald-600 hover:bg-emerald-700',
    label: 'Open O.B.R.A.',
  },
  {
    name: 'Y.A.L.A.',
    fullName: 'Your AI Legislative Assistant',
    description:
      'Citizen-facing assistant for local government inquiries. Helps with permits, taxes, clearances, and municipal services.',
    icon: MessageCircle,
    href: '/portal/yala',
    color: 'bg-amber-50',
    iconColor: 'text-amber-600',
    borderColor: 'border-amber-200',
    buttonBg: 'bg-amber-600 hover:bg-amber-700',
    label: 'Open Y.A.L.A.',
  },
];

const stats = [
  {
    label: 'R.A. 7160 Sections',
    value: '536',
    icon: Scale,
    color: 'text-indigo-600',
    bg: 'bg-indigo-50',
  },
  {
    label: 'Pitogo Ordinances',
    value: '349',
    icon: ScrollText,
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
  },
  {
    label: 'Total Documents',
    value: '920',
    icon: Database,
    color: 'text-amber-600',
    bg: 'bg-amber-50',
  },
];

export default function PortalDashboard() {
  const { data: session } = useSession();
  const userName = session?.user?.name || 'User';

  return (
    <>
      <Header title="Dashboard" />

      <div className="p-6">
        {/* Welcome */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-900">
            Welcome back, {userName}
          </h2>
          <p className="mt-1 text-slate-500">
            Here is an overview of your eSANGGUNI modules and activity.
          </p>
        </div>

        {/* Module Cards */}
        <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {modules.map((mod) => {
            const Icon = mod.icon;
            return (
              <div
                key={mod.name}
                className={`rounded-xl border ${mod.borderColor} bg-white p-6 shadow-sm transition-shadow hover:shadow-md`}
              >
                <div className="mb-4 flex items-start gap-4">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${mod.color}`}
                  >
                    <Icon className={`h-6 w-6 ${mod.iconColor}`} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">
                      {mod.name}
                    </h3>
                    <p className="text-xs font-medium text-slate-400">
                      {mod.fullName}
                    </p>
                  </div>
                </div>
                <p className="mb-5 text-sm leading-relaxed text-slate-600">
                  {mod.description}
                </p>
                <Link
                  href={mod.href}
                  className={`inline-flex items-center rounded-lg ${mod.buttonBg} px-4 py-2 text-sm font-medium text-white transition-colors`}
                >
                  {mod.label}
                </Link>
              </div>
            );
          })}
        </div>

        {/* Stats */}
        <h3 className="mb-4 text-lg font-semibold text-slate-900">
          Knowledge Base
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${stat.bg}`}
                >
                  <Icon className={`h-5 w-5 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-900">
                    {stat.value}
                  </p>
                  <p className="text-sm text-slate-500">{stat.label}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
