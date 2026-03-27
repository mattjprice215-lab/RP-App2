/**
 * Returns an array of salaries: [salary at year 0, year 1, ..., year yearsUntilRetirement].
 * Index 0 = current salary, last index = final salary at retirement.
 */
export function projectSalaryHistory(
  currentSalary: number,
  yearsUntilRetirement: number,
  annualRaiseRate: number
): number[] {
  const salaries: number[] = [];
  for (let i = 0; i <= yearsUntilRetirement; i++) {
    salaries.push(currentSalary * Math.pow(1 + annualRaiseRate, i));
  }
  return salaries;
}

/**
 * Average of the top N highest salaries from the history array.
 * With monotonic raises, these are always the last N years.
 */
export function computeAFC(salaryHistory: number[], afcYears: number): number {
  if (salaryHistory.length === 0) return 0;
  const n = Math.min(afcYears, salaryHistory.length);
  const sorted = [...salaryHistory].sort((a, b) => b - a);
  const top = sorted.slice(0, n);
  return top.reduce((sum, s) => sum + s, 0) / top.length;
}
