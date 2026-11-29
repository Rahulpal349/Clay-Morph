"use client";

import { useState } from "react";
import { HeartPulse, RotateCcw } from "lucide-react";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";

export default function HeartbeatCounter() {
  const [taps, setTaps] = useState<number[]>([]);
  const [beatKey, setBeatKey] = useState(0);

  const tapBeat = () => {
    const now = performance.now();
    setBeatKey((k) => k + 1);
    setTaps((prev) => {
      const recent = prev.filter((t) => now - t < 10000);
      return [...recent, now].slice(-12);
    });
  };

  let bpm = 0;
  if (taps.length >= 2) {
    const diffs: number[] = [];
    for (let i = 1; i < taps.length; i++) {
      diffs.push(taps[i] - taps[i - 1]);
    }
    const avgMs = diffs.reduce((a, b) => a + b, 0) / diffs.length;
    if (avgMs > 0) bpm = Math.round(60000 / avgMs);
  }

  return (
    <ClayCard className="mx-auto max-w-xl space-y-5 text-center">
      <div className="flex flex-col items-center py-2">
        <button
          type="button"
          onPointerDown={tapBeat}
          aria-label="Tap to pulse rhythm for BPM"
          className="flex h-36 w-36 cursor-pointer flex-col items-center justify-center rounded-full bg-gradient-to-br from-[#FB7185] to-[#E11D48] text-white shadow-[0_18px_36px_-10px_rgba(225,29,72,0.55)] transition-transform active:scale-92"
        >
          <HeartPulse
            key={beatKey}
            className="animate-heart-pop h-12 w-12"
            aria-hidden="true"
          />
          <span className="mt-1 text-xs font-black uppercase">Tap Beat</span>
        </button>

        <p className="mt-5 text-5xl font-black text-[#1E1B3A] tabular-nums dark:text-white">
          {bpm > 0 ? `${bpm} BPM` : "Tap Twice"}
        </p>
        <p className="mt-1 text-sm font-semibold text-[#5E597B] dark:text-[#B4AED6]">
          Tap along with your pulse or music tempo ({taps.length} beats sampled).
        </p>
      </div>

      <ClayButton variant="secondary" size="sm" onClick={() => setTaps([])}>
        <span className="inline-flex items-center gap-1.5">
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reset Counter</span>
        </span>
      </ClayButton>
    </ClayCard>
  );
}
