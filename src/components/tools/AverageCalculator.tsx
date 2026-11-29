"use client";

import { useMemo, useState } from "react";
import { calculateAverageStats } from "@/lib/calculators/math";
import { formatNumber } from "@/lib/format";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { ClayCard } from "@/components/ui/ClayCard";
import { ResultCard } from "@/components/ui/ResultCard";

export default function AverageCalculator() {
  const [rawInput, setRawInput] = useState("");
  const calculation = useMemo(() => calculateAverageStats(rawInput), [rawInput]);
  const res = calculation.ok ? calculation.result : null;
  const isEmpty = rawInput.trim() === "";

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Number List
        </h2>
        <p className="mt-1 text-xs font-semibold text-[#6F6B8A] dark:text-[#A9A2CC]">
          Separate numbers with commas, spaces, or new lines.
        </p>

        <textarea
          aria-label="Numbers list"
          rows={6}
          value={rawInput}
          onChange={(e) => setRawInput(e.target.value)}
          placeholder="e.g. 12, 18, 24, 30, 42"
          className="clay-input mt-4 w-full resize-y p-3.5 font-mono text-base font-bold text-[#1E1B3A] sm:text-sm dark:text-white"
        />

        {!isEmpty && !calculation.ok && (
          <p role="alert" className="mt-2 text-xs font-bold text-[#E11D48] dark:text-[#FDA4AF]">
            {calculation.error}
          </p>
        )}
      </ClayCard>

      <div className="md:col-span-7">
        <ResultCard
          title="Mean & Statistical Summary"
          hasError={!res}
          emptyMessage={
            isEmpty
              ? "Enter two or more numbers to compute mean, median, mode, and standard deviation."
              : (!calculation.ok ? calculation.error : "")
          }
          copyText={
            res
              ? `Mean: ${formatNumber(res.mean)}, Median: ${formatNumber(res.median)}, Sum: ${formatNumber(res.sum)}, Count: ${res.count}`
              : ""
          }
          onReset={() => setRawInput("")}
          badge={
            res && (
              <span className="rounded-full bg-[#ECE8FF] px-3 py-1 text-xs font-extrabold text-[#6246EA] dark:bg-[#2E2759] dark:text-[#C4B5FD]">
                {res.count} {res.count === 1 ? "number" : "numbers"}
              </span>
            )
          }
          primaryDisplay={
            res ? (
              <div className="flex items-baseline gap-2.5">
                <AnimatedNumber value={res.mean} />
                <span className="text-lg font-extrabold text-[#6246EA] dark:text-[#C4B5FD]">
                  mean
                </span>
              </div>
            ) : (
              "—"
            )
          }
          subtitle={
            res && (
              <span>
                Median: <strong>{formatNumber(res.median)}</strong> • Mode:{" "}
                <strong>
                  {res.modes.length > 0
                    ? res.modes.map((m) => formatNumber(m)).join(", ")
                    : "None"}
                </strong>
              </span>
            )
          }
        >
          {res && (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {[
                { label: "Sum", value: formatNumber(res.sum) },
                { label: "Min", value: formatNumber(res.min) },
                { label: "Max", value: formatNumber(res.max) },
                { label: "Range", value: formatNumber(res.range) },
                { label: "Std Dev (Pop)", value: formatNumber(res.stdDevPopulation) },
                { label: "Std Dev (Sample)", value: formatNumber(res.stdDevSample) },
              ].map((stat) => (
                <div key={stat.label} className="rounded-2xl bg-[#F8F6FF] p-3.5 dark:bg-[#1B1735]">
                  <p className="text-[11px] font-extrabold text-[#746E94] dark:text-[#A9A2CC]">
                    {stat.label}
                  </p>
                  <p className="mt-1 text-base font-black text-[#1E1B3A] tabular-nums dark:text-white">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>
          )}
        </ResultCard>
      </div>
    </div>
  );
}
