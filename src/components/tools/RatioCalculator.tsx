"use client";

import { useMemo, useState } from "react";
import { solveRatio } from "@/lib/calculators/math";
import { formatNumber } from "@/lib/format";
import { ClayCard } from "@/components/ui/ClayCard";
import { InputField } from "@/components/ui/InputField";
import { ResultCard } from "@/components/ui/ResultCard";

export default function RatioCalculator() {
  const [a, setA] = useState("16");
  const [b, setB] = useState("9");
  const [c, setC] = useState("1920");
  const [d, setD] = useState("");

  const parseOpt = (raw: string) => {
    const trimmed = raw.trim();
    if (trimmed === "") return undefined;
    const n = Number(trimmed);
    return Number.isFinite(n) ? n : NaN;
  };

  const result = useMemo(
    () => solveRatio({ a: parseOpt(a), b: parseOpt(b), c: parseOpt(c), d: parseOpt(d) }),
    [a, b, c, d]
  );

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Proportion (A : B = C : D)
        </h2>
        <p className="mt-1 text-xs font-semibold text-[#6F6B8A] dark:text-[#A9A2CC]">
          Enter any 3 values and leave 1 field empty to solve for it.
        </p>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <InputField label="A" value={a} onChange={(e) => setA(e.target.value)} inputMode="decimal" placeholder="?" />
          <InputField label="B" value={b} onChange={(e) => setB(e.target.value)} inputMode="decimal" placeholder="?" />
          <InputField label="C" value={c} onChange={(e) => setC(e.target.value)} inputMode="decimal" placeholder="?" />
          <InputField label="D" value={d} onChange={(e) => setD(e.target.value)} inputMode="decimal" placeholder="?" />
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {[
            { label: "16:9 HD", vals: ["16", "9", "1920", ""] },
            { label: "4:3", vals: ["4", "3", "1024", ""] },
            { label: "Recipe 2:3", vals: ["2", "3", "", "12"] },
          ].map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                setA(preset.vals[0]);
                setB(preset.vals[1]);
                setC(preset.vals[2]);
                setD(preset.vals[3]);
              }}
              className="cursor-pointer rounded-full bg-[#F4F1FF] px-3 py-1.5 text-xs font-extrabold text-[#5B5579] hover:bg-[#EAE4FF] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </ClayCard>

      <div className="md:col-span-7">
        <ResultCard
          title="Solved Proportion"
          hasError={!result.ok}
          emptyMessage={!result.ok ? result.error : ""}
          copyText={
            result.ok
              ? `${formatNumber(result.a)} : ${formatNumber(result.b)} = ${formatNumber(result.c)} : ${formatNumber(result.d)}`
              : ""
          }
          onReset={() => {
            setA("16");
            setB("9");
            setC("1920");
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
                {result.solvedField.toUpperCase()} ={" "}
                {formatNumber(result[result.solvedField])}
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
