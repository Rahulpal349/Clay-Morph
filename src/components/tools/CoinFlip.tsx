"use client";

import { useEffect, useRef, useState } from "react";
import { Coins, Sparkles } from "lucide-react";
import { flipCoins } from "@/lib/calculators/generators";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";
import { ResultCard } from "@/components/ui/ResultCard";

const FLIP_DURATION_MS = 680;

export default function CoinFlip() {
  const [count, setCount] = useState(1);
  const [flipOutcome, setFlipOutcome] = useState<ReturnType<typeof flipCoins> | null>(null);
  const [isFlipping, setIsFlipping] = useState(false);
  const [flipCycle, setFlipCycle] = useState(0);
  const [targetLeadFace, setTargetLeadFace] = useState<"Heads" | "Tails">("Heads");
  const [history, setHistory] = useState<{ heads: number; tails: number }>({
    heads: 0,
    tails: 0,
  });

  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleFlip = (n = count) => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    const next = flipCoins(n);
    const leadFace =
      next.results.length === 1
        ? next.results[0]
        : next.heads >= next.tails
          ? "Heads"
          : "Tails";

    setTargetLeadFace(leadFace);
    setFlipCycle((c) => c + 1);
    setIsFlipping(true);

    timerRef.current = window.setTimeout(() => {
      setFlipOutcome(next);
      setHistory((prev) => ({
        heads: prev.heads + next.heads,
        tails: prev.tails + next.tails,
      }));
      setIsFlipping(false);
      timerRef.current = null;
    }, FLIP_DURATION_MS);
  };

  const handleReset = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setCount(1);
    setIsFlipping(false);
    setFlipOutcome(null);
    setTargetLeadFace("Heads");
    setHistory({ heads: 0, tails: 0 });
  };

  const restingFace = flipOutcome
    ? flipOutcome.results.length === 1
      ? flipOutcome.results[0]
      : flipOutcome.heads >= flipOutcome.tails
        ? "Heads"
        : "Tails"
    : "Heads";

  const showResultStage = Boolean(flipOutcome || isFlipping);

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="space-y-5 md:col-span-5">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Coin Toss
        </h2>

        <div>
          <p className="mb-2 text-xs font-extrabold tracking-wide text-[#615B80] uppercase dark:text-[#B4AED6]">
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
                className={`min-h-10 cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-extrabold transition-all active:scale-95 ${
                  count === n
                    ? "bg-[#6D4AF6] text-white shadow-[0_6px_14px_-4px_rgba(124,92,252,0.5)]"
                    : "bg-[#F4F1FF] text-[#4F4A6D] hover:bg-[#EAE4FF] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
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
            <span>
              {isFlipping
                ? "Flipping…"
                : `Flip ${count === 1 ? "Coin" : `${count} Coins`}`}
            </span>
          </span>
        </ClayButton>

        <div className="rounded-2xl bg-[#F8F6FF] p-4 dark:bg-[#1B1735]">
          <p className="text-xs font-extrabold tracking-wide text-[#615B80] uppercase dark:text-[#B4AED6]">
            Session Tally
          </p>
          <div className="mt-2 flex justify-between text-sm font-black text-[#1E1B3A] tabular-nums dark:text-white">
            <span>Heads: {history.heads}</span>
            <span>Tails: {history.tails}</span>
          </div>
        </div>
      </ClayCard>

      <div className="md:col-span-7">
        <ResultCard
          title="Flip Outcome"
          hasError={!showResultStage}
          emptyMessage="Click Flip Coin to toss the clay coin."
          copyText={!isFlipping && flipOutcome ? flipOutcome.results.join(", ") : ""}
          onReset={handleReset}
          badge={
            isFlipping ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#ECE8FF] px-3 py-1 text-xs font-extrabold text-[#5537DF] dark:bg-[#2E2759] dark:text-[#C4B5FD]">
                <Sparkles className="h-3 w-3 animate-spin" aria-hidden="true" />
                Tossing…
              </span>
            ) : (
              flipOutcome && (
                <span className="rounded-full bg-[#FFF5D6] px-3 py-1 text-xs font-extrabold text-[#B45309] dark:bg-[#45381B] dark:text-[#FDE047]">
                  {flipOutcome.heads}H / {flipOutcome.tails}T
                </span>
              )
            )
          }
          primaryDisplay={
            showResultStage ? (
              <div className="flex flex-col items-center gap-4 py-2 text-center">
                {/* 3D Clay Coin Stage */}
                <button
                  type="button"
                  onClick={() => handleFlip()}
                  aria-label="Tap coin to flip again"
                  className="group relative flex cursor-pointer flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7C5CFC]"
                  style={{ perspective: "900px" }}
                >
                  <div className="transition-transform duration-200 group-hover:scale-105">
                    <div
                      key={flipCycle}
                      className={`relative h-28 w-28 sm:h-32 sm:w-32 ${
                        isFlipping
                          ? targetLeadFace === "Heads"
                            ? "animate-coin-heads"
                            : "animate-coin-tails"
                          : ""
                      }`}
                      style={{
                        transformStyle: "preserve-3d",
                        transform:
                          !isFlipping && restingFace === "Tails"
                            ? "rotateY(180deg)"
                            : !isFlipping
                              ? "rotateY(0deg)"
                              : undefined,
                      }}
                    >
                      {/* Front Face: Heads */}
                      <div
                        className="absolute inset-0 flex flex-col items-center justify-center rounded-full border-4 border-[#FDE68A] bg-gradient-to-br from-[#FFF1A8] via-[#FFD24C] to-[#EA960C] text-[#78350F] shadow-[0_14px_28px_-8px_rgba(234,150,12,0.55),inset_0_4px_8px_rgba(255,255,255,0.8),inset_0_-6px_10px_rgba(180,83,9,0.28)]"
                        style={{ backfaceVisibility: "hidden" }}
                      >
                        <span className="text-3xl leading-none font-black tracking-tight sm:text-4xl">
                          H
                        </span>
                        <span className="mt-0.5 text-[10px] font-black tracking-widest uppercase">
                          Heads
                        </span>
                      </div>

                      {/* Back Face: Tails */}
                      <div
                        className="absolute inset-0 flex flex-col items-center justify-center rounded-full border-4 border-[#DDD6FE] bg-gradient-to-br from-[#F3EFFF] via-[#C4B5FD] to-[#7C5CFC] text-[#1E1B3A] shadow-[0_14px_28px_-8px_rgba(124,92,252,0.55),inset_0_4px_8px_rgba(255,255,255,0.85),inset_0_-6px_10px_rgba(79,50,214,0.3)]"
                        style={{
                          backfaceVisibility: "hidden",
                          transform: "rotateY(180deg)",
                        }}
                      >
                        <span className="text-3xl leading-none font-black tracking-tight text-white drop-shadow-xs sm:text-4xl">
                          T
                        </span>
                        <span className="mt-0.5 text-[10px] font-black tracking-widest text-white/95 uppercase">
                          Tails
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Soft Ground Shadow Synced With Toss Arc */}
                  <div
                    key={`shadow-${flipCycle}`}
                    aria-hidden="true"
                    className={`mt-3 h-3 w-20 rounded-full bg-[#4A3AA0]/20 blur-[2px] dark:bg-black/45 ${
                      isFlipping ? "animate-coin-shadow" : ""
                    }`}
                  />
                </button>

                <div className="text-2xl font-black tracking-tight sm:text-3xl">
                  {isFlipping ? (
                    <span className="text-[#593CE0] dark:text-[#C4B5FD]">
                      Flipping coin{count > 1 ? "s" : ""}…
                    </span>
                  ) : flipOutcome && flipOutcome.results.length === 1 ? (
                    <span>
                      {flipOutcome.results[0] === "Heads"
                        ? "Heads!"
                        : "Tails!"}
                    </span>
                  ) : flipOutcome ? (
                    <span>
                      {flipOutcome.heads} Heads, {flipOutcome.tails} Tails
                    </span>
                  ) : null}
                </div>
              </div>
            ) : (
              "—"
            )
          }
          subtitle={
            !isFlipping && flipOutcome
              ? "Tap the coin or button to flip again."
              : isFlipping
                ? "Coin is spinning in mid-air…"
                : undefined
          }
        >
          {!isFlipping && flipOutcome && flipOutcome.results.length > 1 && (
            <div className="flex flex-wrap justify-center gap-2 sm:justify-start">
              {flipOutcome.results.map((side, idx) => (
                <span
                  key={idx}
                  className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-extrabold ${
                    side === "Heads"
                      ? "bg-[#FFF5D6] text-[#B45309] dark:bg-[#45381B] dark:text-[#FDE047]"
                      : "bg-[#ECE8FF] text-[#5537DF] dark:bg-[#2E2759] dark:text-[#C4B5FD]"
                  }`}
                >
                  <span aria-hidden="true">{side === "Heads" ? "🪙" : "✨"}</span>
                  <span>{side}</span>
                </span>
              ))}
            </div>
          )}
        </ResultCard>
      </div>
    </div>
  );
}
