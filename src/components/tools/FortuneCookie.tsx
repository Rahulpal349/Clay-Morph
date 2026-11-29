"use client";

import { useEffect, useRef, useState } from "react";
import { Sparkles } from "lucide-react";
import { FORTUNE_COOKIES } from "@/lib/fun/personality";
import { useShuffleDeck } from "@/lib/fun/shuffle-bag";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";
import { ResultCard } from "@/components/ui/ResultCard";

export default function FortuneCookie() {
  const [cracked, setCracked] = useState(false);
  const [cracking, setCracking] = useState(false);
  const { index: fortuneIdx, drawNext } = useShuffleDeck(
    FORTUNE_COOKIES.length,
    "fortune-cookie"
  );
  const [cycle, setCycle] = useState(0);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const crackCookie = () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setCracking(true);
    setCracked(false);
    setCycle((c) => c + 1);

    timerRef.current = window.setTimeout(() => {
      setCracking(false);
      setCracked(true);
      drawNext();
      timerRef.current = null;
    }, 520);
  };

  const fortune = FORTUNE_COOKIES[fortuneIdx];

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 flex flex-col items-center justify-center space-y-5 text-center">
        <button
          type="button"
          onClick={crackCookie}
          aria-label="Crack open fortune cookie"
          className={`cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7C5CFC] ${
            cracking ? "animate-clay-shake" : "transition-transform hover:scale-105"
          }`}
        >
          <span className="text-7xl leading-none" aria-hidden="true">
            🥠
          </span>
        </button>
        <p className="text-sm font-semibold text-[#5E597B] dark:text-[#B4AED6]">
          {cracking
            ? "Cracking cookie…"
            : cracked
              ? "Tap again for a fresh fortune cookie!"
              : "Tap the golden cookie to reveal today's fortune."}
        </p>
        <ClayButton onClick={crackCookie} className="w-full" withArrow>
          <span className="inline-flex items-center gap-2">
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>{cracked ? "Crack Another Cookie" : "Crack Fortune Cookie"}</span>
          </span>
        </ClayButton>
      </ClayCard>

      <div className="md:col-span-7">
        <ResultCard
          title="Inside the Cookie"
          hasError={!cracked && !cracking}
          emptyMessage="Click Crack Fortune Cookie to reveal your message."
          copyText={cracked ? `"${fortune}"` : ""}
          onReset={() => {
            setCracked(false);
            setCracking(false);
          }}
          primaryDisplay={
            cracking ? (
              <span className="text-2xl text-[#593CE0] dark:text-[#C4B5FD]">
                Opening paper slip…
              </span>
            ) : (
              <div
                key={cycle}
                className="animate-tile-pop rounded-2xl border border-[#7C5CFC]/20 bg-white p-5 font-serif text-xl leading-relaxed font-bold text-[#1E1B3A] shadow-sm dark:border-[#A78BFA]/20 dark:bg-[#1B1735] dark:text-white"
              >
                &ldquo;{fortune}&rdquo;
              </div>
            )
          }
          subtitle={
            cracked
              ? `Lucky Numbers: ${(fortuneIdx * 7 + 3) % 40 + 1} • ${(fortuneIdx * 11 + 9) % 40 + 11} • ${(fortuneIdx * 13 + 5) % 40 + 21}`
              : undefined
          }
        />
      </div>
    </div>
  );
}
