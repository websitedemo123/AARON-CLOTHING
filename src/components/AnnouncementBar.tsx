import { useState } from 'react';
import { X } from 'lucide-react';

export function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="bg-[#111113] text-white h-9 px-4 flex items-center justify-center relative border-b border-neutral-800">
      <p className="text-[11px] font-medium tracking-[0.06em] text-neutral-200 text-center truncate pr-8">
        Complimentary Dhaka delivery over{' '}
        <span className="font-semibold text-white tabular-nums">৳ 5,000</span>
        <span className="mx-2 text-neutral-500" aria-hidden="true">·</span>
        Use code <span className="font-semibold text-[#E69A7B]">WINTER10</span> for 10% off
      </p>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss announcement"
        className="absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 flex items-center justify-center text-neutral-400 hover:text-white transition-colors"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
