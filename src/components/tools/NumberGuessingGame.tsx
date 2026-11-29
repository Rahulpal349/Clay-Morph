"use client";

import { useEffect, useState } from "react";
import { Target } from "lucide-react";
import { useLocalState } from "@/lib/useLocalState";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";
import { InputField } from "@/components/ui/InputField";

function pickSecretAvoiding(max: number, avoid?: number): number {
  let pick = Math.floor(Math.random() * max) + 1;
  if (avoid !== undefined && max > 1 && pick === avoid) {
    pick = (pick % max) + 1;
  }
  return pick;
}

export default function NumberGuessingGame() {
  const [maxRange, setMaxRange] = useState(100);
  const [secret, setSecret] = useState(42);
  const [lowBound, setLowBound] = useState(1);
  const [highBound, setHighBound] = useState(100);
  const [guessInput, setGuessInput] = useState("");
  const [history, setHistory] = useState<Array<{ val: number; hint: string }>>([]);
  const [won, setWon] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);
  const [bestMap, setBestMap] = useLocalState<Record<number, number>>(
    "claytools:guess_best",
    {}
  );

  // Randomize initial secret client-side so SSR builds don't bake the same number
  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      setSecret(pickSecretAvoiding(100));
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const startNewGame = (newMax = maxRange) => {
    setMaxRange(newMax);
    setSecret((prev) => pickSecretAvoiding(newMax, prev));
    setLowBound(1);
    setHighBound(newMax);
    setGuessInput("");
    setHistory([]);
    setWon(false);
  };

  const submitGuess = (e: React.FormEvent) => {
    e.preventDefault();
    const num = Number(guessInput);
    if (!Number.isInteger(num) || num < 1 || num > maxRange) return;

    if (num === secret) {
      const tries = history.length + 1;
      setHistory((prev) => [{ val: num, hint: "🎯 Exact Match!" }, ...prev]);
      setWon(true);
      const prevBest = bestMap[maxRange];
      if (!prevBest || tries < prevBest) {
        setBestMap({ ...bestMap, [maxRange]: tries });
      }
    } else {
      const diff = Math.abs(num - secret);
      const closeness = diff <= 5 ? "🔥 Very Hot" : diff <= 15 ? "☀️ Warm" : "❄️ Cold";
      const dir = num < secret ? "Go Higher ↑" : "Go Lower ↓";
      if (num < secret) setLowBound((b) => Math.max(b, num + 1));
      else setHighBound((b) => Math.min(b, num - 1));
      setHistory((prev) => [{ val: num, hint: `${dir} • ${closeness}` }, ...prev]);
      setShakeKey((k) => k + 1);
    }
    setGuessInput("");
  };

  const bestTries = bestMap[maxRange];

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
            Guess 1 to {maxRange}
          </h2>
          {bestTries && (
            <span className="text-xs font-black text-[#593CE0] dark:text-[#C4B5FD]">
              Best: {bestTries} tries
            </span>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {[50, 100, 500].map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => startNewGame(r)}
              className={`min-h-10 cursor-pointer rounded-full px-3.5 py-1 text-xs font-extrabold ${
                maxRange === r
                  ? "bg-[#6D4AF6] text-white"
                  : "bg-[#F4F1FF] text-[#4F4A6D] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
              }`}
            >
              1–{r}
            </button>
          ))}
        </div>

        <form onSubmit={submitGuess} className="space-y-3">
          <InputField
            label="Your Guess"
            type="text"
            inputMode="numeric"
            value={guessInput}
            disabled={won}
            onChange={(e) => setGuessInput(e.target.value.replace(/\D/g, ""))}
            placeholder={`Narrowed: ${lowBound}–${highBound}`}
            leftIcon={<Target className="h-4 w-4" aria-hidden="true" />}
          />
          <ClayButton type="submit" disabled={won} className="w-full" withArrow>
            Submit Guess
          </ClayButton>
        </form>

        <ClayButton variant="secondary" onClick={() => startNewGame()} className="w-full">
          New Secret Number
        </ClayButton>
      </ClayCard>

      <ClayCard className="md:col-span-7 flex flex-col justify-between space-y-4">
        <div
          key={shakeKey}
          className={`rounded-3xl p-6 text-center ${
            won
              ? "animate-tile-pop bg-[#E4F8EC] dark:bg-[#1D3E2E]"
              : history.length > 0
                ? "animate-clay-shake bg-[#F4F1FF] dark:bg-[#252046]"
                : "bg-[#F8F6FF] dark:bg-[#1B1735]"
          }`}
        >
          <p className="text-xs font-extrabold tracking-wider text-[#615B80] uppercase dark:text-[#B4AED6]">
            Attempts: {history.length} • Radar Window: {lowBound}–{highBound}
          </p>
          <p className="mt-2 text-2xl font-black text-[#1E1B3A] dark:text-white">
            {won
              ? `🎉 Got ${secret} in ${history.length} tries!`
              : history.length > 0
                ? history[0].hint
                : `Thinking of a secret number between 1 and ${maxRange}…`}
          </p>
        </div>

        {history.length > 0 && (
          <div className="max-h-48 space-y-2 overflow-y-auto pr-1">
            {history.map((item, i) => (
              <div
                key={i}
                className="flex items-center justify-between rounded-2xl bg-[#FAF9FF] px-4 py-2.5 text-sm font-bold dark:bg-[#1B1735]"
              >
                <span className="text-[#1E1B3A] tabular-nums dark:text-white">#{item.val}</span>
                <span className="text-xs font-extrabold text-[#5E597B] dark:text-[#C5BFE3]">{item.hint}</span>
              </div>
            ))}
          </div>
        )}
      </ClayCard>
    </div>
  );
}
