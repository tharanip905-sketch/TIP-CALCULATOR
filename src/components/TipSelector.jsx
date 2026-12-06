import { AlertCircle, Percent } from 'lucide-react';
import { TIP_PRESETS } from '../utils/calculator';

export function TipSelector({
  selectedPreset,
  customTipInput,
  isCustomTip,
  activeTipValue,
  error,
  onSelectPreset,
  onCustomTipChange,
  onCustomFocus,
}) {
  const customInputId = 'custom-tip-input';
  const errorId = 'tip-percentage-error';

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <span id="tip-selector-label" className="text-sm font-medium text-zinc-200">
          Select Tip %
        </span>
        <span className="rounded-md bg-[#A855F7]/15 px-2 py-0.5 text-xs font-semibold text-[#D8B4FE] tabular-nums">
          {error ? 'Invalid %' : `${activeTipValue}%`}
        </span>
      </div>

      <div
        role="group"
        aria-labelledby="tip-selector-label"
        className="grid grid-cols-3 gap-2.5"
      >
        {TIP_PRESETS.map((preset) => {
          const isSelected = !isCustomTip && selectedPreset === preset;
          return (
            <button
              key={preset}
              type="button"
              onClick={() => onSelectPreset(preset)}
              aria-pressed={isSelected}
              aria-label={`${preset} percent tip`}
              className={[
                'min-h-[46px] cursor-pointer rounded-xl border px-3 py-2.5 text-sm font-semibold tabular-nums',
                'transition-all duration-200 active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]',
                isSelected
                  ? 'border-[#A855F7] bg-[#A855F7] text-white shadow-[0_0_20px_rgba(168,85,247,0.35)]'
                  : 'border-white/10 bg-[#0F0F15] text-zinc-300 hover:border-[#A855F7]/50 hover:bg-[#1C1C27] hover:text-white',
              ].join(' ')}
            >
              {preset}%
            </button>
          );
        })}

        <div className="relative">
          <label htmlFor={customInputId} className="sr-only">
            Custom tip percentage
          </label>
          <input
            id={customInputId}
            type="text"
            inputMode="decimal"
            autoComplete="off"
            placeholder="Custom"
            value={customTipInput}
            onFocus={onCustomFocus}
            onChange={(e) => onCustomTipChange(e.target.value)}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : undefined}
            aria-label="Custom tip percentage"
            className={[
              'min-h-[46px] w-full rounded-xl border bg-[#0F0F15] py-2.5 pr-7 pl-3 text-center text-sm font-semibold text-white tabular-nums placeholder:font-medium placeholder:text-zinc-500',
              'transition-all duration-200 focus:outline-none',
              error
                ? 'border-rose-500/75 ring-2 ring-rose-500/20 focus:border-rose-400'
                : isCustomTip
                  ? 'border-[#A855F7] bg-[#A855F7]/10 ring-2 ring-[#A855F7]/25'
                  : 'border-white/10 hover:border-[#A855F7]/40 focus:border-[#A855F7]',
            ].join(' ')}
          />
          <Percent
            className={[
              'pointer-events-none absolute top-1/2 right-2.5 h-3.5 w-3.5 -translate-y-1/2 transition-colors',
              isCustomTip ? 'text-[#A855F7]' : 'text-zinc-500',
            ].join(' ')}
            aria-hidden="true"
          />
        </div>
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
