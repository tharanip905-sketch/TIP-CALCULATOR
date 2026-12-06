import { formatINR } from '../utils/calculator';

export function ResultRow({ label, subtitle, amount, highlight = false }) {
  return (
    <div
      className={[
        'flex items-center justify-between gap-4 rounded-xl px-3.5 py-3 transition-colors duration-200',
        highlight ? 'bg-white/[0.04]' : 'bg-white/[0.02]',
      ].join(' ')}
    >
      <div className="min-w-0">
        <p className="text-sm font-medium text-zinc-200">{label}</p>
        {subtitle && <p className="text-xs text-zinc-500">{subtitle}</p>}
      </div>
      <p
        className={[
          'shrink-0 text-right font-semibold tabular-nums',
          highlight ? 'text-lg text-[#D8B4FE]' : 'text-base text-white',
        ].join(' ')}
      >
        {formatINR(amount)}
      </p>
    </div>
  );
}
