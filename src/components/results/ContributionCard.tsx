'use client';

import type { Contrib403bResult, CalculatorInputs } from '@/lib/types';
import { formatCurrency, formatPercent } from '@/lib/formatters';

interface Props {
  contrib: Contrib403bResult;
  inputs: CalculatorInputs;
}

export function ContributionCard({ contrib, inputs }: Props) {
  if (contrib.gapFullyCovered) {
    return (
      <div className="rounded-xl border border-green-200 bg-green-50 shadow-sm p-6">
        <h3 className="font-semibold text-gray-900 mb-2">403(b) Contributions</h3>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div>
            <p className="font-semibold text-green-800">Your FRS benefit covers your income goal!</p>
            <p className="text-sm text-green-700 mt-0.5">
              No additional 403(b) contributions are needed to reach your target.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const showTraditional = inputs.plan403bType === 'traditional' || inputs.plan403bType === 'both';
  const showRoth = inputs.plan403bType === 'roth' || inputs.plan403bType === 'both';
  const isBoth = inputs.plan403bType === 'both';

  return (
    <div className="rounded-xl border border-gray-200 bg-white shadow-sm p-6">
      <h3 className="font-semibold text-gray-900 mb-1">Required 403(b) Contributions</h3>
      <p className="text-xs text-gray-500 mb-4">
        To fill your income gap of {formatCurrency(contrib.monthlyIncomeFrom403b)}/mo at retirement.
      </p>

      {/* Total required */}
      <div className="rounded-xl bg-blue-50 border border-blue-200 p-4 mb-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="text-xs text-blue-700 mb-0.5">Total Required</div>
            <div className="text-2xl font-bold text-blue-900">
              {formatPercent(contrib.requiredPctOfSalary)}
            </div>
            <div className="text-xs text-blue-700">of your salary</div>
          </div>
          <div>
            <div className="text-xs text-blue-700 mb-0.5">Monthly Amount</div>
            <div className="text-2xl font-bold text-blue-900">
              {formatCurrency(contrib.requiredMonthlyContrib)}
            </div>
            <div className="text-xs text-blue-700">per month today</div>
          </div>
        </div>
      </div>

      {/* Breakdown by plan type */}
      {isBoth && (
        <div className="grid grid-cols-2 gap-3 mb-4">
          <ContribBox
            label="Traditional 403(b)"
            pct={contrib.traditionalPct}
            monthly={contrib.traditionalMonthlyContrib}
            color="blue"
          />
          <ContribBox
            label="Roth 403(b)"
            pct={contrib.rothPct}
            monthly={contrib.rothMonthlyContrib}
            color="purple"
          />
        </div>
      )}

      {/* Tax treatment notes */}
      <div className="space-y-2">
        {showTraditional && (
          <TaxNote
            color="blue"
            title="Traditional 403(b) — Pre-Tax"
            note={`Contributions reduce your taxable income now by ${formatCurrency(contrib.traditionalMonthlyContrib)}/mo. You'll pay ordinary income tax on withdrawals in retirement.`}
          />
        )}
        {showRoth && (
          <TaxNote
            color="purple"
            title="Roth 403(b) — After-Tax"
            note={`Contributions are made with after-tax dollars (${formatCurrency(contrib.rothMonthlyContrib)}/mo). All growth and qualified withdrawals are completely tax-free.`}
          />
        )}
      </div>

      <div className="mt-4 border-t border-gray-100 pt-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">Projected 403(b) Balance at Retirement</span>
          <span className="font-semibold text-gray-900">{formatCurrency(contrib.projectedBalance403b)}</span>
        </div>
      </div>
    </div>
  );
}

function ContribBox({
  label,
  pct,
  monthly,
  color,
}: {
  label: string;
  pct: number;
  monthly: number;
  color: 'blue' | 'purple';
}) {
  const bg = color === 'blue' ? 'bg-blue-50 border-blue-200' : 'bg-purple-50 border-purple-200';
  const text = color === 'blue' ? 'text-blue-900' : 'text-purple-900';
  const sub = color === 'blue' ? 'text-blue-700' : 'text-purple-700';
  return (
    <div className={`rounded-lg border p-3 ${bg}`}>
      <div className={`text-xs font-medium mb-1 ${sub}`}>{label}</div>
      <div className={`text-lg font-bold ${text}`}>{formatPercent(pct)}</div>
      <div className={`text-xs ${sub}`}>{formatCurrency(monthly)}/mo</div>
    </div>
  );
}

function TaxNote({
  title,
  note,
  color,
}: {
  title: string;
  note: string;
  color: 'blue' | 'purple';
}) {
  const bg = color === 'blue' ? 'bg-blue-50 border-blue-200' : 'bg-purple-50 border-purple-200';
  const titleColor = color === 'blue' ? 'text-blue-800' : 'text-purple-800';
  const noteColor = color === 'blue' ? 'text-blue-700' : 'text-purple-700';
  return (
    <div className={`rounded-lg border p-3 ${bg}`}>
      <div className={`text-xs font-semibold mb-1 ${titleColor}`}>{title}</div>
      <div className={`text-xs ${noteColor}`}>{note}</div>
    </div>
  );
}
