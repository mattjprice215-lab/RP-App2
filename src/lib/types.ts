export type PlanType = 'pension' | 'investment';
export type HirePeriod = 'before2011' | 'after2011';
export type Plan403bType = 'traditional' | 'roth' | 'both';

export interface CalculatorInputs {
  // Personal
  currentAge: number;
  currentSalary: number;
  retirementAge: number;

  // FRS plan type (either/or)
  planType: PlanType;

  // Pension-specific
  hirePeriod: HirePeriod;
  yearsOfService: number;

  // Investment Plan-specific
  currentBalance: number | undefined;   // undefined = not provided, estimate from start
  planStartDate: string | undefined;    // ISO date string, used when no balance

  // 403b inputs
  plan403bType: Plan403bType;
  existing403bBalance: number | undefined;
  existingRoth403bBalance: number | undefined;

  // Assumptions
  salaryRaiseRate: number;      // e.g. 0.02 for 2%
  inflationRate: number;        // e.g. 0.03 for 3%
  investmentReturnRate: number; // default 0.07
  incomeReplacementPct: number; // e.g. 0.80 for 80%
  retirementYears: number;      // drawdown period in years, e.g. 25
}

export interface PensionResult {
  annualBenefit: number;
  monthlyBenefit: number;
  afc: number;
  afcYears: number;
  totalYearsOfService: number;
  projectedFinalSalary: number;
}

export interface InvestmentPlanResult {
  projectedBalance: number;
  annualIncome4Pct: number;
  monthlyIncome4Pct: number;
  monthlyIncomeDrawdown: number;
  contributionsUsed: 'provided' | 'estimated';
  estimatedCurrentBalance: number;
}

export interface GapAnalysis {
  targetAnnualIncome: number;
  targetMonthlyIncome: number;
  frsAnnualIncome: number;
  frsMonthlyIncome: number;
  gapAnnual: number;
  gapMonthly: number;
  projectedFinalSalary: number;
  coveragePercent: number; // frs / target as percent
}

export interface Contrib403bResult {
  requiredMonthlyContrib: number;
  requiredPctOfSalary: number;
  projectedBalance403b: number;
  monthlyIncomeFrom403b: number;
  // If 'both': split evenly
  traditionalMonthlyContrib: number;
  rothMonthlyContrib: number;
  traditionalPct: number;
  rothPct: number;
  gapFullyCovered: boolean;
}

export interface CalculationResults {
  inputs: CalculatorInputs;
  pension: PensionResult | undefined;
  investmentPlan: InvestmentPlanResult | undefined;
  gapAnalysis: GapAnalysis;
  contrib403b: Contrib403bResult;
}
