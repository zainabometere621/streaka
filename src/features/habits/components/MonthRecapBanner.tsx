import { Flame, X } from 'lucide-react';

export function MonthRecapBanner() {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-[#FFE4D8] px-5 py-4 border border-[#FFD9C7]">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white">
        <Flame className="h-7 w-7 text-[#E8491D]" />
      </div>

      <div className="flex-1">
        <p className="font-semibold text-xl text-[#211D1A]">Jun 2026 is in the books</p>
        <p className="text-lg text-[#211D1A]">
          You completed <span className="font-semibold">130</span> of{' '}
          <span className="font-semibold">240</span> possible points across all habits —
          already counted toward this year&apos;s total below.
        </p>
      </div>

      <button className="text-[#8A8177] hover:text-[#211D1A]">
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}