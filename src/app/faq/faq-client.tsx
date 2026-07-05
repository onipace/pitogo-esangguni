'use client';

import { useState } from 'react';
import { Search, ChevronDown, MessageCircle } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface FaqItem {
  id: number;
  category: string;
  question: string;
  answer: string;
}

interface FaqClientProps {
  faqs: FaqItem[];
  categories: string[];
}

export default function FaqClient({ faqs, categories }: FaqClientProps) {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [openItems, setOpenItems] = useState<Set<number>>(new Set());

  const filteredFaqs = faqs.filter((faq) => {
    const matchesSearch =
      !search ||
      faq.question.toLowerCase().includes(search.toLowerCase()) ||
      faq.answer.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = !activeCategory || faq.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const groupedFaqs = filteredFaqs.reduce(
    (acc, faq) => {
      if (!acc[faq.category]) acc[faq.category] = [];
      acc[faq.category].push(faq);
      return acc;
    },
    {} as Record<string, FaqItem[]>
  );

  const toggleItem = (id: number) => {
    setOpenItems((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-gov-slate">
      {/* Hero Section */}
      <div className="bg-gov-navy-deep px-4 pb-12 pt-24 text-center md:pb-16 md:pt-28">
        <h1 className="text-3xl font-bold text-white md:text-4xl lg:text-5xl">
          Frequently Asked Questions
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-base text-white/60 md:text-lg">
          Mga madalas itanong tungkol sa mga serbisyo ng Municipality of Pitogo, Quezon
        </p>

        {/* Search */}
        <div className="mx-auto mt-8 max-w-xl">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-white/40" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search FAQ... (e.g., business permit, barangay clearance)"
              className="h-14 w-full rounded-xl border border-white/10 bg-white/5 pl-12 pr-4 text-base text-white placeholder:text-white/40 outline-none backdrop-blur-sm transition-all focus:border-gov-gold/50 focus:ring-2 focus:ring-gov-gold/20"
              style={{ fontSize: '16px' }}
            />
          </div>
        </div>
      </div>

      {/* Category Filters */}
      <div className="sticky top-16 z-20 border-b border-gov-blue-light bg-white/95 backdrop-blur-sm">
        <div className="mx-auto max-w-6xl overflow-x-auto px-4">
          <div className="flex items-center gap-2 py-3">
            <button
              onClick={() => setActiveCategory(null)}
              className={cn(
                'shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors',
                !activeCategory
                  ? 'bg-gov-navy text-white'
                  : 'bg-gov-slate text-gov-navy/70 hover:bg-gov-blue-light'
              )}
            >
              All ({faqs.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(activeCategory === cat ? null : cat)}
                className={cn(
                  'shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors',
                  activeCategory === cat
                    ? 'bg-gov-navy text-white'
                    : 'bg-gov-slate text-gov-navy/70 hover:bg-gov-blue-light'
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* FAQ Content */}
      <div className="mx-auto max-w-4xl px-4 py-10 md:py-14">
        {filteredFaqs.length === 0 ? (
          <div className="py-16 text-center">
            <Search className="mx-auto h-10 w-10 text-gov-navy/20" />
            <p className="mt-4 text-lg font-medium text-gov-navy/50">
              Walang nahanap na resulta
            </p>
            <p className="mt-1 text-sm text-gov-navy/40">
              Try a different search term or clear the filter
            </p>
          </div>
        ) : (
          Object.entries(groupedFaqs).map(([category, items]) => (
            <div key={category} className="mb-10">
              <h2 className="mb-4 text-lg font-bold text-gov-navy md:text-xl">
                {category}
              </h2>
              <div className="space-y-2">
                {items.map((faq) => (
                  <div
                    key={faq.id}
                    className="overflow-hidden rounded-xl border border-gov-blue-light bg-white transition-shadow hover:shadow-sm"
                  >
                    <button
                      onClick={() => toggleItem(faq.id)}
                      className="flex w-full items-start gap-3 px-5 py-4 text-left"
                    >
                      <ChevronDown
                        className={cn(
                          'mt-0.5 h-5 w-5 shrink-0 text-gov-navy/40 transition-transform',
                          openItems.has(faq.id) && 'rotate-180'
                        )}
                      />
                      <span className="text-sm font-semibold text-gov-navy md:text-base">
                        {faq.question}
                      </span>
                    </button>
                    {openItems.has(faq.id) && (
                      <div className="border-t border-gov-blue-light px-5 py-4 pl-12">
                        <div className="prose prose-sm max-w-none text-gov-navy/70">
                          <p className="whitespace-pre-line text-sm leading-relaxed md:text-base">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))
        )}

        {/* CTA Section */}
        <div className="mt-12 rounded-2xl bg-gov-navy-deep p-8 text-center md:p-12">
          <MessageCircle className="mx-auto h-10 w-10 text-gov-gold" />
          <h3 className="mt-4 text-xl font-bold text-white md:text-2xl">
            Hindi mo nahanap ang sagot?
          </h3>
          <p className="mt-2 text-sm text-white/60 md:text-base">
            Kausapin si Y.A.L.A., ang AI assistant ng Municipality of Pitogo
          </p>
          <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/#platform"
              className="inline-flex h-12 items-center rounded-lg bg-gov-gold px-6 text-sm font-semibold text-gov-navy-deep transition-all hover:bg-gov-gold/90"
            >
              Ask Y.A.L.A.
            </Link>
            <Link
              href="/"
              className="inline-flex h-12 items-center rounded-lg border border-white/20 px-6 text-sm font-semibold text-white transition-all hover:bg-white/10"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
