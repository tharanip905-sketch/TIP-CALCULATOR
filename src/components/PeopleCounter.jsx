import { AlertCircle, Minus, Plus, Users } from 'lucide-react';

export function PeopleCounter({
  peopleInput,
  peopleCount,
  error,
  onChange,
  onDecrement,
  onIncrement,
}) {
  const inputId = 'people-count-input';
  const errorId = 'people-count-error';
  const isAtMinimum = peopleCount <= 1 && !error;
  const isAtMaximum = peopleCount >= 100 && !error;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label
          htmlFor={inputId}
          className="flex items-center gap-2 text-sm font-medium text-zinc-200"
        >
          <Users className="h-4 w-4 text-[#A855F7]" aria-hidden="true" />
          <span>Number of People</span>
        </label>
        <span className="text-xs text-zinc-400">
          {peopleCount === 1 ? 'Solo bill' : `Split ${peopleCount} ways`}
        </span>
      </div>

      <div
        className={[
          'flex items-center justify-between rounded-2xl border bg-[#0F0F15] p-1.5 transition-all duration-200',
          error
            ? 'border-rose-500/75 ring-2 ring-rose-500/20'
            : 'border-white/10 focus-within:border-[#A855F7] focus-within:ring-2 focus-within:ring-[#A855F7]/25',
        ].join(' ')}
      >
        <button
          type="button"
          onClick={onDecrement}
          disabled={isAtMinimum}
          aria-label="Decrease number of people"
          className={[
            'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/5 transition-all duration-200',
            'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]',
            isAtMinimum
              ? 'cursor-not-allowed bg-white/[0.02] text-zinc-600'
              : 'cursor-pointer bg-[#191924] text-zinc-200 hover:border-[#A855F7]/40 hover:bg-[#A855F7]/15 hover:text-white active:scale-95',
          ].join(' ')}
        >
          <Minus className="h-4 w-4" aria-hidden="true" />
        </button>

        <input
          id={inputId}
          type="text"
          inputMode="numeric"
          autoComplete="off"
          value={peopleInput}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          aria-label="Number of people splitting the bill"
          className="w-full bg-transparent px-3 text-center text-lg font-semibold text-white tabular-nums focus:outline-none"
        />

        <button
          type="button"
          onClick={onIncrement}
          disabled={isAtMaximum}
          aria-label="Increase number of people"
          className={[
            'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/5 transition-all duration-200',
            'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]',
            isAtMaximum
              ? 'cursor-not-allowed bg-white/[0.02] text-zinc-600'
              : 'cursor-pointer bg-[#191924] text-zinc-200 hover:border-[#A855F7]/40 hover:bg-[#A855F7]/15 hover:text-white active:scale-95',
          ].join(' ')}
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {error && (
        <p
          id={errorId}
          role="alert"
          className="flex items-center gap-1.5 text-xs font-medium text-rose-400"
        >
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}
