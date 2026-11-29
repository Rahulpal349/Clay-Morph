"use client";

import { useState } from "react";
import { Clover } from "lucide-react";
import { generateLuckyNumbers } from "@/lib/fun/personality";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";
import { InputField } from "@/components/ui/InputField";
import { ResultCard } from "@/components/ui/ResultCard";

export default function LuckyNumberGenerator() {
  const [nameSeed, setNameSeed] = useState("");
  const [count, setCount] = useState(5);
  const [maxNum, setMaxNum] = useState(49);
  const [rollKey, setRollKey] = useState(0);
  const [numbers, setNumbers] = useState<number[]>(() =>
    generateLuckyNumbers("clay", 5, 49)
  );

  const handleDraw = () => {
    const seed = nameSeed.trim() ? `${nameSeed}-${Date.now()}` : `${Date.now()}-${Math.random()}`;
    setRollKey((k) => k + 1);
    setNumbers(generateLuckyNumbers(seed, count, maxNum));
  };

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-4">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Lucky Draw Settings
        </h2>
        <InputField
          label="Your Name or Intention (optional)"
          value={nameSeed}
          onChange={(e) => setNameSeed(e.target.value)}
          placeholder="e.g. Friday ticket, Rahul..."
        />
        <div>
          <label htmlFor="lucky-count" className="text-xs font-extrabold text-[#615B80] uppercase dark:text-[#B4AED6]">
            Pick {count} numbers
          </label>
          <input
            id="lucky-count"
            type="range"
            min={1}
            max={10}
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
            className="mt-2 w-full cursor-pointer accent-[#7C5CFC]"
          />
        </div>
        <div>
          <p className="mb-2 text-xs font-extrabold text-[#615B80] uppercase dark:text-[#B4AED6]">
            Maximum Pool
          </p>
          <div className="flex flex-wrap gap-2">
            {[25, 49, 69, 99].map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMaxNum(m)}
                className={`min-h-10 cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-extrabold ${
                  maxNum === m
                    ? "bg-[#6D4AF6] text-white"
                    : "bg-[#F4F1FF] text-[#4F4A6D] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
                }`}
              >
                1 – {m}
              </button>
            ))}
          </div>
        </div>
        <ClayButton onClick={handleDraw} className="w-full" withArrow>
          <span className="inline-flex items-center gap-2">
            <Clover className="h-4 w-4" aria-hidden="true" />
            <span>Draw Lucky Numbers</span>
          </span>
        </ClayButton>
      </ClayCard>

      <div className="md:col-span-7">
        <ResultCard
          title="Your Lucky Picks"
          copyText={numbers.join(", ")}
          onReset={() => {
            setNameSeed("");
            setCount(5);
            setMaxNum(49);
            handleDraw();
          }}
          primaryDisplay={
            <div key={rollKey} className="flex flex-wrap gap-3 py-1">
              {numbers.map((num, i) => (
                <span
                  key={`${rollKey}-${num}`}
                  style={{ animationDelay: `${i * 55}ms` }}
                  className="animate-tile-pop flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#8B6DFF] to-[#6341EC] text-xl font-black text-white shadow-[0_10px_20px_-6px_rgba(124,92,252,0.55),inset_0_2px_4px_rgba(255,255,255,0.4)] tabular-nums"
                >
                  {num}
                </span>
              ))}
            </div>
          }
          subtitle={`Unique numbers sorted ascending from 1 to ${maxNum}.`}
        />
      </div>
    </div>
  );
}
