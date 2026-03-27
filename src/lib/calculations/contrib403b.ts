import type { CalculatorInputs, GapAnalysis, Contrib403bResult } from '../types';
import { projectSalaryHistory } from './salary';

/**
 * Present value of a monthly income stream over n months at monthlyRate.
 * PV = PMT × [1 - (1+r)^-n] / r
 */
function pvOfIncome(monthlyIncome: number, monthlyRate: number, months: number): number {
  if (monthlyRate === 0) return monthlyIncome * months;
  return (monthlyIncome * (1 - Math.pow(1 + monthlyRate, -months))) / monthlyRate;
}

/**
 * Future value of an existing balance growing to retirement.
 */
function fvBalance(balance: number, annualReturn: number, years: number): number {
  return balance * Math.pow(1 + annualReturn, years);
}

export function calculateContrib403b(
  inputs: CalculatorInputs,
  gap: GapAnalysis
): Contrib403bResult {
  const ZERO_RESULT: Contrib403bResult = {
    requiredMonthlyContrib: 0,
    requiredPctOfSalary: 0,
    projectedBalance403b: 0,
    monthlyIncomeFrom403b: 0,
    traditionalMonthlyContrib: 0,
    rothMonthlyContrib: 0,
    traditionalPct: 0,
    rothPct: 0,
    gapFullyCovered: true,
  };

  if (gap.gapAnnual <= 0) return ZERO_RESULT;

  const yearsUntilRetirement = inputs.retirementAge - inputs.currentAge;
  const annualReturn = inputs.investmentReturnRate;
  const monthlyReturn = annualReturn / 12;
  const totalMonths = inputs.retirementYears * 12;

  // Required 403b balance at retirement to produce gap monthly income
  const requiredBalance = pvOfIncome(gap.gapMonthly, monthlyReturn, totalMonths);

  // Subtract FV of any existing 403b balances
  const fv403b =
    inputs.existing403bBalance !== undefined && inputs.existing403bBalance > 0
      ? fvBalance(inputs.existing403bBalance, annualReturn, yearsUntilRetirement)
      : 0;

  const fvRoth =
    inputs.existingRoth403bBalance !== undefined && inputs.existingRoth403bBalance > 0
      ? fvBalance(inputs.existingRoth403bBalance, annualReturn, yearsUntilRetirement)
      : 0;

  const netRequiredBalance = Math.max(0, requiredBalance - fv403b - fvRoth);

  if (netRequiredBalance <= 0) return ZERO_RESULT;

  // Compute FV of 1% of monthly salary contributed over all years to retirement
  // (year-by-year, contribution scales with salary raises)
  const salaries = projectSalaryHistory(
    inputs.currentSalary,
    yearsUntilRetirement,
    inputs.salaryRaiseRate
  );

  let fvPerUnitPct = 0;
  for (let year = 0; year < yearsUntilRetirement; year++) {
    const monthlySalary = salaries[year] / 12;
    for (let m = 0; m < 12; m++) {
      const periodsLeft = (yearsUntilRetirement - year) * 12 - m;
      fvPerUnitPct += monthlySalary * Math.pow(1 + monthlyReturn, periodsLeft);
    }
  }

  if (fvPerUnitPct <= 0) return ZERO_RESULT;

  // requiredContribPct is the fraction of monthly salary to contribute
  const requiredContribPct = netRequiredBalance / fvPerUnitPct;
  const requiredMonthlyContrib = requiredContribPct * (inputs.currentSalary / 12);

  // Split between Traditional / Roth based on plan type
  let traditionalPct = 0;
  let rothPct = 0;
  if (inputs.plan403bType === 'traditional') {
    traditionalPct = requiredContribPct;
  } else if (inputs.plan403bType === 'roth') {
    rothPct = requiredContribPct;
  } else {
    // 'both' — split evenly
    traditionalPct = requiredContribPct / 2;
    rothPct = requiredContribPct / 2;
  }

  const traditionalMonthlyContrib = traditionalPct * (inputs.currentSalary / 12);
  const rothMonthlyContrib = rothPct * (inputs.currentSalary / 12);

  return {
    requiredMonthlyContrib,
    requiredPctOfSalary: requiredContribPct,
    projectedBalance403b: netRequiredBalance,
    monthlyIncomeFrom403b: gap.gapMonthly,
    traditionalMonthlyContrib,
    rothMonthlyContrib,
    traditionalPct,
    rothPct,
    gapFullyCovered: false,
  };
}
