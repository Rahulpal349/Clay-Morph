"use client";

import { useMemo, useState } from "react";
import { TrendingDown, TrendingUp } from "lucide-react";
import { calculatePercentageChange } from "@/lib/calculators/math";
import { formatNumber } from "@/lib/format";
import { getVisibleError, validateNumberInput } from "@/lib/validation";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { ClayCard } from "@/components/ui/ClayCard";
import { InputField } from "@/components/ui/InputField";
import { ResultCard } from "@/components/ui/ResultCard";

export default function PercentageChangeCalculator() {
  const [rawFrom, setRawFrom] = useState("");
  const [rawTo, setRawTo] = useState("");

  const checkFrom = validateNumberInput(rawFrom, { label: "Initial Value" });
  const checkTo = validateNumberInput(rawTo, { label: "New Value" });
  const isEmpty = rawFrom.trim() === "" || rawTo.trim() === "";

  const calculation = useMemo(() => {
    if (!checkFrom.valid || checkFrom.value === undefined) return { ok: false as const, error: checkFrom.error ?? "" };
    if (!checkTo.valid || checkTo.value === undefined) return { ok: false as const, error: checkTo.error ?? "" };
    return calculatePercentageChange(checkFrom.value, checkTo.value);
  }, [checkFrom, checkTo]);

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-4">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Compare Values
        </h2>
        <InputField
          label="Initial Value"
          type="text"
          inputMode="decimal"
          value={rawFrom}
          placeholder="e.g. 120"
          onChange={(e) => setRawFrom(e.target.value)}
          error={getVisibleError(rawFrom, !checkFrom.valid ? checkFrom.error : undefined)}
        />
        <InputField
          label="Final Value"
          type="text"
          inputMode="decimal"
          value={rawTo}
          placeholder="e.g. 156"
          onChange={(e) => setRawTo(e.target.value)}
          error={getVisibleError(rawTo, !checkTo.valid ? checkTo.error : undefined)}
        />
      </ClayCard>

      <div className="md:col-span-7">
        <ResultCard
          title="Percentage Change"
          hasError={!calculation.ok}
          emptyMessage={isEmpty ? "Enter initial and final values to compare." : (!calculation.ok ? calculation.error : "")}
          copyText={
            calculation.ok
              ? `${calculation.percentChange > 0 ? "+" : ""}${formatNumber(calculation.percentChange)}% (Difference: ${formatNumber(calculation.absoluteDiff)})`
              : ""
          }
          onReset={() => {
            setRawFrom("");
            setRawTo("");
          }}
          badge={
            calculation.ok && (
              <span
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-extrabold ${
                  calculation.direction === "increase"
                    ? "bg-[#E4F8EC] text-[#15803D] dark:bg-[#1D3E2E] dark:text-[#86EFAC]"
                    : calculation.direction === "decrease"
                      ? "bg-[#FFE8F0] text-[#BE185D] dark:bg-[#462134] dark:text-[#F9A8D4]"
                      : "bg-[#ECE8FF] text-[#6246EA] dark:bg-[#2E2759] dark:text-[#C4B5FD]"
                }`}
              >
                {calculation.direction === "decrease" ? (
                  <TrendingDown className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                {calculation.direction === "increase"
                  ? "Increase"
                  : calculation.direction === "decrease"
                    ? "Decrease"
                    : "No change"}
              </span>
            )
          }
          primaryDisplay={
            calculation.ok ? (
              <div className="flex items-baseline gap-1.5">
                <span>{calculation.percentChange > 0 ? "+" : ""}</span>
                <AnimatedNumber value={calculation.percentChange} />
                <span className="text-2xl font-extrabold text-[#6246EA] dark:text-[#C4B5FD]">
                  %
                </span>
              </div>
            ) : (
              "—"
            )
          }
          subtitle={
            calculation.ok && (
              <span>
                Absolute difference:{" "}
                <strong>
                  {calculation.absoluteDiff > 0 ? "+" : ""}
                  {formatNumber(calculation.absoluteDiff)}
                </strong>
              </span>
            )
          }
        />
      </div>
    </div>
  );
}
