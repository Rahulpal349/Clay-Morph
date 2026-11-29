"use client";

import { useState } from "react";
import { RefreshCw } from "lucide-react";
import { generateColorPalette } from "@/lib/fun/pickers-creative";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";
import { CopyButton } from "@/components/ui/CopyButton";

export default function ColorPaletteGenerator() {
  const [swatches, setSwatches] = useState<string[]>(() =>
    generateColorPalette(255)
  );
  const [rollKey, setRollKey] = useState(0);

  const reroll = () => {
    setRollKey((k) => k + 1);
    setSwatches(generateColorPalette());
  };

  return (
    <ClayCard className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
            Harmonized 5-Color Palette
          </h2>
          <p className="text-xs font-semibold text-[#5E597B] dark:text-[#B4AED6]">
            Balanced complementary &amp; analogous HEX colors ready for UI designs.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <CopyButton text={swatches.join(", ")} label="Copy All HEX" />
          <ClayButton size="sm" onClick={reroll}>
            <span className="inline-flex items-center gap-1.5">
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Generate Palette</span>
            </span>
          </ClayButton>
        </div>
      </div>

      <div key={rollKey} className="grid gap-3 sm:grid-cols-5">
        {swatches.map((hex, i) => (
          <div
            key={`${hex}-${i}`}
            style={{ animationDelay: `${i * 45}ms` }}
            className="animate-tile-pop clay-card flex flex-col justify-between overflow-hidden rounded-2xl p-2"
          >
            <div
              className="h-28 w-full rounded-xl shadow-inner sm:h-36"
              style={{ backgroundColor: hex }}
            />
            <div className="mt-2.5 flex items-center justify-between gap-1 px-1">
              <span className="font-mono text-xs font-black text-[#1E1B3A] dark:text-white">
                {hex}
              </span>
              <CopyButton text={hex} label="Copy" />
            </div>
          </div>
        ))}
      </div>
    </ClayCard>
  );
}
