'use client';

import {
  MessageCircle,
  CheckCircle2,
  Clock,
  Database,
  Scale,
  ScrollText,
  Info,
} from 'lucide-react';
import Header from '@/components/shared/header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const stats = [
  {
    label: 'Total Queries',
    value: '0',
    icon: MessageCircle,
    color: 'text-amber-600',
    bg: 'bg-amber-50',
  },
  {
    label: 'Resolved',
    value: '0',
    icon: CheckCircle2,
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
  },
  {
    label: 'Avg Response Time',
    value: '--',
    icon: Clock,
    color: 'text-blue-600',
    bg: 'bg-blue-50',
  },
];

const knowledgeBase = [
  { label: 'R.A. 7160 Sections', count: 536, icon: Scale, color: 'text-indigo-600', bg: 'bg-indigo-50' },
  { label: 'Pitogo Ordinances', count: 349, icon: ScrollText, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  { label: 'Total Documents', count: 920, icon: Database, color: 'text-amber-600', bg: 'bg-amber-50' },
];

export default function YalaAdminPage() {
  return (
    <div className="flex h-screen flex-col">
      <Header title="Y.A.L.A. - Citizen Analytics" />

      <div className="flex-1 overflow-auto p-6">
        {/* Pre-launch notice */}
        <div className="mb-6 flex items-start gap-3 rounded-lg border border-blue-200 bg-blue-50 p-4">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
          <div>
            <p className="text-sm font-medium text-blue-900">
              Analytics will populate once Y.A.L.A. goes live
            </p>
            <p className="mt-0.5 text-xs text-blue-700">
              The citizen-facing chatbot is accessible on the landing page. Query analytics and popular topics will appear here after launch.
            </p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <Card key={stat.label} className="border-slate-200 shadow-sm">
                <CardContent>
                  <div className="flex items-center gap-4">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${stat.bg}`}
                    >
                      <Icon className={`h-6 w-6 ${stat.color}`} />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-slate-900">
                        {stat.value}
                      </p>
                      <p className="text-sm text-slate-500">{stat.label}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Knowledge Base Coverage */}
        <Card className="border-slate-200 shadow-sm">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Database className="h-5 w-5 text-amber-600" />
              <CardTitle className="text-lg font-semibold text-slate-900">
                Y.A.L.A. Knowledge Base
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <p className="mb-4 text-sm text-slate-600">
              Y.A.L.A. can answer citizen inquiries about local government services, permits, taxes, and ordinances using the following knowledge base:
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {knowledgeBase.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white p-4"
                  >
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${item.bg}`}
                    >
                      <Icon className={`h-5 w-5 ${item.color}`} />
                    </div>
                    <div>
                      <p className="text-lg font-bold text-slate-900">
                        {item.count.toLocaleString()}
                      </p>
                      <p className="text-xs text-slate-500">{item.label}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
