"use client";

import { useMemo, useState } from "react";
import { solveRatio } from "@/lib/calculators/math";
import { formatNumber } from "@/lib/format";
import { ClayCard } from "@/components/ui/ClayCard";
import { InputField } from "@/components/ui/InputField";
import { ResultCard } from "@/components/ui/ResultCard";

export default function RatioCalculator() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [c, setC] = useState("");
  const [d, setD] = useState("");

  const parseOpt = (raw: string) => {
    const trimmed = raw.trim();
    if (trimmed === "") return undefined;
    const n = Number(trimmed);
    return Number.isFinite(n) ? n : NaN;
  };

  const filledCount = [a, b, c, d].filter((x) => x.trim() !== "").length;
  const result = useMemo(
    () => solveRatio({ a: parseOpt(a), b: parseOpt(b), c: parseOpt(c), d: parseOpt(d) }),
    [a, b, c, d]
  );

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-6">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Proportion (A : B = C : D)
        </h2>
        <p className="mt-1 text-xs font-semibold text-[#6F6B8A] dark:text-[#A9A2CC]">
          Enter any 3 values and leave 1 field blank to solve for it.
        </p>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <InputField label="A" value={a} onChange={(e) => setA(e.target.value)} inputMode="decimal" placeholder="e.g. 16" />
          <InputField label="B" value={b} onChange={(e) => setB(e.target.value)} inputMode="decimal" placeholder="e.g. 9" />
          <InputField label="C" value={c} onChange={(e) => setC(e.target.value)} inputMode="decimal" placeholder="e.g. 1920" />
          <InputField label="D" value={d} onChange={(e) => setD(e.target.value)} inputMode="decimal" placeholder="?" />
        </div>
      </ClayCard>

      <div className="md:col-span-6">
        <ResultCard
          title="Solved Proportion"
          hasError={!result.ok}
          emptyMessage={
            filledCount < 3
              ? "Enter any 3 of the 4 fields to solve the missing proportion term."
              : (!result.ok ? result.error : "")
          }
          copyText={
            result.ok
              ? `${formatNumber(result.a)} : ${formatNumber(result.b)} = ${formatNumber(result.c)} : ${formatNumber(result.d)}`
              : ""
          }
          onReset={() => {
            setA("");
            setB("");
            setC("");
            setD("");
          }}
          badge={
            result.ok && (
              <span className="rounded-full bg-[#ECE8FF] px-3 py-1 text-xs font-extrabold text-[#6246EA] dark:bg-[#2E2759] dark:text-[#C4B5FD]">
                Simplified: {result.simplified}
              </span>
            )
          }
          primaryDisplay={
            result.ok ? (
              <span>
                {result.solvedField.toUpperCase()} = {formatNumber(result[result.solvedField])}
              </span>
            ) : (
              "—"
            )
          }
          subtitle={
            result.ok && (
              <span>
                {formatNumber(result.a)} : {formatNumber(result.b)} ={" "}
                {formatNumber(result.c)} : {formatNumber(result.d)}
              </span>
            )
          }
        />
      </div>
    </div>
  );
}
