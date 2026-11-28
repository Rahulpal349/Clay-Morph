"use client";

import { useMemo, useState } from "react";
import { Percent } from "lucide-react";
import { PercentageMode, calculatePercentage } from "@/lib/calculators/math";
import { validateNumberInput } from "@/lib/validation";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { ClayCard } from "@/components/ui/ClayCard";
import { InputField } from "@/components/ui/InputField";
import { ResultCard } from "@/components/ui/ResultCard";

const MODES: Array<{ id: PercentageMode; label: string; aLabel: string; bLabel: string }> = [
  {
    id: "percent-of",
    label: "X% of Y",
    aLabel: "Percentage (%)",
    bLabel: "Of Value",
  },
  {
    id: "is-what-percent",
    label: "X is what % of Y?",
    aLabel: "Part Value (X)",
    bLabel: "Whole Value (Y)",
  },
  {
    id: "percent-change-by",
    label: "Adjust by ±%",
    aLabel: "Base Value",
    bLabel: "Change (%)",
  },
];

export default function PercentageCalculator() {
  const [mode, setMode] = useState<PercentageMode>("percent-of");
  const [rawA, setRawA] = useState("20");
  const [rawB, setRawB] = useState("250");

  const activeMeta = MODES.find((m) => m.id === mode) ?? MODES[0];
  const checkA = validateNumberInput(rawA, { label: activeMeta.aLabel });
  const checkB = validateNumberInput(rawB, { label: activeMeta.bLabel });

  const calculation = useMemo(() => {
    if (!checkA.valid || checkA.value === undefined) {
      return { ok: false as const, error: checkA.error ?? "Invalid input" };
    }
    if (!checkB.valid || checkB.value === undefined) {
      return { ok: false as const, error: checkB.error ?? "Invalid input" };
    }
    return calculatePercentage(mode, checkA.value, checkB.value);
  }, [mode, checkA, checkB]);

  const handleReset = () => {
    setMode("percent-of");
    setRawA("20");
    setRawB("250");
  };

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Percentage Mode
        </h2>

        <div className="mt-3 flex flex-wrap gap-2">
          {MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMode(m.id)}
              className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-extrabold transition-all ${
                mode === m.id
                  ? "bg-[#7C5CFC] text-white shadow-[0_6px_14px_-4px_rgba(124,92,252,0.5)]"
                  : "bg-[#F4F1FF] text-[#5B5579] hover:bg-[#EAE4FF] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="mt-5 space-y-4">
          <InputField
            label={activeMeta.aLabel}
            type="text"
            inputMode="decimal"
            value={rawA}
            onChange={(e) => setRawA(e.target.value)}
            leftIcon={<Percent className="h-4 w-4" aria-hidden="true" />}
            error={!checkA.valid ? checkA.error : undefined}
          />
          <InputField
            label={activeMeta.bLabel}
            type="text"
            inputMode="decimal"
            value={rawB}
            onChange={(e) => setRawB(e.target.value)}
            error={!checkB.valid ? checkB.error : undefined}
          />
        </div>
      </ClayCard>

      <div className="md:col-span-7">
        <ResultCard
          title="Percentage Result"
          hasError={!calculation.ok}
          emptyMessage={!calculation.ok ? calculation.error : ""}
          copyText={calculation.ok ? calculation.explanation : ""}
          onReset={handleReset}
          primaryDisplay={
            calculation.ok ? (
              <div className="flex items-baseline gap-2">
                <AnimatedNumber value={calculation.value} />
                {mode === "is-what-percent" && (
                  <span className="text-2xl font-extrabold text-[#6246EA] dark:text-[#C4B5FD]">
                    %
                  </span>
                )}
              </div>
            ) : (
              "—"
            )
          }
          subtitle={calculation.ok && <span>{calculation.explanation}</span>}
        />
      </div>
    </div>
  );
}
