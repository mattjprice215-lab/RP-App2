'use client';

import type { CalculationResults } from '@/lib/types';
import { formatCurrency, formatPercent, formatNumber } from '@/lib/formatters';

interface Props {
  results: CalculationResults;
}

export function FRSBenefitCard({ results }: Props) {
  const { pension, investmentPlan, inputs } = results;

  return (
    <div className="rounded-xl border border-gray-200 bg-white shadow-sm p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-900">FRS Benefit Projection</h3>
        <span className="text-xs font-medium px-2 py-1 rounded-full bg-blue-100 text-blue-800">
          {inputs.planType === 'pension' ? 'Pension Plan' : 'Investment Plan'}
        </span>
      </div>

      {pension && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Metric
              label="Annual Pension Benefit"
              value={formatCurrency(pension.annualBenefit)}
              large
            />
            <Metric
              label="Monthly Pension Benefit"
              value={formatCurrency(pension.monthlyBenefit)}
              large
            />
          </div>
          <Divider />
          <div className="grid grid-cols-3 gap-3 text-sm">
            <Metric label="Total Years of Service" value={`${pension.totalYearsOfService} yrs`} />
            <Metric
              label={`AFC (avg top ${pension.afcYears} yrs)`}
              value={formatCurrency(pension.afc)}
            />
            <Metric
              label="Projected Final Salary"
              value={formatCurrency(pension.projectedFinalSalary)}
            />
          </div>
          <FormulaBox
            formula={`1.6% × ${pension.totalYearsOfService} yrs × ${formatCurrency(pension.afc)} AFC = ${formatCurrency(pension.annualBenefit)}/yr`}
          />
        </div>
      )}

      {investmentPlan && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Metric
              label="Projected Balance at Retirement"
              value={formatCurrency(investmentPlan.projectedBalance)}
              large
            />
            <Metric
              label="Monthly Income (4% Rule)"
              value={formatCurrency(investmentPlan.monthlyIncome4Pct)}
              large
            />
          </div>
          <Divider />
          <div className="grid grid-cols-3 gap-3 text-sm">
            <Metric
              label={`Monthly Income (${inputs.retirementYears}-yr Drawdown)`}
              value={formatCurrency(investmentPlan.monthlyIncomeDrawdown)}
            />
            <Metric
              label="Annual Income (4% Rule)"
              value={formatCurrency(investmentPlan.annualIncome4Pct)}
            />
            <Metric
              label="Est. Current Balance"
              value={
                investmentPlan.contributionsUsed === 'provided'
                  ? `${formatCurrency(inputs.currentBalance ?? 0)} (provided)`
                  : `${formatCurrency(investmentPlan.estimatedCurrentBalance)} (est.)`
              }
            />
          </div>
          <div className="rounded-md bg-blue-50 border border-blue-200 p-3 text-xs text-blue-800">
            <strong>Contributions:</strong> 3% employee + 8.3% employer = 11.3% of your salary each year, projected with {formatPercent(inputs.investmentReturnRate)} annual return.
          </div>
        </div>
      )}
    </div>
  );
}

function Metric({ label, value, large }: { label: string; value: string; large?: boolean }) {
  return (
    <div>
      <div className="text-xs text-gray-500 mb-0.5">{label}</div>
      <div className={large ? 'text-xl font-bold text-gray-900' : 'text-base font-semibold text-gray-900'}>
        {value}
      </div>
    </div>
  );
}

function Divider() {
  return <hr className="border-gray-100" />;
}

function FormulaBox({ formula }: { formula: string }) {
  return (
    <div className="rounded-md bg-gray-50 border border-gray-200 p-3 font-mono text-xs text-gray-600">
      {formula}
    </div>
  );
}
