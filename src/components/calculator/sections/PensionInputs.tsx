'use client';

import { InputField } from '@/components/ui/InputField';
import { SectionCard } from '@/components/ui/SectionCard';
import type { CalculatorInputs, HirePeriod } from '@/lib/types';
import type { FormErrors } from '@/hooks/useCalculatorForm';

interface Props {
  inputs: CalculatorInputs;
  errors: FormErrors;
  onChange: <K extends keyof CalculatorInputs>(field: K, value: CalculatorInputs[K]) => void;
}

export function PensionInputs({ inputs, errors, onChange }: Props) {
  return (
    <SectionCard
      title="Pension Plan Details"
      description="Used to calculate your projected FRS pension benefit."
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Hire period selector */}
        <div className="flex flex-col gap-1 sm:col-span-2">
          <span className="text-sm font-medium text-gray-700">FRS Hire Date</span>
          <p className="text-xs text-gray-500 mb-2">
            Determines how many years are averaged for your AFC (Average Final Compensation).
          </p>
          <div className="grid grid-cols-2 gap-3">
            {(
              [
                {
                  value: 'before2011' as HirePeriod,
                  label: 'Hired Before 2011',
                  sub: 'AFC = avg of highest 5 years',
                },
                {
                  value: 'after2011' as HirePeriod,
                  label: 'Hired 2011 or After',
                  sub: 'AFC = avg of highest 8 years',
                },
              ] as const
            ).map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => onChange('hirePeriod', opt.value)}
                className={[
                  'rounded-lg border p-3 text-left transition',
                  inputs.hirePeriod === opt.value
                    ? 'ring-2 ring-blue-600 border-blue-600 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-400 bg-white',
                ].join(' ')}
              >
                <div className="font-medium text-sm text-gray-900">{opt.label}</div>
                <div className="text-xs text-gray-500 mt-0.5">{opt.sub}</div>
              </button>
            ))}
          </div>
        </div>

        <InputField
          label="Current Years of FRS Service"
          id="yearsOfService"
          value={inputs.yearsOfService}
          onChange={(v) => onChange('yearsOfService', v as number)}
          type="number"
          min={0}
          max={50}
          step={1}
          error={errors.yearsOfService}
          helpText="Enter 0 if you're just starting."
        />
      </div>
    </SectionCard>
  );
}
