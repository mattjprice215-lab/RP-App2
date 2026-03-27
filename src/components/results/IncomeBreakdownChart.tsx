'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
  ResponsiveContainer,
} from 'recharts';
import type { CalculationResults } from '@/lib/types';
import { formatCurrency } from '@/lib/formatters';

interface Props {
  results: CalculationResults;
}

export function IncomeBreakdownChart({ results }: Props) {
  const { gapAnalysis, contrib403b } = results;

  const frsMonthly = gapAnalysis.frsMonthlyIncome;
  const contrib403bMonthly = contrib403b.gapFullyCovered ? 0 : contrib403b.monthlyIncomeFrom403b;
  const remainingGap = Math.max(0, gapAnalysis.gapMonthly - contrib403bMonthly);

  const data = [
    {
      name: 'Monthly Retirement Income',
      'FRS Benefit': Math.round(frsMonthly),
      '403(b) Income': Math.round(contrib403bMonthly),
      'Remaining Gap': Math.round(remainingGap),
    },
  ];

  const targetMonthly = Math.round(gapAnalysis.targetMonthlyIncome);

  return (
    <div className="rounded-xl border border-gray-200 bg-white shadow-sm p-6">
      <h3 className="font-semibold text-gray-900 mb-1">Retirement Income Breakdown</h3>
      <p className="text-xs text-gray-500 mb-4">Monthly income at retirement (in today&apos;s dollars)</p>

      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="name" tick={{ fontSize: 12 }} />
            <YAxis
              tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
              tick={{ fontSize: 11 }}
              width={55}
            />
            <Tooltip
              formatter={(value: number, name: string) => [formatCurrency(value), name]}
              contentStyle={{ fontSize: 12, borderRadius: 8 }}
            />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <ReferenceLine
              y={targetMonthly}
              stroke="#6366f1"
              strokeDasharray="6 3"
              strokeWidth={2}
              label={{
                value: `Target: ${formatCurrency(targetMonthly)}/mo`,
                position: 'right',
                fontSize: 11,
                fill: '#6366f1',
              }}
            />
            <Bar dataKey="FRS Benefit" stackId="a" fill="#3b82f6" radius={[0, 0, 0, 0]} />
            <Bar dataKey="403(b) Income" stackId="a" fill="#22c55e" radius={[0, 0, 0, 0]} />
            {remainingGap > 0 && (
              <Bar dataKey="Remaining Gap" stackId="a" fill="#fca5a5" radius={[4, 4, 0, 0]} />
            )}
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Summary legend */}
      <div className="mt-4 grid grid-cols-3 gap-3 text-center text-xs">
        <SummaryItem color="bg-blue-500" label="FRS Benefit" value={formatCurrency(frsMonthly) + '/mo'} />
        <SummaryItem color="bg-green-500" label="403(b) Income" value={formatCurrency(contrib403bMonthly) + '/mo'} />
        <SummaryItem
          color="bg-indigo-500"
          label="Target"
          value={formatCurrency(targetMonthly) + '/mo'}
          dashed
        />
      </div>
    </div>
  );
}

function SummaryItem({
  color,
  label,
  value,
  dashed,
}: {
  color: string;
  label: string;
  value: string;
  dashed?: boolean;
}) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div
        className={`w-4 h-1.5 rounded ${color} ${dashed ? 'opacity-60' : ''}`}
        style={dashed ? { backgroundImage: 'repeating-linear-gradient(to right, currentColor 0, currentColor 6px, transparent 6px, transparent 10px)' } : {}}
      />
      <span className="text-gray-500">{label}</span>
      <span className="font-semibold text-gray-800">{value}</span>
    </div>
  );
}
