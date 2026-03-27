import type { CalculatorInputs, InvestmentPlanResult } from '../types';
import { FRS_TOTAL_CONTRIBUTION, WITHDRAWAL_RATE_4PCT } from '../constants';
import { projectSalaryHistory } from './salary';

/**
 * Future value of an annuity-due (beginning of period):
 * FV = PMT × [(1+r)^n - 1] / r × (1+r)
 */
function fvAnnuityDue(pmt: number, r: number, n: number): number {
  if (r === 0) return pmt * n;
  return pmt * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
}

/**
 * Monthly payment for drawdown of a present value over n months:
 * PMT = PV × r / [1 - (1+r)^-n]
 */
function pmtFromPV(pv: number, monthlyRate: number, months: number): number {
  if (monthlyRate === 0) return pv / months;
  return (pv * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -months));
}

export function calculateInvestmentPlan(inputs: CalculatorInputs): InvestmentPlanResult {
  const yearsUntilRetirement = inputs.retirementAge - inputs.currentAge;
  const annualReturn = inputs.investmentReturnRate;
  const monthlyReturn = annualReturn / 12;

  let estimatedCurrentBalance = 0;
  let contributionsUsed: 'provided' | 'estimated' = 'estimated';

  if (inputs.currentBalance !== undefined && inputs.currentBalance > 0) {
    estimatedCurrentBalance = inputs.currentBalance;
    contributionsUsed = 'provided';
  } else {
    // Estimate current balance from start date or years of service
    let yearsSinceStart = 0;
    if (inputs.planStartDate) {
      const start = new Date(inputs.planStartDate);
      const now = new Date();
      const ms = now.getTime() - start.getTime();
      yearsSinceStart = Math.max(0, Math.floor(ms / (365.25 * 24 * 3600 * 1000)));
    } else if (inputs.yearsOfService > 0) {
      yearsSinceStart = inputs.yearsOfService;
    }

    if (yearsSinceStart > 0) {
      const annualContrib = FRS_TOTAL_CONTRIBUTION * inputs.currentSalary;
      estimatedCurrentBalance = fvAnnuityDue(annualContrib, annualReturn, yearsSinceStart);
    }
  }

  // Grow current balance to retirement
  const fvCurrentBalance =
    estimatedCurrentBalance * Math.pow(1 + annualReturn, yearsUntilRetirement);

  // Add future contributions (salary grows each year with raises)
  const salaries = projectSalaryHistory(
    inputs.currentSalary,
    yearsUntilRetirement,
    inputs.salaryRaiseRate
  );

  let fvFutureContribs = 0;
  for (let i = 0; i < yearsUntilRetirement; i++) {
    const annualContrib = FRS_TOTAL_CONTRIBUTION * salaries[i];
    // Contribution at start of year i grows for (yearsUntilRetirement - i) years
    fvFutureContribs += annualContrib * Math.pow(1 + annualReturn, yearsUntilRetirement - i);
  }

  const projectedBalance = fvCurrentBalance + fvFutureContribs;

  const annualIncome4Pct = projectedBalance * WITHDRAWAL_RATE_4PCT;
  const monthlyIncome4Pct = annualIncome4Pct / 12;

  const monthlyIncomeDrawdown = pmtFromPV(
    projectedBalance,
    monthlyReturn,
    inputs.retirementYears * 12
  );

  return {
    projectedBalance,
    annualIncome4Pct,
    monthlyIncome4Pct,
    monthlyIncomeDrawdown,
    contributionsUsed,
    estimatedCurrentBalance,
  };
}
