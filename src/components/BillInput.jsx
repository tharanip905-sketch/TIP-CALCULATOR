import { AlertCircle, IndianRupee, X } from 'lucide-react';

export function BillInput({ value, onChange, onClear, error }) {
  const inputId = 'bill-amount-input';
  const errorId = 'bill-amount-error';

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label
          htmlFor={inputId}
          className="flex items-center gap-2 text-sm font-medium text-zinc-200"
        >
          <span>Bill Amount</span>
        </label>
        <span className="rounded-md bg-white/5 px-2 py-0.5 text-xs font-medium text-zinc-400">
          INR (₹)
        </span>
      </div>

      <div className="relative">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-[#A855F7]"
          aria-hidden="true"
        >
          <IndianRupee className="h-5 w-5" />
        </div>

        <input
          id={inputId}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          placeholder="0.00"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          aria-label="Total bill amount in Indian Rupees"
          className={[
            'w-full rounded-2xl border bg-[#0F0F15] py-3.5 pr-11 pl-11 text-lg font-semibold text-white tabular-nums placeholder:text-zinc-600',
            'transition-all duration-200 focus:outline-none',
            error
              ? 'border-rose-500/75 ring-2 ring-rose-500/20 focus:border-rose-400'
              : 'border-white/10 hover:border-white/20 focus:border-[#A855F7] focus:ring-2 focus:ring-[#A855F7]/25',
          ].join(' ')}
        />

        {value !== '' && (
          <button
            type="button"
            onClick={onClear}
            aria-label="Clear bill amount"
            className="absolute inset-y-0 right-2 my-auto flex h-8 w-8 items-center justify-center rounded-lg text-zinc-400 transition-colors hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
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
