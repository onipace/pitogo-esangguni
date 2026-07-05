'use client';

import { useState } from 'react';
import {
  Loader2,
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
  CheckCircle2,
  Download,
  XCircle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import TemplatePicker from '@/components/obra/template-picker';
import type {
  OrdTemplateType,
  DraftDetails,
  ReviewResult,
  ComplianceRisk,
} from '@/types';

const STEPS = [
  { number: 1, label: 'Template' },
  { number: 2, label: 'Details' },
  { number: 3, label: 'Draft' },
  { number: 4, label: 'Review' },
];

function StepIndicator({ currentStep }: { currentStep: number }) {
  return (
    <div className="mb-5 flex items-center justify-center">
      {STEPS.map((step, idx) => (
        <div key={step.number} className="flex items-center">
          <div className="flex flex-col items-center">
            <div
              className={cn(
                'flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold transition-colors',
                currentStep === step.number
                  ? 'bg-emerald-600 text-white'
                  : currentStep > step.number
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-slate-100 text-slate-400'
              )}
            >
              {currentStep > step.number ? (
                <CheckCircle2 className="h-5 w-5" />
              ) : (
                step.number
              )}
            </div>
            <span
              className={cn(
                'mt-1.5 text-xs font-medium',
                currentStep === step.number
                  ? 'text-emerald-700'
                  : currentStep > step.number
                    ? 'text-emerald-600'
                    : 'text-slate-400'
              )}
            >
              {step.label}
            </span>
          </div>
          {idx < STEPS.length - 1 && (
            <div
              className={cn(
                'mx-3 mb-5 h-0.5 w-16 rounded transition-colors',
                currentStep > step.number ? 'bg-emerald-400' : 'bg-slate-200'
              )}
            />
          )}
        </div>
      ))}
    </div>
  );
}

function ScoreDisplay({ score }: { score: number }) {
  const color =
    score >= 80
      ? 'text-emerald-600'
      : score >= 60
        ? 'text-amber-500'
        : 'text-red-600';
  const bgColor =
    score >= 80
      ? 'bg-emerald-50 border-emerald-200'
      : score >= 60
        ? 'bg-amber-50 border-amber-200'
        : 'bg-red-50 border-red-200';
  const label =
    score >= 80 ? 'Good Compliance' : score >= 60 ? 'Needs Attention' : 'High Risk';

  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-xl border-2 p-6',
        bgColor
      )}
    >
      <span className={cn('text-5xl font-bold', color)}>{score}</span>
      <span className={cn('mt-1 text-sm font-medium', color)}>{label}</span>
      <span className="mt-0.5 text-xs text-slate-400">out of 100</span>
    </div>
  );
}

