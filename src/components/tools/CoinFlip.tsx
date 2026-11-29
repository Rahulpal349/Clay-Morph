"use client";

import { useState } from "react";
import { Coins } from "lucide-react";
import { flipCoins } from "@/lib/calculators/generators";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";
import { ResultCard } from "@/components/ui/ResultCard";

export default function CoinFlip() {
  const [count, setCount] = useState(1);
  const [flipOutcome, setFlipOutcome] = useState<ReturnType<typeof flipCoins> | null>(null);
  const [history, setHistory] = useState<{ heads: number; tails: number }>({
    heads: 0,
    tails: 0,
  });

  const handleFlip = (n = count) => {
    const next = flipCoins(n);
    setFlipOutcome(next);
    setHistory((prev) => ({
      heads: prev.heads + next.heads,
      tails: prev.tails + next.tails,
    }));
  };

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-5">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Coin Toss
        </h2>

        <div>
          <p className="mb-2 text-xs font-extrabold text-[#746E94] uppercase dark:text-[#A9A2CC]">
            Coins per Toss
          </p>
          <div className="flex flex-wrap gap-2">
            {[1, 2, 3, 5, 10].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => {
                  setCount(n);
                  handleFlip(n);
                }}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-extrabold ${
                  count === n
                    ? "bg-[#7C5CFC] text-white"
                    : "bg-[#F4F1FF] text-[#5B5579] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
                }`}
              >
                {n} {n === 1 ? "coin" : "coins"}
              </button>
            ))}
          </div>
        </div>

        <ClayButton onClick={() => handleFlip()} className="w-full" withArrow>
          <span className="inline-flex items-center gap-2">
            <Coins className="h-4 w-4" aria-hidden="true" />
            <span>Flip {count === 1 ? "Coin" : `${count} Coins`}</span>
          </span>
        </ClayButton>

        <div className="rounded-2xl bg-[#F8F6FF] p-4 dark:bg-[#1B1735]">
          <p className="text-xs font-extrabold text-[#746E94] uppercase dark:text-[#A9A2CC]">
            Session Tally
          </p>
          <div className="mt-2 flex justify-between text-sm font-black text-[#1E1B3A] dark:text-white">
            <span>Heads: {history.heads}</span>
            <span>Tails: {history.tails}</span>
          </div>
        </div>
      </ClayCard>

      <div className="md:col-span-7">
        <ResultCard
          title="Flip Outcome"
          hasError={!flipOutcome}
          emptyMessage="Click Flip Coin to toss."
          copyText={flipOutcome ? flipOutcome.results.join(", ") : ""}
          onReset={() => {
            setCount(1);
            setFlipOutcome(null);
            setHistory({ heads: 0, tails: 0 });
          }}
          badge={
            flipOutcome && (
              <span className="rounded-full bg-[#FFF5D6] px-3 py-1 text-xs font-extrabold text-[#B45309] dark:bg-[#45381B] dark:text-[#FDE047]">
                {flipOutcome.heads}H / {flipOutcome.tails}T
              </span>
            )
          }
          primaryDisplay={
            flipOutcome ? (
              flipOutcome.results.length === 1 ? (
                <span>
                  {flipOutcome.results[0] === "Heads" ? "🪙 Heads!" : "✨ Tails!"}
                </span>
              ) : (
                <span>
                  {flipOutcome.heads} Heads, {flipOutcome.tails} Tails
                </span>
              )
            ) : (
              "—"
            )
          }
        >
          {flipOutcome && flipOutcome.results.length > 1 && (
            <div className="flex flex-wrap gap-2">
              {flipOutcome.results.map((side, idx) => (
                <span
                  key={idx}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-extrabold ${
                    side === "Heads"
                      ? "bg-[#FFF5D6] text-[#B45309] dark:bg-[#45381B] dark:text-[#FDE047]"
                      : "bg-[#ECE8FF] text-[#6246EA] dark:bg-[#2E2759] dark:text-[#C4B5FD]"
                  }`}
                >
                  {side}
                </span>
              ))}
            </div>
          )}
        </ResultCard>
      </div>
    </div>
  );
}
