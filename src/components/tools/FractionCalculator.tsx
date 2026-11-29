"use client";

import { useMemo, useState } from "react";
import { FractionOp, calculateFraction } from "@/lib/calculators/math";
import { formatNumber } from "@/lib/format";
import { validateNumberInput } from "@/lib/validation";
import { ClayCard } from "@/components/ui/ClayCard";
import { InputField } from "@/components/ui/InputField";
import { ResultCard } from "@/components/ui/ResultCard";

const OPS: Array<{ id: FractionOp; symbol: string }> = [
  { id: "add", symbol: "+" },
  { id: "sub", symbol: "−" },
  { id: "mul", symbol: "×" },
  { id: "div", symbol: "÷" },
];

export default function FractionCalculator() {
  const [n1, setN1] = useState("");
  const [d1, setD1] = useState("");
  const [n2, setN2] = useState("");
  const [d2, setD2] = useState("");
  const [op, setOp] = useState<FractionOp>("add");

  const isEmpty = [n1, d1, n2, d2].some((v) => v.trim() === "");

  const calculation = useMemo(() => {
    const checks = [
      validateNumberInput(n1, { label: "Numerator 1", integerOnly: true }),
      validateNumberInput(d1, { label: "Denominator 1", integerOnly: true, allowZero: false }),
      validateNumberInput(n2, { label: "Numerator 2", integerOnly: true }),
      validateNumberInput(d2, { label: "Denominator 2", integerOnly: true, allowZero: false }),
    ];
    const failed = checks.find((c) => !c.valid || c.value === undefined);
    if (failed) return { ok: false as const, error: failed.error ?? "Invalid fraction." };

    return calculateFraction(
      checks[0].value!,
      checks[1].value!,
      op,
      checks[2].value!,
      checks[3].value!
    );
  }, [n1, d1, n2, d2, op]);

  const res = calculation.ok ? calculation.result : null;

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-6">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Fractions
        </h2>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <InputField label="Numerator 1" value={n1} placeholder="e.g. 3" onChange={(e) => setN1(e.target.value)} inputMode="numeric" />
          <InputField label="Denominator 1" value={d1} placeholder="e.g. 4" onChange={(e) => setD1(e.target.value)} inputMode="numeric" />
        </div>

        <div className="my-4 flex justify-center gap-2">
          {OPS.map((o) => (
            <button
              key={o.id}
              type="button"
              onClick={() => setOp(o.id)}
              className={`flex h-10 w-12 cursor-pointer items-center justify-center rounded-2xl text-lg font-black transition-all ${
                op === o.id
                  ? "bg-[#7C5CFC] text-white shadow-[0_6px_14px_-4px_rgba(124,92,252,0.5)]"
                  : "bg-[#F4F1FF] text-[#5B5579] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
              }`}
            >
              {o.symbol}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <InputField label="Numerator 2" value={n2} placeholder="e.g. 2" onChange={(e) => setN2(e.target.value)} inputMode="numeric" />
          <InputField label="Denominator 2" value={d2} placeholder="e.g. 5" onChange={(e) => setD2(e.target.value)} inputMode="numeric" />
        </div>
      </ClayCard>

      <div className="md:col-span-6">
        <ResultCard
          title="Simplified Fraction"
          hasError={!res}
          emptyMessage={
            isEmpty
              ? "Enter both fractions above to compute the simplified result."
              : (!calculation.ok ? calculation.error : "")
          }
          copyText={res ? `${res.numerator}/${res.denominator} (${formatNumber(res.decimal)})` : ""}
          onReset={() => {
            setN1("");
            setD1("");
            setN2("");
            setD2("");
            setOp("add");
          }}
          badge={
            res && (
              <span className="rounded-full bg-[#ECE8FF] px-3 py-1 text-xs font-extrabold text-[#6246EA] dark:bg-[#2E2759] dark:text-[#C4B5FD]">
                Decimal: {formatNumber(res.decimal)}
              </span>
            )
          }
          primaryDisplay={
            res ? (
              <span>
                {res.isWhole ? res.numerator : `${res.numerator} / ${res.denominator}`}
              </span>
            ) : (
              "—"
            )
          }
          subtitle={
            res && !res.isWhole && Math.abs(res.numerator) > res.denominator ? (
              <span>
                Mixed number:{" "}
                <strong>
                  {res.mixedWhole} {res.mixedRemainder}/{res.denominator}
                </strong>
              </span>
            ) : res ? (
              <span>Reduced to lowest terms via Greatest Common Divisor</span>
            ) : undefined
          }
        />
      </div>
    </div>
  );
}
