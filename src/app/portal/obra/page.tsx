'use client';

import { useState } from 'react';
import { FilePlus, FileSearch } from 'lucide-react';
import Header from '@/components/shared/header';
import DraftWizard from '@/components/obra/draft-wizard';
import DraftReviewer from '@/components/obra/draft-reviewer';
import { cn } from '@/lib/utils';

type ObraTab = 'create' | 'review';

const TABS: { value: ObraTab; label: string; icon: typeof FilePlus; description: string }[] = [
  {
    value: 'create',
    label: 'Create New Ordinance',
    icon: FilePlus,
    description: 'Draft a new ordinance from a template with AI assistance',
  },
  {
    value: 'review',
    label: 'Review Existing Draft',
    icon: FileSearch,
    description: 'Paste an existing draft and analyze it for compliance',
  },
];

export default function ObraPage() {
  const [activeTab, setActiveTab] = useState<ObraTab>('create');

  return (
    <>
      <Header title="O.B.R.A. - Ordinance Drafting" />

      <div className="p-6">
        {/* Page heading */}
        <div className="mb-5">
          <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
            Ordinance Builder &amp; Research Assistant
          </h2>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            Draft and review municipal ordinances with AI assistance, ensuring compliance with R.A. 7160.
          </p>
        </div>

        {/* Horizontal button-group switcher */}
        <div className="mb-6 inline-flex rounded-xl border border-slate-200 bg-slate-50 p-1 dark:border-slate-700 dark:bg-slate-800/50">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.value;
            return (
              <button
                key={tab.value}
                onClick={() => setActiveTab(tab.value)}
                className={cn(
                  'flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-all duration-200',
                  isActive
                    ? 'bg-white text-emerald-700 shadow-sm ring-1 ring-slate-200/60 dark:bg-slate-700 dark:text-emerald-400 dark:ring-slate-600'
                    : 'text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
                )}
              >
                <Icon className={cn('h-4 w-4 shrink-0', isActive ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400')} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Active tab hint */}
        <p className="mb-4 text-xs text-slate-400 dark:text-slate-500">
          {TABS.find((t) => t.value === activeTab)?.description}
        </p>

        {/* Tab content */}
        {activeTab === 'create' && <DraftWizard />}
        {activeTab === 'review' && <DraftReviewer />}
      </div>
    </>
  );
}
