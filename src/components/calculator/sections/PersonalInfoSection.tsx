'use client';

import { InputField } from '@/components/ui/InputField';
import { SectionCard } from '@/components/ui/SectionCard';
import type { CalculatorInputs } from '@/lib/types';
import type { FormErrors } from '@/hooks/useCalculatorForm';

interface Props {
  inputs: CalculatorInputs;
  errors: FormErrors;
  onChange: <K extends keyof CalculatorInputs>(field: K, value: CalculatorInputs[K]) => void;
}

export function PersonalInfoSection({ inputs, errors, onChange }: Props) {
  return (
    <SectionCard
      title="Personal Information"
      description="Basic details used in all calculations."
    >
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <InputField
          label="Current Age"
          id="currentAge"
          value={inputs.currentAge}
          onChange={(v) => onChange('currentAge', v as number)}
          type="number"
          min={18}
          max={80}
          step={1}
          error={errors.currentAge}
        />
        <InputField
          label="Desired Retirement Age"
          id="retirementAge"
          value={inputs.retirementAge}
          onChange={(v) => onChange('retirementAge', v as number)}
          type="number"
          min={inputs.currentAge + 1}
          max={80}
          step={1}
          error={errors.retirementAge}
        />
        <InputField
          label="Current Annual Salary"
          id="currentSalary"
          value={inputs.currentSalary}
          onChange={(v) => onChange('currentSalary', v as number)}
          type="number"
          prefix="$"
          min={1}
          step={1000}
          error={errors.currentSalary}
        />
      </div>
    </SectionCard>
  );
}
