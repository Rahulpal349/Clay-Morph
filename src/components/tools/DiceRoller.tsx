"use client";

import { useState } from "react";
import { Dices } from "lucide-react";
import { rollDice } from "@/lib/calculators/generators";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";
import { ResultCard } from "@/components/ui/ResultCard";

const DICE_TYPES = [4, 6, 8, 10, 12, 20, 100];

export default function DiceRoller() {
  const [count, setCount] = useState(2);
  const [sides, setSides] = useState(6);
  const [result, setResult] = useState<ReturnType<typeof rollDice> | null>(null);

  const handleRoll = (nextCount = count, nextSides = sides) => {
    setResult(rollDice(nextCount, nextSides));
  };

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-5">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Dice Setup
        </h2>

        <div>
          <p className="mb-2 text-xs font-extrabold text-[#746E94] uppercase dark:text-[#A9A2CC]">
            Die Type (d{sides})
          </p>
          <div className="flex flex-wrap gap-2">
            {DICE_TYPES.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => {
                  setSides(s);
                  handleRoll(count, s);
                }}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-extrabold transition-all ${
                  sides === s
                    ? "bg-[#7C5CFC] text-white"
                    : "bg-[#F4F1FF] text-[#5B5579] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
                }`}
              >
                d{s}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="dice-count" className="text-xs font-extrabold text-[#746E94] uppercase dark:text-[#A9A2CC]">
            Number of Dice: {count}
          </label>
          <input
            id="dice-count"
            type="range"
            min={1}
            max={12}
            value={count}
            onChange={(e) => {
              const next = Number(e.target.value);
              setCount(next);
              handleRoll(next, sides);
            }}
            className="mt-2 w-full cursor-pointer accent-[#7C5CFC]"
          />
        </div>

        <ClayButton onClick={() => handleRoll()} className="w-full" withArrow>
          <span className="inline-flex items-center gap-2">
            <Dices className="h-4 w-4" aria-hidden="true" />
            <span>Roll {count}d{sides}</span>
          </span>
        </ClayButton>
      </ClayCard>

      <div className="md:col-span-7">
        <ResultCard
          title="Dice Roll Total"
          hasError={!result || !result.ok}
          emptyMessage={
            !result
              ? "Choose your dice setup and click Roll."
              : (!result.ok ? result.error : "")
          }
          copyText={
            result && result.ok
              ? `Rolled ${count}d${sides}: [${result.rolls.join(", ")}] = ${result.total}`
              : ""
          }
          onReset={() => {
            setCount(2);
            setSides(6);
            setResult(null);
          }}
          badge={
            result && result.ok && (
              <span className="rounded-full bg-[#F4E8FF] px-3 py-1 text-xs font-extrabold text-[#7E22CE] dark:bg-[#3A2252] dark:text-[#D8B4FE]">
                {count}d{sides}
              </span>
            )
          }
          primaryDisplay={
            result && result.ok ? <span className="tabular-nums">{result.total}</span> : "—"
          }
          subtitle={
            result && result.ok && (
              <span>
                Average roll:{" "}
                <strong>{(result.total / result.rolls.length).toFixed(2)}</strong>
              </span>
            )
          }
        >
          {result && result.ok && (
            <div className="flex flex-wrap gap-2.5">
              {result.rolls.map((val, idx) => (
                <div
                  key={idx}
                  className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F4EAFF] to-[#E5D4FF] text-xl font-black text-[#5B3DF0] shadow-[0_6px_14px_-6px_rgba(124,92,252,0.4),inset_0_2px_4px_rgba(255,255,255,0.9)] dark:from-[#37204D] dark:to-[#29173B] dark:text-[#D8B4FE]"
                >
                  {val}
                </div>
              ))}
            </div>
          )}
        </ResultCard>
      </div>
    </div>
  );
}
