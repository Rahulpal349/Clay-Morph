"use client";

import { useMemo, useState } from "react";
import { TrendingUp } from "lucide-react";
import { calculateCompoundInterest } from "@/lib/calculators/finance";
import { formatNumber } from "@/lib/format";
import { getVisibleError, validateNumberInput } from "@/lib/validation";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { ClayCard } from "@/components/ui/ClayCard";
import { InputField } from "@/components/ui/InputField";
import { ResultCard } from "@/components/ui/ResultCard";
import { UnitSelect } from "@/components/ui/UnitSelect";

const COMPOUNDING_OPTIONS = [
  { value: "1", label: "Annually (1×/yr)" },
  { value: "2", label: "Semi-annually (2×/yr)" },
  { value: "4", label: "Quarterly (4×/yr)" },
  { value: "12", label: "Monthly (12×/yr)" },
  { value: "365", label: "Daily (365×/yr)" },
];

export default function CompoundInterestCalculator() {
  const [principal, setPrincipal] = useState("");
  const [monthlyAdd, setMonthlyAdd] = useState("");
  const [rate, setRate] = useState("");
  const [years, setYears] = useState("");
  const [freq, setFreq] = useState("12");

  const cP = validateNumberInput(principal, { label: "Initial Deposit", allowNegative: false });
  const cM = validateNumberInput(monthlyAdd || "0", { label: "Monthly Contribution", required: false, allowNegative: false });
  const cR = validateNumberInput(rate, { label: "Annual Rate (%)", allowNegative: false, max: 100 });
  const cY = validateNumberInput(years, { label: "Years", min: 0.5, max: 100 });
  const isEmpty = principal.trim() === "" || rate.trim() === "" || years.trim() === "";

  const calculation = useMemo(() => {
    if (!cP.valid || cP.value === undefined) return { ok: false as const, error: cP.error ?? "" };
    if (!cM.valid) return { ok: false as const, error: cM.error ?? "" };
    if (!cR.valid || cR.value === undefined) return { ok: false as const, error: cR.error ?? "" };
    if (!cY.valid || cY.value === undefined) return { ok: false as const, error: cY.error ?? "" };
    return calculateCompoundInterest(cP.value, cR.value, cY.value, Number(freq), cM.value ?? 0);
  }, [cP, cM, cR, cY, freq]);

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-6 space-y-4">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Investment Growth
        </h2>
        <InputField
          label="Initial Principal"
          type="text"
          inputMode="decimal"
          value={principal}
          placeholder="e.g. 10000"
          onChange={(e) => setPrincipal(e.target.value)}
          leftIcon={<TrendingUp className="h-4 w-4" aria-hidden="true" />}
          error={getVisibleError(principal, !cP.valid ? cP.error : undefined)}
        />
        <InputField
          label="Monthly Contribution (optional)"
          type="text"
          inputMode="decimal"
          value={monthlyAdd}
          placeholder="0"
          onChange={(e) => setMonthlyAdd(e.target.value)}
          error={getVisibleError(monthlyAdd, !cM.valid ? cM.error : undefined)}
        />
        <div className="grid grid-cols-2 gap-3">
          <InputField
            label="Annual Rate (%)"
            type="text"
            inputMode="decimal"
            value={rate}
            placeholder="e.g. 8"
            onChange={(e) => setRate(e.target.value)}
            unitBadge="%"
            error={getVisibleError(rate, !cR.valid ? cR.error : undefined)}
          />
          <InputField
            label="Duration (Years)"
            type="text"
            inputMode="decimal"
            value={years}
            placeholder="e.g. 10"
            onChange={(e) => setYears(e.target.value)}
            unitBadge="yrs"
            error={getVisibleError(years, !cY.valid ? cY.error : undefined)}
          />
        </div>
        <UnitSelect
          label="Compounding Frequency"
          value={freq}
          options={COMPOUNDING_OPTIONS}
          onChange={(e) => setFreq(e.target.value)}
        />
      </ClayCard>

      <div className="md:col-span-6">
        <ResultCard
          title="Future Balance"
          hasError={!calculation.ok}
          emptyMessage={
            isEmpty
              ? "Enter deposit, interest rate, and years to project compound growth."
              : (!calculation.ok ? calculation.error : "")
          }
          copyText={
            calculation.ok
              ? `Future Value: ${formatNumber(calculation.finalBalance, { maximumFractionDigits: 2 })} | Total Contributed: ${formatNumber(calculation.totalContributed, { maximumFractionDigits: 2 })} | Interest Earned: ${formatNumber(calculation.totalInterest, { maximumFractionDigits: 2 })}`
              : ""
          }
          onReset={() => {
            setPrincipal("");
            setMonthlyAdd("");
            setRate("");
            setYears("");
            setFreq("12");
          }}
          badge={
            calculation.ok && (
              <span className="rounded-full bg-[#E4F8EC] px-3 py-1 text-xs font-extrabold text-[#15803D] dark:bg-[#1D3E2E] dark:text-[#86EFAC]">
                APY: {calculation.effectiveAnnualRate.toFixed(2)}%
              </span>
            )
          }
          primaryDisplay={
            calculation.ok ? (
              <AnimatedNumber
                value={calculation.finalBalance}
                formatter={(v) => formatNumber(v, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              />
            ) : (
              "—"
            )
          }
          subtitle={
            calculation.ok && (
              <span>
                Contributed: <strong>{formatNumber(calculation.totalContributed, { maximumFractionDigits: 0 })}</strong> • Compound interest earned:{" "}
                <strong className="text-[#15803D] dark:text-[#86EFAC]">
                  +{formatNumber(calculation.totalInterest, { maximumFractionDigits: 0 })}
                </strong>
              </span>
            )
          }
        >
          {calculation.ok && calculation.yearlyBreakdown.length > 0 && (
            <div className="max-h-56 overflow-auto rounded-2xl border border-[#7C5CFC]/10 dark:border-[#A78BFA]/15">
              <table className="w-full min-w-[320px] text-left text-xs">
                <thead className="bg-[#F4F1FF] text-[11px] font-extrabold text-[#5D5780] uppercase dark:bg-[#26204A] dark:text-[#C5BFE3]">
                  <tr>
                    <th className="px-3 py-2">Year</th>
                    <th className="px-3 py-2">Interest Earned</th>
                    <th className="px-3 py-2">Balance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#7C5CFC]/10 font-bold text-[#1E1B3A] tabular-nums dark:divide-[#A78BFA]/10 dark:text-[#E5E0FA]">
                  {calculation.yearlyBreakdown.map((row) => (
                    <tr key={row.year}>
                      <td className="px-3 py-2">Year {row.year}</td>
                      <td className="px-3 py-2">{formatNumber(row.interest, { maximumFractionDigits: 2 })}</td>
                      <td className="px-3 py-2">{formatNumber(row.balance, { maximumFractionDigits: 2 })}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </ResultCard>
      </div>
    </div>
  );
}
