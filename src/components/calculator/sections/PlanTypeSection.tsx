'use client';

import { SectionCard } from '@/components/ui/SectionCard';
import type { CalculatorInputs, PlanType } from '@/lib/types';

interface Props {
  planType: PlanType;
  onChange: <K extends keyof CalculatorInputs>(field: K, value: CalculatorInputs[K]) => void;
}

export function PlanTypeSection({ planType, onChange }: Props) {
  return (
    <SectionCard
      title="FRS Plan Type"
      description="Florida educators belong to one plan — select yours."
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <PlanCard
          selected={planType === 'pension'}
          onClick={() => onChange('planType', 'pension')}
          title="FRS Pension Plan"
          badge="Defined Benefit"
          badgeColor="blue"
          description="A guaranteed monthly benefit based on your years of service and average final compensation."
          bullets={[
            'Guaranteed income for life',
            '1.6% × years of service × AFC',
            'AFC: avg of highest 5 (pre-2011) or 8 (post-2011) years',
          ]}
        />
        <PlanCard
          selected={planType === 'investment'}
          onClick={() => onChange('planType', 'investment')}
          title="FRS Investment Plan"
          badge="Defined Contribution"
          badgeColor="green"
          description="Individual account funded by your 3% + employer's 8.3% contributions, invested and grown over time."
          bullets={[
            'You own the account balance',
            '11.3% total contributions',
            'Returns depend on investments',
          ]}
        />
      </div>
    </SectionCard>
  );
}

interface PlanCardProps {
  selected: boolean;
  onClick: () => void;
  title: string;
  badge: string;
  badgeColor: 'blue' | 'green';
  description: string;
  bullets: string[];
}

function PlanCard({ selected, onClick, title, badge, badgeColor, description, bullets }: PlanCardProps) {
  const ringColor = selected ? 'ring-2 ring-blue-600 border-blue-600' : 'border-gray-200 hover:border-gray-400';
  const badgeClass =
    badgeColor === 'blue'
      ? 'bg-blue-100 text-blue-700'
      : 'bg-green-100 text-green-700';

  return (
    <button
      type="button"
      onClick={onClick}
      className={`text-left rounded-xl border p-5 transition cursor-pointer w-full ${ringColor} ${selected ? 'bg-blue-50' : 'bg-white'}`}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <span className="font-semibold text-gray-900">{title}</span>
        <span className={`text-xs font-medium px-2 py-0.5 rounded-full whitespace-nowrap ${badgeClass}`}>
          {badge}
        </span>
      </div>
      <p className="text-sm text-gray-600 mb-3">{description}</p>
      <ul className="space-y-1">
        {bullets.map((b) => (
          <li key={b} className="text-xs text-gray-500 flex items-start gap-1.5">
            <span className="mt-0.5 text-blue-500">•</span>
            {b}
          </li>
        ))}
      </ul>
      <div className="mt-3 flex items-center gap-2">
        <div
          className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition ${
            selected ? 'border-blue-600' : 'border-gray-300'
          }`}
        >
          {selected && <div className="w-2 h-2 rounded-full bg-blue-600" />}
        </div>
        <span className="text-xs text-gray-500">{selected ? 'Selected' : 'Click to select'}</span>
      </div>
    </button>
  );
}
