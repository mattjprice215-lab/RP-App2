'use client';

import { useState } from 'react';
import { InputField } from '@/components/ui/InputField';
import { SectionCard } from '@/components/ui/SectionCard';
import type { CalculatorInputs } from '@/lib/types';
import type { FormErrors } from '@/hooks/useCalculatorForm';

interface Props {
  inputs: CalculatorInputs;
  errors: FormErrors;
  onChange: <K extends keyof CalculatorInputs>(field: K, value: CalculatorInputs[K]) => void;
}

export function AssumptionsSection({ inputs, errors, onChange }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <SectionCard title="Income Goal & Assumptions">
      {/* Always visible: core goal inputs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <InputField
          label="Income Replacement Goal"
          id="incomeReplacementPct"
          value={+(inputs.incomeReplacementPct * 100).toFixed(1)}
          onChange={(v) => onChange('incomeReplacementPct', (v as number) / 100)}
          type="number"
          suffix="%"
          min={1}
          max={200}
          step={5}
          error={errors.incomeReplacementPct}
          helpText="Typical goal: 70–85% of your projected final salary."
        />
        <InputField
          label="Years in Retirement (Drawdown)"
          id="retirementYears"
          value={inputs.retirementYears}
          onChange={(v) => onChange('retirementYears', v as number)}
          type="number"
          suffix="yrs"
          min={5}
          max={50}
          step={1}
          error={errors.retirementYears}
          helpText="Used to calculate monthly 403(b) withdrawals."
        />
      </div>

      {/* Collapsible advanced assumptions */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 text-sm font-medium text-blue-700 hover:text-blue-900 transition"
      >
        <svg
          className={`w-4 h-4 transition-transform ${open ? 'rotate-90' : ''}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
        {open ? 'Hide' : 'Show'} Advanced Assumptions
      </button>

      {open && (
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-gray-100">
          <InputField
            label="Annual Salary Raise"
            id="salaryRaiseRate"
            value={+(inputs.salaryRaiseRate * 100).toFixed(2)}
            onChange={(v) => onChange('salaryRaiseRate', (v as number) / 100)}
            type="number"
            suffix="%"
            min={0}
            max={20}
            step={0.25}
            error={errors.salaryRaiseRate}
            helpText="Applied each year until retirement."
          />
          <InputField
            label="Inflation Rate"
            id="inflationRate"
            value={+(inputs.inflationRate * 100).toFixed(2)}
            onChange={(v) => onChange('inflationRate', (v as number) / 100)}
            type="number"
            suffix="%"
            min={0}
            max={15}
            step={0.25}
            error={errors.inflationRate}
            helpText="For reference only in this version."
          />
          <InputField
            label="Investment Return Rate"
            id="investmentReturnRate"
            value={+(inputs.investmentReturnRate * 100).toFixed(2)}
            onChange={(v) => onChange('investmentReturnRate', (v as number) / 100)}
            type="number"
            suffix="%"
            min={0}
            max={25}
            step={0.25}
            error={errors.investmentReturnRate}
            helpText="Applied to Investment Plan and 403(b) growth."
          />
        </div>
      )}
    </SectionCard>
  );
}
