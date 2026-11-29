"use client";

import { useState } from "react";
import { Eye, EyeOff, Gift } from "lucide-react";
import { generateSecretSantaPairs } from "@/lib/fun/pickers-creative";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";

export default function SecretSantaGenerator() {
  const [rawNames, setRawNames] = useState("");
  const [result, setResult] = useState<ReturnType<typeof generateSecretSantaPairs> | null>(null);
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  const draw = () => {
    const names = rawNames.split(/\n|,/).map((s) => s.trim()).filter(Boolean);
    setRevealed({});
    setResult(generateSecretSantaPairs(names));
  };

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-4">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Gift Exchange Group
        </h2>
        <textarea
          aria-label="Participant names"
          rows={6}
          value={rawNames}
          onChange={(e) => setRawNames(e.target.value)}
          placeholder="Add at least 3 participant names (one per line)…"
          className="clay-input w-full resize-y p-3.5 text-base font-bold text-[#1E1B3A] sm:text-sm dark:text-white"
        />
        <ClayButton onClick={draw} className="w-full" withArrow>
          <span className="inline-flex items-center gap-2">
            <Gift className="h-4 w-4" aria-hidden="true" />
            <span>Draw Secret Santa</span>
          </span>
        </ClayButton>
      </ClayCard>

      <ClayCard className="md:col-span-7 space-y-4">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Private Pairings (Tap to Peek)
        </h2>

        {!result ? (
          <p className="rounded-2xl bg-[#F8F6FF] p-6 text-center text-sm font-bold text-[#5E597B] dark:bg-[#1B1735] dark:text-[#B4AED6]">
            Enter 3+ names on the left — nobody ever draws themselves!
          </p>
        ) : !result.ok ? (
          <p role="alert" className="rounded-2xl bg-[#FFE8F0] p-4 text-sm font-bold text-[#BE123C] dark:bg-[#462134] dark:text-[#FDA4AF]">
            {result.error}
          </p>
        ) : (
          <div className="space-y-2.5">
            {result.pairs.map((p) => {
              const isShown = Boolean(revealed[p.giver]);
              return (
                <div
                  key={p.giver}
                  className="animate-clay-reveal flex items-center justify-between gap-3 rounded-2xl bg-[#F8F6FF] px-4 py-3 dark:bg-[#1B1735]"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-black text-[#1E1B3A] dark:text-white">
                      🎁 {p.giver}
                    </p>
                    <p className="text-xs font-extrabold text-[#5537DF] dark:text-[#C4B5FD]">
                      {isShown ? `Buys gift for → ${p.receiver}` : "Recipient hidden"}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setRevealed((prev) => ({ ...prev, [p.giver]: !prev[p.giver] }))
                    }
                    className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full bg-[#ECE8FF] px-3.5 py-1.5 text-xs font-extrabold text-[#5537DF] dark:bg-[#2E2759] dark:text-[#C4B5FD]"
                  >
                    {isShown ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                    <span>{isShown ? "Hide" : "Reveal"}</span>
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </ClayCard>
    </div>
  );
}
