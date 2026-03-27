'use client';

import type { GapAnalysis, CalculatorInputs } from '@/lib/types';
import { formatCurrency, formatPercent } from '@/lib/formatters';

interface Props {
  gapAnalysis: GapAnalysis;
  inputs: CalculatorInputs;
}

export function IncomeGapCard({ gapAnalysis, inputs }: Props) {
  const { targetAnnualIncome, targetMonthlyIncome, frsAnnualIncome, frsMonthlyIncome, gapAnnual, gapMonthly, coveragePercent, projectedFinalSalary } = gapAnalysis;

  const barWidth = Math.min(100, Math.round(coveragePercent * 100));
  const gapCovered = gapAnnual <= 0;

  return (
    <div className="rounded-xl border border-gray-200 bg-white shadow-sm p-6">
      <h3 className="font-semibold text-gray-900 mb-4">Income Gap Analysis</h3>

      {/* Coverage bar */}
      <div className="mb-5">
        <div className="flex justify-between text-xs text-gray-500 mb-1">
          <span>FRS Coverage</span>
          <span>{formatPercent(coveragePercent)} of target</span>
        </div>
        <div className="h-3 rounded-full bg-gray-100 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all ${gapCovered ? 'bg-green-500' : 'bg-blue-500'}`}
            style={{ width: `${barWidth}%` }}
          />
        </div>
        {!gapCovered && (
          <div className="flex justify-end mt-1">
            <span className="text-xs text-red-500">Gap: {formatPercent(1 - coveragePercent)}</span>
          </div>
        )}
      </div>

      <div className="space-y-3">
        <Row
          label="Projected Final Salary"
          value={formatCurrency(projectedFinalSalary)}
          sublabel={`at age ${inputs.retirementAge}`}
        />
        <Row
          label={`Target Income (${formatPercent(inputs.incomeReplacementPct, 0)} of final salary)`}
          value={formatCurrency(targetAnnualIncome)}
          sublabel={`${formatCurrency(targetMonthlyIncome)}/mo`}
          highlight="target"
        />
        <Row
          label="FRS Benefit"
          value={formatCurrency(frsAnnualIncome)}
          sublabel={`${formatCurrency(frsMonthlyIncome)}/mo`}
          highlight="frs"
        />
        <div className="border-t border-gray-100 pt-3">
          <Row
            label="Income Gap"
            value={gapCovered ? '✓ No gap' : formatCurrency(gapAnnual)}
            sublabel={gapCovered ? 'FRS covers your goal' : `${formatCurrency(gapMonthly)}/mo to fill`}
            highlight={gapCovered ? 'success' : 'gap'}
          />
        </div>
      </div>
    </div>
  );
}

type Highlight = 'target' | 'frs' | 'gap' | 'success' | undefined;

function Row({
  label,
  value,
  sublabel,
  highlight,
}: {
  label: string;
  value: string;
  sublabel?: string;
  highlight?: Highlight;
}) {
  const valueColor =
    highlight === 'gap'
      ? 'text-red-600'
      : highlight === 'success'
      ? 'text-green-600'
      : highlight === 'target'
      ? 'text-gray-900'
      : 'text-blue-700';

  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-gray-600">{label}</span>
      <div className="text-right">
        <div className={`text-sm font-semibold ${valueColor}`}>{value}</div>
        {sublabel && <div className="text-xs text-gray-400">{sublabel}</div>}
      </div>
    </div>
  );
}