function RiskCard({ risk }: { risk: ComplianceRisk }) {
  const severityConfig = {
    low: {
      bg: 'bg-green-50',
      border: 'border-green-200',
      badgeBg: 'bg-green-100 text-green-800',
      icon: 'text-green-500',
    },
    medium: {
      bg: 'bg-amber-50',
      border: 'border-amber-200',
      badgeBg: 'bg-amber-100 text-amber-800',
      icon: 'text-amber-500',
    },
    high: {
      bg: 'bg-red-50',
      border: 'border-red-200',
      badgeBg: 'bg-red-100 text-red-800',
      icon: 'text-red-500',
    },
  };
  const config = severityConfig[risk.severity];

  return (
    <Card className={cn('border', config.border, config.bg)}>
      <CardContent className="pt-2">
        <div className="mb-2 flex items-center justify-between">
          <Badge className={config.badgeBg}>
            {risk.severity.charAt(0).toUpperCase() + risk.severity.slice(1)} Risk
          </Badge>
          <span className="text-xs font-medium text-slate-500">
            {risk.section}
          </span>
        </div>
        <p className="mb-2 text-sm font-medium text-slate-800">
          {risk.description}
        </p>
        <div className="flex items-start gap-2 rounded-lg bg-white/70 p-2.5">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
          <p className="text-xs leading-relaxed text-slate-600">
            <span className="font-semibold">Recommendation:</span>{' '}
            {risk.recommendation}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

function ReviewResultsPanel({ result }: { result: ReviewResult }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <ScoreDisplay score={result.overallScore} />

        <div className="md:col-span-2 space-y-2">
          <h4 className="text-sm font-semibold text-slate-700">Summary</h4>
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-lg border border-slate-200 bg-white p-3 text-center">
              <span className="block text-lg font-bold text-slate-800">
                {result.risks.length}
              </span>
              <span className="text-xs text-slate-500">Compliance Risks</span>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-3 text-center">
              <span className="block text-lg font-bold text-slate-800">
                {result.structuralIssues.length}
              </span>
              <span className="text-xs text-slate-500">Structural Issues</span>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-3 text-center">
              <span className="block text-lg font-bold text-slate-800">
                {result.missingSections.length}
              </span>
              <span className="text-xs text-slate-500">Missing Sections</span>
            </div>
          </div>
        </div>
      </div>

      {result.risks.length > 0 && (
        <div>
          <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-700">
            <AlertTriangle className="h-4 w-4 text-amber-500" />
            Compliance Risks
          </h4>
          <div className="space-y-3">
            {result.risks.map((risk, i) => (
              <RiskCard key={i} risk={risk} />
            ))}
          </div>
        </div>
      )}

      {result.structuralIssues.length > 0 && (
        <div>
          <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-700">
            <XCircle className="h-4 w-4 text-red-400" />
            Structural Issues
          </h4>
          <ul className="space-y-2">
            {result.structuralIssues.map((issue, i) => (
              <li
                key={i}
                className="flex items-start gap-2 rounded-lg border border-slate-200 bg-white p-3 text-sm text-slate-700"
              >
                <span className="mt-0.5 block h-1.5 w-1.5 shrink-0 rounded-full bg-red-400" />
                {issue}
              </li>
            ))}
          </ul>
        </div>
      )}

      {result.missingSections.length > 0 && (
        <div>
          <h4 className="mb-3 text-sm font-semibold text-slate-700">
            Missing Sections
          </h4>
          <div className="flex flex-wrap gap-2">
            {result.missingSections.map((section, i) => (
              <Badge key={i} className="bg-slate-100 text-slate-700">
                {section}
              </Badge>
            ))}
          </div>
        </div>
      )}

      <div className="pt-2">
        <Button
          variant="outline"
          onClick={() => alert('Export feature coming soon')}
          className="gap-2"
        >
          <Download className="h-4 w-4" />
          Export Report
        </Button>
      </div>
    </div>
  );
}

export default function DraftWizard() {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedTemplate, setSelectedTemplate] =
    useState<OrdTemplateType | null>(null);
  const [draftDetails, setDraftDetails] = useState<DraftDetails>({
    title: '',
    subjectMatter: '',
    keyProvisions: '',
    targetArea: '',
  });
  const [generatedDraft, setGeneratedDraft] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [reviewResult, setReviewResult] = useState<ReviewResult | null>(null);
  const [isReviewing, setIsReviewing] = useState(false);

  const canAdvance = (): boolean => {
    switch (currentStep) {
      case 1:
        return selectedTemplate !== null;
      case 2:
        return (
          draftDetails.title.trim() !== '' &&
          draftDetails.subjectMatter.trim() !== '' &&
          draftDetails.keyProvisions.trim() !== '' &&
          draftDetails.targetArea.trim() !== ''
        );
      case 3:
        return generatedDraft.trim() !== '';
      case 4:
        return reviewResult !== null;
      default:
        return false;
    }
  };

  const handleGenerateDraft = async () => {
    setIsGenerating(true);
    try {
      const response = await fetch('/api/obra/draft', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          template: selectedTemplate,
          details: draftDetails,
        }),
      });
      const data = await response.json();
      setGeneratedDraft(data.draft);
    } catch (error) {
      console.error('Failed to generate draft:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleReviewCompliance = async () => {
    setIsReviewing(true);
    try {
      const response = await fetch('/api/obra/review', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ draft: generatedDraft }),
      });
      const data: ReviewResult = await response.json();
      setReviewResult(data);
    } catch (error) {
      console.error('Failed to review draft:', error);
    } finally {
      setIsReviewing(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl py-3">
      <StepIndicator currentStep={currentStep} />

      <div>
        {/* Step 1: Template Selection */}
        {currentStep === 1 && (
          <div>
            <h3 className="mb-1 text-lg font-semibold text-slate-900">
              Choose Ordinance Template
            </h3>
            <p className="mb-6 text-sm text-slate-500">
              Select the type of ordinance you want to draft. This determines
              the structure and required provisions.
            </p>
            <TemplatePicker
              onSelect={setSelectedTemplate}
              selected={selectedTemplate}
            />
          </div>
        )}

        {/* Step 2: Details Form */}
        {currentStep === 2 && (
          <div>
            <h3 className="mb-1 text-lg font-semibold text-slate-900">
              Ordinance Details
            </h3>
            <p className="mb-6 text-sm text-slate-500">
              Provide the key details for your{' '}
              {selectedTemplate && selectedTemplate.charAt(0).toUpperCase() + selectedTemplate.slice(1)}{' '}
              Ordinance.
            </p>
            <div className="space-y-5">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Title
                </label>
                <Input
                  placeholder="e.g., An Ordinance Imposing a Municipal Tax on..."
                  value={draftDetails.title}
                  onChange={(e) =>
                    setDraftDetails((d) => ({
                      ...d,
                      title: e.target.value,
                    }))
                  }
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Subject Matter
                </label>
                <Input
                  placeholder="e.g., Regulation of commercial establishments in the public market"
                  value={draftDetails.subjectMatter}
                  onChange={(e) =>
                    setDraftDetails((d) => ({
                      ...d,
                      subjectMatter: e.target.value,
                    }))
                  }
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Key Provisions
                </label>
                <Textarea
                  placeholder="Describe the main provisions, rules, or measures to include..."
                  rows={4}
                  value={draftDetails.keyProvisions}
                  onChange={(e) =>
                    setDraftDetails((d) => ({
                      ...d,
                      keyProvisions: e.target.value,
                    }))
                  }
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                  Target Area
                </label>
                <Input
                  placeholder="e.g., Municipality of Pitogo, Quezon"
                  value={draftDetails.targetArea}
                  onChange={(e) =>
                    setDraftDetails((d) => ({
                      ...d,
                      targetArea: e.target.value,
                    }))
                  }
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Generate Draft */}
        {currentStep === 3 && (
          <div>
            <h3 className="mb-1 text-lg font-semibold text-slate-900">
              Generated Draft
            </h3>
            <p className="mb-6 text-sm text-slate-500">
              Review the AI-generated ordinance draft below. You can regenerate
              if needed.
            </p>

            {!generatedDraft && !isGenerating && (
              <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 py-10">
                <p className="mb-4 text-sm text-slate-500">
                  Click the button below to generate your ordinance draft.
                </p>
                <Button
                  onClick={handleGenerateDraft}
                  className="gap-2 bg-emerald-600 text-white hover:bg-emerald-700"
                >
                  Generate Draft
                </Button>
              </div>
            )}

            {isGenerating && (
              <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white py-10">
                <Loader2 className="h-8 w-8 animate-spin text-emerald-600" />
                <p className="mt-3 text-sm font-medium text-slate-600">
                  Generating your ordinance draft...
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  This may take a few moments
                </p>
              </div>
            )}

            {generatedDraft && !isGenerating && (
              <div className="space-y-4">
                <div className="max-h-[500px] overflow-y-auto rounded-xl border border-slate-200 bg-white p-8">
                  <div
                    className="whitespace-pre-wrap font-serif text-sm leading-relaxed text-slate-800"
                    style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
                  >
                    {generatedDraft}
                  </div>
                </div>
                <Button
                  variant="outline"
                  onClick={handleGenerateDraft}
                  className="gap-2"
                >
                  <Loader2 className="h-4 w-4" />
                  Regenerate
                </Button>
              </div>
            )}
          </div>
        )}

        {/* Step 4: Compliance Review */}
        {currentStep === 4 && (
          <div>
            <h3 className="mb-1 text-lg font-semibold text-slate-900">
              Compliance Review
            </h3>
            <p className="mb-6 text-sm text-slate-500">
              Review the ordinance draft for compliance with R.A. 7160 and
              proper legislative structure.
            </p>

            {!reviewResult && !isReviewing && (
              <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 py-10">
                <p className="mb-4 text-sm text-slate-500">
                  Analyze your draft for legal compliance and structural issues.
                </p>
                <Button
                  onClick={handleReviewCompliance}
                  className="gap-2 bg-emerald-600 text-white hover:bg-emerald-700"
                >
                  Review Compliance
                </Button>
              </div>
            )}

            {isReviewing && (
              <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-white py-10">
                <Loader2 className="h-8 w-8 animate-spin text-emerald-600" />
                <p className="mt-3 text-sm font-medium text-slate-600">
                  Analyzing compliance with R.A. 7160...
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Checking legal basis, structure, and potential risks
                </p>
              </div>
            )}

            {reviewResult && !isReviewing && (
              <ReviewResultsPanel result={reviewResult} />
            )}
          </div>
        )}
      </div>

      {/* Navigation */}
      <Separator className="my-6" />
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          onClick={() => setCurrentStep((s) => Math.max(1, s - 1))}
          disabled={currentStep === 1}
          className="gap-1"
        >
          <ChevronLeft className="h-4 w-4" />
          Back
        </Button>
        {currentStep < 4 && (
          <Button
            onClick={() => setCurrentStep((s) => Math.min(4, s + 1))}
            disabled={!canAdvance()}
            className="gap-1 bg-emerald-600 text-white hover:bg-emerald-700 disabled:opacity-50"
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
}

export { ReviewResultsPanel };
