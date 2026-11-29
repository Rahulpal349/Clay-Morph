"use client";

import { useState } from "react";
import { useShuffleDeck } from "@/lib/fun/shuffle-bag";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";

const DILEMMAS = [
  { a: "Free unlimited Masala Chai & Samosas at every corner ☕", b: "Zero traffic jams in Mumbai/Bengaluru forever 🚦" },
  { a: "Surprise ₹2,000 note inside an old winter jacket pocket 💵", b: "Window seat on every Indian Railway & flight trip 🚆" },
  { a: "Eat only Home Rajma Chawal for a month 🍚", b: "Eat only Street Pani Puri & Chaat for a month 🫓" },
  { a: "Always score VIP seats for every IPL & World Cup match 🏏", b: "Unlock unlimited Goa + Leh Ladakh trips with zero leaves deducted 🏔️" },
  { a: "Free unlimited flights forever ✈️", b: "Free gourmet meals everywhere forever 🍽️" },
  { a: "Speak & understand every language fluently 🗣️", b: "Play every musical instrument expertly 🎸" },
  { a: "Always wake up 100% rested on 5 hours of sleep 😴", b: "Never wait in any line or traffic ever again 🚗" },
  { a: "Live in a cozy mountain cabin with fast Wi-Fi 🏔️", b: "Live in a sleek seaside penthouse overlooking the ocean 🌊" },
];

export default function WouldYouRather() {
  const { index: idx, drawNext } = useShuffleDeck(DILEMMAS.length, "would-you-rather");
  const [choice, setChoice] = useState<"a" | "b" | null>(null);
  const current = DILEMMAS[idx] ?? DILEMMAS[0];

  const splitA = 44 + ((idx * 17) % 18);
  const splitB = 100 - splitA;

  const next = () => {
    drawNext();
    setChoice(null);
  };

  return (
    <ClayCard className="mx-auto max-w-2xl space-y-5 text-center">
      <h2 className="text-xl font-black text-[#1E1B3A] dark:text-white">
        Would You Rather…
      </h2>

      <div key={idx} className="animate-clay-reveal grid gap-4 sm:grid-cols-2">
        {(
          [
            { key: "a" as const, text: current.a, pct: splitA, bg: "bg-[#ECE8FF] dark:bg-[#2E2759]" },
            { key: "b" as const, text: current.b, pct: splitB, bg: "bg-[#FFE8F0] dark:bg-[#462134]" },
          ]
        ).map((opt) => {
          const picked = choice === opt.key;
          return (
            <button
              key={opt.key}
              type="button"
              onClick={() => setChoice(opt.key)}
              className={`clay-card-interactive flex min-h-36 cursor-pointer flex-col items-center justify-center gap-2 rounded-3xl border-2 p-5 text-center transition-all ${
                picked
                  ? "border-[#6D4AF6] ring-4 ring-[#7C5CFC]/20"
                  : "border-transparent"
              } ${opt.bg}`}
            >
              <span className="text-base font-black text-[#1E1B3A] dark:text-white">
                {opt.text}
              </span>
              {choice && (
                <span className="animate-tile-pop text-lg font-black text-[#5537DF] dark:text-[#C4B5FD]">
                  {opt.pct}% agreed
                </span>
              )}
            </button>
          );
        })}
      </div>

      <ClayButton onClick={next} withArrow>
        Next Question
      </ClayButton>
    </ClayCard>
  );
}
