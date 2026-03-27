'use client';

import { useState, useCallback } from 'react';
import type { CalculatorInputs, CalculationResults } from '@/lib/types';
import { runCalculations } from '@/lib/calculations';
import {
  DEFAULT_RETURN_RATE,
  DEFAULT_SALARY_RAISE,
  DEFAULT_INFLATION,
  DEFAULT_REPLACEMENT_PCT,
  DEFAULT_RETIREMENT_YEARS,
} from '@/lib/constants';

const DEFAULT_INPUTS: CalculatorInputs = {
  currentAge: 35,
  currentSalary: 50000,
  retirementAge: 65,
  planType: 'pension',
  hirePeriod: 'after2011',
  yearsOfService: 5,
  currentBalance: undefined,
  planStartDate: undefined,
  plan403bType: 'traditional',
  existing403bBalance: undefined,
  existingRoth403bBalance: undefined,
  salaryRaiseRate: DEFAULT_SALARY_RAISE,
  inflationRate: DEFAULT_INFLATION,
  investmentReturnRate: DEFAULT_RETURN_RATE,
  incomeReplacementPct: DEFAULT_REPLACEMENT_PCT,
  retirementYears: DEFAULT_RETIREMENT_YEARS,
};

export type FormErrors = Record<string, string>;

export function useCalculatorForm() {
  const [inputs, setInputs] = useState<CalculatorInputs>(DEFAULT_INPUTS);
  const [errors, setErrors] = useState<FormErrors>({});
  const [results, setResults] = useState<CalculationResults | null>(null);
  const [hasCalculated, setHasCalculated] = useState(false);

  const updateField = useCallback(
    <K extends keyof CalculatorInputs>(field: K, value: CalculatorInputs[K]) => {
      setInputs((prev) => ({ ...prev, [field]: value }));
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    },
    []
  );

  const validate = useCallback((): boolean => {
    const e: FormErrors = {};

    if (!inputs.currentAge || inputs.currentAge < 18 || inputs.currentAge > 80)
      e.currentAge = 'Age must be between 18 and 80.';

    if (!inputs.retirementAge || inputs.retirementAge <= inputs.currentAge)
      e.retirementAge = 'Retirement age must be greater than current age.';

    if (!inputs.currentSalary || inputs.currentSalary <= 0)
      e.currentSalary = 'Salary must be greater than $0.';

    if (inputs.planType === 'pension') {
      if (inputs.yearsOfService < 0)
        e.yearsOfService = 'Years of service cannot be negative.';
    }

    if (inputs.incomeReplacementPct <= 0 || inputs.incomeReplacementPct > 2)
      e.incomeReplacementPct = 'Must be between 1% and 200%.';

    if (inputs.retirementYears < 5 || inputs.retirementYears > 50)
      e.retirementYears = 'Must be between 5 and 50 years.';

    if (inputs.investmentReturnRate < 0 || inputs.investmentReturnRate > 0.25)
      e.investmentReturnRate = 'Must be between 0% and 25%.';

    if (inputs.salaryRaiseRate < 0 || inputs.salaryRaiseRate > 0.20)
      e.salaryRaiseRate = 'Must be between 0% and 20%.';

    setErrors(e);
    return Object.keys(e).length === 0;
  }, [inputs]);

  const calculate = useCallback(() => {
    if (!validate()) return;
    try {
      const result = runCalculations(inputs);
      setResults(result);
      setHasCalculated(true);
    } catch (err) {
      console.error('Calculation error:', err);
    }
  }, [inputs, validate]);

  const reset = useCallback(() => {
    setInputs(DEFAULT_INPUTS);
    setErrors({});
    setResults(null);
    setHasCalculated(false);
  }, []);

  return { inputs, errors, results, hasCalculated, updateField, calculate, reset };
}
