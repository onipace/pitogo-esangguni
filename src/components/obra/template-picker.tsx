'use client';

import { FileText, Shield, Wallet, ScrollText } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import type { OrdTemplateType } from '@/types';

interface TemplatePickerProps {
  onSelect: (template: OrdTemplateType) => void;
  selected: OrdTemplateType | null;
}

const templates: {
  value: OrdTemplateType;
  label: string;
  description: string;
  icon: typeof FileText;
}[] = [
  {
    value: 'tax',
    label: 'Tax Ordinance',
    description:
      'Local tax regulations, fee schedules, and revenue measures',
    icon: FileText,
  },
  {
    value: 'regulatory',
    label: 'Regulatory Ordinance',
    description:
      'Rules governing activities, establishments, and public conduct',
    icon: Shield,
  },
  {
    value: 'appropriation',
    label: 'Appropriation Ordinance',
    description:
      'Municipal budget allocations and fund appropriations',
    icon: Wallet,
  },
  {
    value: 'general',
    label: 'General Ordinance',
    description:
      'General welfare measures, policies, and municipal regulations',
    icon: ScrollText,
  },
];

export default function TemplatePicker({
  onSelect,
  selected,
}: TemplatePickerProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {templates.map((template) => {
        const Icon = template.icon;
        const isSelected = selected === template.value;

        return (
          <Card
            key={template.value}
            role="button"
            tabIndex={0}
            onClick={() => onSelect(template.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelect(template.value);
              }
            }}
            className={cn(
              'cursor-pointer border-2 transition-all hover:shadow-md',
              isSelected
                ? 'border-emerald-500 ring-2 ring-emerald-200'
                : 'border-transparent hover:border-slate-200'
            )}
          >
            <CardContent className="flex items-start gap-4 pt-2">
              <div
                className={cn(
                  'flex h-12 w-12 shrink-0 items-center justify-center rounded-xl',
                  isSelected ? 'bg-emerald-100' : 'bg-emerald-50'
                )}
              >
                <Icon
                  className={cn(
                    'h-6 w-6',
                    isSelected ? 'text-emerald-700' : 'text-emerald-600'
                  )}
                />
              </div>
              <div className="min-w-0">
                <h3 className="text-base font-semibold text-slate-900">
                  {template.label}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-500">
                  {template.description}
                </p>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
