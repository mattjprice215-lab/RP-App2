'use client';

import type { CalculatorInputs } from '@/lib/types';
import type { FormErrors } from '@/hooks/useCalculatorForm';
import { PersonalInfoSection } from './sections/PersonalInfoSection';
import { PlanTypeSection } from './sections/PlanTypeSection';
import { PensionInputs } from './sections/PensionInputs';
import { InvestmentInputs } from './sections/InvestmentInputs';
import { Plan403bSection } from './sections/Plan403bSection';
import { AssumptionsSection } from './sections/AssumptionsSection';

interface Props {
  inputs: CalculatorInputs;
  errors: FormErrors;
  onFieldChange: <K extends keyof CalculatorInputs>(field: K, value: CalculatorInputs[K]) => void;
  onCalculate: () => void;
  onReset: () => void;
}

export function CalculatorForm({ inputs, errors, onFieldChange, onCalculate, onReset }: Props) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onCalculate();
      }}
      className="space-y-4"
    >
      <PersonalInfoSection inputs={inputs} errors={errors} onChange={onFieldChange} />
      <PlanTypeSection planType={inputs.planType} onChange={onFieldChange} />

      {inputs.planType === 'pension' ? (
        <PensionInputs inputs={inputs} errors={errors} onChange={onFieldChange} />
      ) : (
        <InvestmentInputs inputs={inputs} errors={errors} onChange={onFieldChange} />
      )}

      <Plan403bSection inputs={inputs} errors={errors} onChange={onFieldChange} />
      <AssumptionsSection inputs={inputs} errors={errors} onChange={onFieldChange} />

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          className="flex-1 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-semibold py-3 px-6 transition shadow-sm text-sm"
        >
          Calculate Retirement Plan
        </button>
        <button
          type="button"
          onClick={onReset}
          className="rounded-xl border border-gray-300 hover:border-gray-400 text-gray-600 hover:text-gray-800 font-medium py-3 px-5 transition text-sm"
        >
          Reset
        </button>
      </div>
    </form>
  );
}
