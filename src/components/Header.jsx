import { ReceiptIndianRupee } from 'lucide-react';

export function Header() {
  return (
    <header className="mb-6 text-center sm:mb-8">
      <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#A855F7]/25 bg-[#17171F]/90 px-3.5 py-1.5 text-xs font-medium tracking-wide text-[#D8B4FE] shadow-[0_0_24px_rgba(168,85,247,0.16)]">
        <ReceiptIndianRupee className="h-3.5 w-3.5 text-[#A855F7]" aria-hidden="true" />
        <span>Instant INR (₹) Bill Splitter</span>
      </div>
      <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
        TipSplit <span className="text-[#A855F7]">₹</span>
      </h1>
      <p className="mt-2 text-sm text-zinc-400 sm:text-base">
        Calculate tips and split bills cleanly with real-time precision.
      </p>
    </header>
  );
}
