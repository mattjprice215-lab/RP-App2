import type { CalculatorInputs, CalculationResults, GapAnalysis } from '../types';
import { calculatePension } from './pension';
import { calculateInvestmentPlan } from './investmentPlan';
import { calculateContrib403b } from './contrib403b';
import { projectSalaryHistory } from './salary';
import { WITHDRAWAL_RATE_4PCT } from '../constants';

export function runCalculations(inputs: CalculatorInputs): CalculationResults {
  const yearsUntilRetirement = inputs.retirementAge - inputs.currentAge;
  const salaries = projectSalaryHistory(
    inputs.currentSalary,
    yearsUntilRetirement,
    inputs.salaryRaiseRate
  );
  const projectedFinalSalary = salaries[salaries.length - 1];

  let pension: CalculationResults['pension'] = undefined;
  let investmentPlan: CalculationResults['investmentPlan'] = undefined;
  let frsAnnualIncome = 0;
  let frsMonthlyIncome = 0;

  if (inputs.planType === 'pension') {
    pension = calculatePension(inputs);
    frsAnnualIncome = pension.annualBenefit;
    frsMonthlyIncome = pension.monthlyBenefit;
  } else {
    investmentPlan = calculateInvestmentPlan(inputs);
    // Use 4% rule as primary income figure for gap analysis
    frsAnnualIncome = investmentPlan.annualIncome4Pct;
    frsMonthlyIncome = investmentPlan.monthlyIncome4Pct;
  }

  const targetAnnualIncome = inputs.incomeReplacementPct * projectedFinalSalary;
  const targetMonthlyIncome = targetAnnualIncome / 12;
  const gapAnnual = Math.max(0, targetAnnualIncome - frsAnnualIncome);
  const gapMonthly = Math.max(0, targetMonthlyIncome - frsMonthlyIncome);
  const coveragePercent = targetAnnualIncome > 0
    ? Math.min(1, frsAnnualIncome / targetAnnualIncome)
    : 1;

  const gapAnalysis: GapAnalysis = {
    targetAnnualIncome,
    targetMonthlyIncome,
    frsAnnualIncome,
    frsMonthlyIncome,
    gapAnnual,
    gapMonthly,
    projectedFinalSalary,
    coveragePercent,
  };

  const contrib403b = calculateContrib403b(inputs, gapAnalysis);

  return {
    inputs,
    pension,
    investmentPlan,
    gapAnalysis,
    contrib403b,
  };
}

export { calculatePension, calculateInvestmentPlan, calculateContrib403b };
export { WITHDRAWAL_RATE_4PCT };
