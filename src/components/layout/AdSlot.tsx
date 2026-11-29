import { SITE_CONFIG } from "@/config/site.config";

export type AdSlotPosition = "header" | "sidebar" | "below-result";

interface AdSlotProps {
  position: AdSlotPosition;
  className?: string;
}

const SLOT_SPECS: Record<
  AdSlotPosition,
  { minHeight: string; label: string; dimensions: string }
> = {
  header: {
    minHeight: "min-h-[68px] md:min-h-[84px]",
    label: "Sponsor Space",
    dimensions: "728 × 90",
  },
  sidebar: {
    minHeight: "min-h-[250px]",
    label: "Sponsor Space",
    dimensions: "300 × 250",
  },
  "below-result": {
    minHeight: "min-h-[96px]",
    label: "Sponsor Space",
    dimensions: "Responsive",
  },
};

/**
 * Configurable reserved ad layout slot.
 * Preserves clean layout rhythm and CLS-safe dimensions without visual clutter.
 * Controlled globally via `SITE_CONFIG.showAdSlots` / `NEXT_PUBLIC_SHOW_AD_SLOTS`.
 */
export function AdSlot({ position, className = "" }: AdSlotProps) {
  if (!SITE_CONFIG.showAdSlots) {
    return null;
  }

  const spec = SLOT_SPECS[position];

  return (
    <aside
      aria-label={`Reserved ${position} sponsor container`}
      data-ad-slot={position}
      className={`rounded-2xl border border-dashed border-[#7C5CFC]/15 bg-white/55 px-4 py-3 text-center transition-colors dark:border-[#A78BFA]/15 dark:bg-[#211E3A]/45 ${spec.minHeight} flex flex-col items-center justify-center ${className}`}
    >
      <span className="text-[11px] font-bold tracking-widest text-[#615B80] uppercase dark:text-[#B4AED6]">
        {spec.label}
      </span>
      <span className="mt-0.5 text-[11px] font-medium text-[#655F85] dark:text-[#A39DC7]">
        Reserved slot ({spec.dimensions})
      </span>
    </aside>
  );
}
