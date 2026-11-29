"use client";

import { useMemo, useState } from "react";
import { Radical } from "lucide-react";
import { calculateRoot } from "@/lib/calculators/math";
import { formatNumber } from "@/lib/format";
import { getVisibleError, validateNumberInput } from "@/lib/validation";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { ClayCard } from "@/components/ui/ClayCard";
import { InputField } from "@/components/ui/InputField";
import { ResultCard } from "@/components/ui/ResultCard";

export default function SquareRootCalculator() {
  const [rawVal, setRawVal] = useState("");
  const [degree, setDegree] = useState(2);

  const parsed = validateNumberInput(rawVal, { label: "Number" });
  const calculation = useMemo(() => {
    if (!parsed.valid || parsed.value === undefined) {
      return { ok: false as const, error: parsed.error ?? "Enter a valid number." };
    }
    return calculateRoot(parsed.value, degree);
  }, [parsed, degree]);

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-4">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Root Input
        </h2>
        <InputField
          label="Radicand (Number)"
          type="text"
          inputMode="decimal"
          value={rawVal}
          placeholder="e.g. 144"
          onChange={(e) => setRawVal(e.target.value)}
          leftIcon={<Radical className="h-4 w-4" aria-hidden="true" />}
          error={getVisibleError(rawVal, !parsed.valid ? parsed.error : undefined)}
        />

        <div>
          <p className="mb-2 text-xs font-extrabold tracking-wide text-[#847FA1] uppercase dark:text-[#9D97C4]">
            Root Degree
          </p>
          <div className="flex flex-wrap gap-2">
            {[
              { d: 2, label: "√ Square (2)" },
              { d: 3, label: "∛ Cube (3)" },
              { d: 4, label: "⁴√ 4th Root" },
            ].map((item) => (
              <button
                key={item.d}
                type="button"
                onClick={() => setDegree(item.d)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-extrabold transition-all ${
                  degree === item.d
                    ? "bg-[#7C5CFC] text-white"
                    : "bg-[#F4F1FF] text-[#5B5579] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </ClayCard>

      <div className="md:col-span-7">
        <ResultCard
          title={degree === 2 ? "Square Root" : `${degree}-th Root`}
          hasError={!calculation.ok}
          emptyMessage={
            rawVal.trim() === ""
              ? "Enter a number to compute its root."
              : (!calculation.ok ? calculation.error : "")
          }
          copyText={calculation.ok ? formatNumber(calculation.root) : ""}
          onReset={() => {
            setRawVal("");
            setDegree(2);
          }}
          badge={
            calculation.ok && (
              <span className="rounded-full bg-[#ECE8FF] px-3 py-1 text-xs font-extrabold text-[#6246EA] dark:bg-[#2E2759] dark:text-[#C4B5FD]">
                {calculation.isPerfectPower
                  ? "Exact Integer Root"
                  : calculation.simplifiedRadical
                    ? `Radical: ${calculation.simplifiedRadical}`
                    : "Irrational"}
              </span>
            )
          }
          primaryDisplay={
            calculation.ok ? <AnimatedNumber value={calculation.root} /> : "—"
          }
          subtitle={
            calculation.ok && (
              <span>
                Square ({rawVal}²): <strong>{formatNumber(calculation.square)}</strong>
              </span>
            )
          }
        />
      </div>
    </div>
  );
}
