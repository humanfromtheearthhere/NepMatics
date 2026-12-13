import { useState } from 'react';
import { Sparkles, X } from 'lucide-react';

export function AnnouncementBanner() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <aside
      aria-label="Site Announcement"
      className="relative z-50 bg-[#0F172A] text-white px-4 py-2.5 text-center text-xs sm:text-sm font-medium shadow-md transition-all"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 sm:gap-3 px-8">
        <Sparkles className="h-4 w-4 text-[#FB923C] shrink-0 animate-pulse" aria-hidden="true" />
        <p className="truncate sm:overflow-visible">
          <strong className="font-semibold text-white">Live Update Active:</strong> New interactive video illustrations and custom splash screen controls are now deployed!
        </p>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss announcement banner"
          className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-white transition-colors"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </aside>
  );
}
