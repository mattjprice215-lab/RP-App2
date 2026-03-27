'use client';

import { useCalculatorForm } from '@/hooks/useCalculatorForm';
import { CalculatorForm } from '@/components/calculator/CalculatorForm';
import { ResultsPanel } from '@/components/results/ResultsPanel';

export default function Home() {
  const { inputs, errors, results, hasCalculated, updateField, calculate, reset } =
    useCalculatorForm();

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-8 px-4 shadow-md">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                  d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-bold leading-tight">FRS Retirement Calculator</h1>
              <p className="text-blue-200 text-sm">Florida Retirement System · Educator Planning Tool</p>
            </div>
          </div>
          <p className="text-blue-100 text-sm mt-3 max-w-2xl">
            Project your FRS Pension or Investment Plan benefit, then calculate how much to
            contribute to a 403(b) or Roth 403(b) to reach your income replacement goal.
          </p>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
        <CalculatorForm
          inputs={inputs}
          errors={errors}
          onFieldChange={updateField}
          onCalculate={calculate}
          onReset={reset}
        />

        {hasCalculated && results && <ResultsPanel results={results} />}
      </div>

      <footer className="border-t border-gray-200 py-6 mt-8">
        <p className="text-center text-xs text-gray-400">
          FRS Retirement Calculator · For Florida educators · Not affiliated with the Florida Division of Retirement
        </p>
      </footer>
    </main>
  );
}
