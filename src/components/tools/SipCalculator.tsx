"use client";

import { useMemo, useState } from "react";
import { Coins } from "lucide-react";
import { calculateSip } from "@/lib/calculators/finance";
import { formatNumber } from "@/lib/format";
import { getVisibleError, validateNumberInput } from "@/lib/validation";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { ClayCard } from "@/components/ui/ClayCard";
import { InputField } from "@/components/ui/InputField";
import { ResultCard } from "@/components/ui/ResultCard";

export default function SipCalculator() {
  const [monthly, setMonthly] = useState("");
  const [rate, setRate] = useState("");
  const [years, setYears] = useState("");

  const cM = validateNumberInput(monthly, { label: "Monthly SIP", allowNegative: false, allowZero: false });
  const cR = validateNumberInput(rate, { label: "Expected Return (%)", allowNegative: false, max: 100 });
  const cY = validateNumberInput(years, { label: "Time Period (Years)", min: 1, max: 60 });
  const isEmpty = monthly.trim() === "" || rate.trim() === "" || years.trim() === "";

  const calculation = useMemo(() => {
    if (!cM.valid || cM.value === undefined) return { ok: false as const, error: cM.error ?? "" };
    if (!cR.valid || cR.value === undefined) return { ok: false as const, error: cR.error ?? "" };
    if (!cY.valid || cY.value === undefined) return { ok: false as const, error: cY.error ?? "" };
    return calculateSip(cM.value, cR.value, cY.value);
  }, [cM, cR, cY]);

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-4">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          SIP Plan
        </h2>
        <InputField
          label="Monthly Investment"
          type="text"
          inputMode="decimal"
          value={monthly}
          placeholder="e.g. 5000"
          onChange={(e) => setMonthly(e.target.value)}
          leftIcon={<Coins className="h-4 w-4" aria-hidden="true" />}
          error={getVisibleError(monthly, !cM.valid ? cM.error : undefined)}
        />
        <InputField
          label="Expected Return Rate (% p.a.)"
          type="text"
          inputMode="decimal"
          value={rate}
          placeholder="e.g. 12"
          onChange={(e) => setRate(e.target.value)}
          unitBadge="%"
          error={getVisibleError(rate, !cR.valid ? cR.error : undefined)}
        />
        <InputField
          label="Investment Duration (Years)"
          type="text"
          inputMode="decimal"
          value={years}
          placeholder="e.g. 10"
          onChange={(e) => setYears(e.target.value)}
          unitBadge="yrs"
          error={getVisibleError(years, !cY.valid ? cY.error : undefined)}
        />
      </ClayCard>

      <div className="md:col-span-7">
        <ResultCard
          title="Estimated SIP Corpus"
          hasError={!calculation.ok}
          emptyMessage={
            isEmpty
              ? "Enter monthly investment, expected return, and duration."
              : (!calculation.ok ? calculation.error : "")
          }
          copyText={
            calculation.ok
              ? `Total Value: ${formatNumber(calculation.futureValue, { maximumFractionDigits: 0 })} | Invested: ${formatNumber(calculation.investedAmount, { maximumFractionDigits: 0 })} | Est. Returns: ${formatNumber(calculation.estimatedReturns, { maximumFractionDigits: 0 })}`
              : ""
          }
          onReset={() => {
            setMonthly("");
            setRate("");
            setYears("");
          }}
          badge={
            calculation.ok && (
              <span className="rounded-full bg-[#E4F8EC] px-3 py-1 text-xs font-extrabold text-[#15803D] dark:bg-[#1D3E2E] dark:text-[#86EFAC]">
                {calculation.wealthMultiple.toFixed(2)}× wealth multiple
              </span>
            )
          }
          primaryDisplay={
            calculation.ok ? (
              <AnimatedNumber
                value={calculation.futureValue}
                formatter={(v) => formatNumber(v, { maximumFractionDigits: 0 })}
              />
            ) : (
              "—"
            )
          }
          subtitle={
            calculation.ok && (
              <span>
                Invested: <strong>{formatNumber(calculation.investedAmount, { maximumFractionDigits: 0 })}</strong> • Gain:{" "}
                <strong className="text-[#15803D] dark:text-[#86EFAC]">
                  +{formatNumber(calculation.estimatedReturns, { maximumFractionDigits: 0 })}
                </strong>
              </span>
            )
          }
        />
      </div>
    </div>
  );
}
