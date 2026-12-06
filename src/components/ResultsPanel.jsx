import { Check, Copy, RotateCcw, Sparkles } from 'lucide-react';
import { formatINR } from '../utils/calculator';
import { ResultRow } from './ResultRow';

export function ResultsPanel({
  results,
  tipPercentage,
  peopleCount,
  hasErrors,
  hasBill,
  isDirty,
  copied,
  onCopy,
  onReset,
}) {
  const canCopy = hasBill && !hasErrors;

  return (
    <section
      aria-label="Calculation results"
      aria-live="polite"
      className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#A855F7]/20 bg-gradient-to-br from-[#1C1829] via-[#13131C] to-[#0F0F15] p-5 shadow-inner sm:p-6"
    >
      {/* Subtle ambient glow inside the results card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-48 w-48 rounded-full bg-[#A855F7]/15 blur-3xl"
      />

      <div className="relative space-y-5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-[#A855F7]" aria-hidden="true" />
            <h2 className="text-sm font-semibold tracking-wide text-zinc-200 uppercase">
              Split Summary
            </h2>
          </div>

          <span
            className={[
              'rounded-full px-2.5 py-1 text-xs font-medium tabular-nums',
              hasErrors
                ? 'border border-rose-500/30 bg-rose-500/10 text-rose-300'
                : 'border border-white/10 bg-white/5 text-zinc-300',
            ].join(' ')}
          >
            {hasErrors
              ? 'Check inputs'
              : `${tipPercentage}% tip · ${peopleCount} ${peopleCount === 1 ? 'person' : 'people'}`}
          </span>
        </div>

        {/* Hero metric: Total Per Person */}
        <div className="rounded-2xl border border-[#A855F7]/25 bg-[#0B0B0F]/70 p-4 sm:p-5">
          <p className="text-xs font-medium tracking-wide text-zinc-400 uppercase">
            Total Per Person
          </p>
          <p
            data-testid="total-per-person"
            className="mt-1.5 text-3xl font-bold tracking-tight text-white tabular-nums sm:text-4xl"
          >
            {formatINR(results.totalPerPerson)}
          </p>
          <p className="mt-1 text-xs text-zinc-400">
            Includes bill &amp; {tipPercentage}% tip split evenly
          </p>
        </div>

        {/* Detailed Breakdown */}
        <div className="space-y-2.5">
          <ResultRow
            label="Tip Per Person"
            subtitle="Each person's tip share"
            amount={results.tipPerPerson}
            highlight
          />
          <ResultRow
            label="Total Tip Amount"
            subtitle={`${tipPercentage}% of base bill`}
            amount={results.totalTip}
          />
          <ResultRow
            label="Total Bill (incl. Tip)"
            subtitle="Combined payable total"
            amount={results.totalBill}
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="relative mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={onCopy}
          disabled={!canCopy}
          aria-label={copied ? 'Results copied to clipboard' : 'Copy calculation results'}
          className={[
            'flex min-h-[46px] items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200',
            'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]',
            !canCopy
              ? 'cursor-not-allowed border border-white/5 bg-white/[0.03] text-zinc-600'
              : copied
                ? 'cursor-pointer border border-emerald-500/40 bg-emerald-500/20 text-emerald-300 shadow-[0_0_20px_rgba(16,185,129,0.2)]'
                : 'cursor-pointer bg-[#A855F7] text-white shadow-[0_0_24px_rgba(168,85,247,0.35)] hover:bg-[#9333EA] active:scale-[0.98]',
          ].join(' ')}
        >
          {copied ? (
            <>
              <Check className="h-4 w-4" aria-hidden="true" />
              <span>Copied!</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" aria-hidden="true" />
              <span>Copy Results</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={onReset}
          disabled={!isDirty}
          aria-label="Reset all inputs to default values"
          className={[
            'flex min-h-[46px] items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-all duration-200',
            'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]',
            !isDirty
              ? 'cursor-not-allowed border-white/5 bg-white/[0.02] text-zinc-600'
              : 'cursor-pointer border-white/10 bg-[#17171F] text-zinc-200 hover:border-white/20 hover:bg-white/10 hover:text-white active:scale-[0.98]',
          ].join(' ')}
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>Reset</span>
        </button>
      </div>
    </section>
  );
}
