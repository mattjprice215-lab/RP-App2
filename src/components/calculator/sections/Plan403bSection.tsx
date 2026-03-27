'use client';

import { InputField } from '@/components/ui/InputField';
import { SectionCard } from '@/components/ui/SectionCard';
import type { CalculatorInputs, Plan403bType } from '@/lib/types';
import type { FormErrors } from '@/hooks/useCalculatorForm';

interface Props {
  inputs: CalculatorInputs;
  errors: FormErrors;
  onChange: <K extends keyof CalculatorInputs>(field: K, value: CalculatorInputs[K]) => void;
}

const PLAN_OPTIONS: { value: Plan403bType; label: string; sub: string; color: string }[] = [
  {
    value: 'traditional',
    label: 'Traditional 403(b)',
    sub: 'Pre-tax contributions · Reduce taxable income now · Taxed at withdrawal',
    color: 'blue',
  },
  {
    value: 'roth',
    label: 'Roth 403(b)',
    sub: 'After-tax contributions · No deduction now · Tax-free growth & withdrawals',
    color: 'purple',
  },
  {
    value: 'both',
    label: 'Both Plans',
    sub: 'Split contributions evenly between Traditional and Roth',
    color: 'green',
  },
];

export function Plan403bSection({ inputs, errors, onChange }: Props) {
  const showTraditional =
    inputs.plan403bType === 'traditional' || inputs.plan403bType === 'both';
  const showRoth = inputs.plan403bType === 'roth' || inputs.plan403bType === 'both';

  return (
    <SectionCard
      title="403(b) / Roth 403(b) Plan"
      description="Select which supplemental retirement account you have or want to contribute to."
    >
      {/* Plan type selector */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">
        {PLAN_OPTIONS.map((opt) => {
          const selected = inputs.plan403bType === opt.value;
          const ringMap: Record<string, string> = {
            blue: 'ring-blue-600 border-blue-600 bg-blue-50',
            purple: 'ring-purple-600 border-purple-600 bg-purple-50',
            green: 'ring-green-600 border-green-600 bg-green-50',
          };
          const dotMap: Record<string, string> = {
            blue: 'border-blue-600',
            purple: 'border-purple-600',
            green: 'border-green-600',
          };
          const dotFillMap: Record<string, string> = {
            blue: 'bg-blue-600',
            purple: 'bg-purple-600',
            green: 'bg-green-600',
          };
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => onChange('plan403bType', opt.value)}
              className={[
                'rounded-xl border p-4 text-left transition w-full',
                selected ? `ring-2 ${ringMap[opt.color]}` : 'border-gray-200 hover:border-gray-400 bg-white',
              ].join(' ')}
            >
              <div className="font-semibold text-sm text-gray-900 mb-1">{opt.label}</div>
              <div className="text-xs text-gray-500 leading-relaxed">{opt.sub}</div>
              <div className="mt-3 flex items-center gap-2">
                <div
                  className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                    selected ? dotMap[opt.color] : 'border-gray-300'
                  }`}
                >
                  {selected && (
                    <div className={`w-2 h-2 rounded-full ${dotFillMap[opt.color]}`} />
                  )}
                </div>
                <span className="text-xs text-gray-500">{selected ? 'Selected' : 'Select'}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Existing balance inputs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {showTraditional && (
          <InputField
            label="Existing Traditional 403(b) Balance"
            id="existing403bBalance"
            value={inputs.existing403bBalance}
            onChange={(v) => onChange('existing403bBalance', v as number | undefined)}
            type="number"
            prefix="$"
            min={0}
            step={100}
            optional
            error={errors.existing403bBalance}
            helpText="Current balance if you already have a 403(b)."
            placeholder="e.g. 10000"
          />
        )}
        {showRoth && (
          <InputField
            label="Existing Roth 403(b) Balance"
            id="existingRoth403bBalance"
            value={inputs.existingRoth403bBalance}
            onChange={(v) => onChange('existingRoth403bBalance', v as number | undefined)}
            type="number"
            prefix="$"
            min={0}
            step={100}
            optional
            error={errors.existingRoth403bBalance}
            helpText="Current balance if you already have a Roth 403(b)."
            placeholder="e.g. 5000"
          />
        )}
      </div>
    </SectionCard>
  );
}
