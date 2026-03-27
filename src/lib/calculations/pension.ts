import type { CalculatorInputs, PensionResult } from '../types';
import { FRS_PENSION_MULTIPLIER, AFC_YEARS_PRE_2011, AFC_YEARS_POST_2011 } from '../constants';
import { projectSalaryHistory, computeAFC } from './salary';

export function calculatePension(inputs: CalculatorInputs): PensionResult {
  const yearsUntilRetirement = inputs.retirementAge - inputs.currentAge;
  const totalYearsOfService = inputs.yearsOfService + yearsUntilRetirement;

  const afcYears =
    inputs.hirePeriod === 'before2011' ? AFC_YEARS_PRE_2011 : AFC_YEARS_POST_2011;

  const salaryHistory = projectSalaryHistory(
    inputs.currentSalary,
    yearsUntilRetirement,
    inputs.salaryRaiseRate
  );

  const afc = computeAFC(salaryHistory, afcYears);
  const projectedFinalSalary = salaryHistory[salaryHistory.length - 1];

  // FRS Formula: 1.6% × total years of service × AFC
  const annualBenefit = FRS_PENSION_MULTIPLIER * totalYearsOfService * afc;
  const monthlyBenefit = annualBenefit / 12;

  return {
    annualBenefit,
    monthlyBenefit,
    afc,
    afcYears,
    totalYearsOfService,
    projectedFinalSalary,
  };
}
