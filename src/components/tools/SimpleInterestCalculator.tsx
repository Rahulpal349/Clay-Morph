"use client";

import { useMemo, useState } from "react";
import { PiggyBank } from "lucide-react";
import { calculateSimpleInterest } from "@/lib/calculators/finance";
import { formatNumber } from "@/lib/format";
import { getVisibleError, validateNumberInput } from "@/lib/validation";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { ClayCard } from "@/components/ui/ClayCard";
import { InputField } from "@/components/ui/InputField";
import { ResultCard } from "@/components/ui/ResultCard";

export default function SimpleInterestCalculator() {
  const [principal, setPrincipal] = useState("");
  const [rate, setRate] = useState("");
  const [years, setYears] = useState("");

  const cP = validateNumberInput(principal, { label: "Principal", allowNegative: false });
  const cR = validateNumberInput(rate, { label: "Annual Rate (%)", allowNegative: false, max: 200 });
  const cT = validateNumberInput(years, { label: "Time (Years)", allowNegative: false, max: 100 });
  const isEmpty = principal.trim() === "" || rate.trim() === "" || years.trim() === "";

  const calculation = useMemo(() => {
    if (!cP.valid || cP.value === undefined) return { ok: false as const, error: cP.error ?? "" };
    if (!cR.valid || cR.value === undefined) return { ok: false as const, error: cR.error ?? "" };
    if (!cT.valid || cT.value === undefined) return { ok: false as const, error: cT.error ?? "" };
    return calculateSimpleInterest(cP.value, cR.value, cT.value);
  }, [cP, cR, cT]);

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-4">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Simple Interest Inputs
        </h2>
        <InputField
          label="Principal Amount (P)"
          type="text"
          inputMode="decimal"
          value={principal}
          placeholder="e.g. 10000"
          onChange={(e) => setPrincipal(e.target.value)}
          leftIcon={<PiggyBank className="h-4 w-4" aria-hidden="true" />}
          error={getVisibleError(principal, !cP.valid ? cP.error : undefined)}
        />
        <InputField
          label="Annual Rate (R)"
          type="text"
          inputMode="decimal"
          value={rate}
          placeholder="e.g. 6"
          onChange={(e) => setRate(e.target.value)}
          unitBadge="% / yr"
          error={getVisibleError(rate, !cR.valid ? cR.error : undefined)}
        />
        <InputField
          label="Time Period (T)"
          type="text"
          inputMode="decimal"
          value={years}
          placeholder="e.g. 3"
          onChange={(e) => setYears(e.target.value)}
          unitBadge="years"
          error={getVisibleError(years, !cT.valid ? cT.error : undefined)}
        />
      </ClayCard>

      <div className="md:col-span-7">
        <ResultCard
          title="Total Value"
          hasError={!calculation.ok}
          emptyMessage={
            isEmpty
              ? "Enter principal, annual rate, and years to calculate simple interest."
              : (!calculation.ok ? calculation.error : "")
          }
          copyText={
            calculation.ok
              ? `Total: ${formatNumber(calculation.totalAmount, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} | Interest: ${formatNumber(calculation.interest, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
              : ""
          }
          onReset={() => {
            setPrincipal("");
            setRate("");
            setYears("");
          }}
          badge={
            calculation.ok && (
              <span className="rounded-full bg-[#E4F8EC] px-3 py-1 text-xs font-extrabold text-[#15803D] dark:bg-[#1D3E2E] dark:text-[#86EFAC]">
                Interest: {formatNumber(calculation.interest, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            )
          }
          primaryDisplay={
            calculation.ok ? (
              <AnimatedNumber
                value={calculation.totalAmount}
                formatter={(v) => formatNumber(v, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              />
            ) : (
              "—"
            )
          }
          subtitle={
            calculation.ok && (
              <span>
                Principal: <strong>{formatNumber(Number(principal) || 0, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong> • Avg monthly interest:{" "}
                <strong>{formatNumber(calculation.monthlyInterest, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong>
              </span>
            )
          }
        />
      </div>
    </div>
  );
}
