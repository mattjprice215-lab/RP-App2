'use client';

import type { CalculationResults } from '@/lib/types';
import { FRSBenefitCard } from './FRSBenefitCard';
import { IncomeGapCard } from './IncomeGapCard';
import { ContributionCard } from './ContributionCard';
import { IncomeBreakdownChart } from './IncomeBreakdownChart';

interface Props {
  results: CalculationResults;
}

export function ResultsPanel({ results }: Props) {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 pb-1">
        <div className="h-1 flex-1 rounded bg-blue-600" />
        <span className="text-sm font-semibold text-blue-700 uppercase tracking-wide">
          Results
        </span>
        <div className="h-1 flex-1 rounded bg-blue-600" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <FRSBenefitCard results={results} />
        <IncomeGapCard gapAnalysis={results.gapAnalysis} inputs={results.inputs} />
      </div>

      <ContributionCard contrib={results.contrib403b} inputs={results.inputs} />

      <IncomeBreakdownChart results={results} />

      <p className="text-xs text-gray-400 text-center pb-4">
        These projections are estimates for planning purposes only. Consult a financial advisor for personalized retirement advice.
        All values shown in nominal (future) dollars unless noted otherwise.
      </p>
    </div>
  );
}
