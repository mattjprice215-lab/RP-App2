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

export function InvestmentInputs({ inputs, errors, onChange }: Props) {
  const hasBalance =
    inputs.currentBalance !== undefined && inputs.currentBalance > 0;

  return (
    <SectionCard
      title="Investment Plan Details"
      description="Your FRS Investment Plan account grows with 11.3% total contributions (3% yours + 8.3% employer)."
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <InputField
          label="Current Account Balance"
          id="currentBalance"
          value={inputs.currentBalance}
          onChange={(v) => onChange('currentBalance', v as number | undefined)}
          type="number"
          prefix="$"
          min={0}
          step={100}
          optional
          error={errors.currentBalance}
          helpText="Leave blank to estimate from your start date."
          placeholder="e.g. 25000"
        />

        {!hasBalance && (
          <InputField
            label="FRS Investment Plan Start Date"
            id="planStartDate"
            value={inputs.planStartDate}
            onChange={(v) => onChange('planStartDate', v as string | undefined)}
            type="date"
            optional
            error={errors.planStartDate}
            helpText="Used to estimate your current balance."
          />
        )}
      </div>

      <div className="mt-4 rounded-lg bg-blue-50 border border-blue-200 p-3">
        <p className="text-xs text-blue-800">
          <strong>How this works:</strong> If you provide a current balance, we grow it with your
          future contributions. If not, we estimate your balance based on your start date and
          current salary (assuming 7% annual return on 11.3% of salary, paid at the start of each year).
        </p>
      </div>
    </SectionCard>
  );
}
