"use client";

import { useMemo, useState } from "react";
import { Landmark } from "lucide-react";
import { calculateEmi } from "@/lib/calculators/finance";
import { formatNumber } from "@/lib/format";
import { getVisibleError, validateNumberInput } from "@/lib/validation";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { ClayCard } from "@/components/ui/ClayCard";
import { InputField } from "@/components/ui/InputField";
import { ResultCard } from "@/components/ui/ResultCard";

export default function EmiCalculator() {
  const [principal, setPrincipal] = useState("");
  const [rate, setRate] = useState("");
  const [tenureUnit, setTenureUnit] = useState<"years" | "months">("years");
  const [tenureVal, setTenureVal] = useState("");

  const cPrincipal = validateNumberInput(principal, { label: "Loan Amount", allowNegative: false, allowZero: false });
  const cRate = validateNumberInput(rate, { label: "Annual Interest Rate (%)", min: 0, max: 60 });
  const cTenure = validateNumberInput(tenureVal, {
    label: tenureUnit === "years" ? "Tenure (Years)" : "Tenure (Months)",
    min: 1,
    max: tenureUnit === "years" ? 50 : 600,
    integerOnly: tenureUnit === "months",
  });
  const isEmpty = principal.trim() === "" || rate.trim() === "" || tenureVal.trim() === "";

  const calculation = useMemo(() => {
    if (!cPrincipal.valid || cPrincipal.value === undefined) return { ok: false as const, error: cPrincipal.error ?? "" };
    if (!cRate.valid || cRate.value === undefined) return { ok: false as const, error: cRate.error ?? "" };
    if (!cTenure.valid || cTenure.value === undefined) return { ok: false as const, error: cTenure.error ?? "" };

    const months = tenureUnit === "years" ? Math.round(cTenure.value * 12) : cTenure.value;
    return calculateEmi(cPrincipal.value, cRate.value, months);
  }, [cPrincipal, cRate, cTenure, tenureUnit]);

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-4">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Loan Details
        </h2>
        <InputField
          label="Loan Principal"
          type="text"
          inputMode="decimal"
          value={principal}
          placeholder="e.g. 500000"
          onChange={(e) => setPrincipal(e.target.value)}
          leftIcon={<Landmark className="h-4 w-4" aria-hidden="true" />}
          error={getVisibleError(principal, !cPrincipal.valid ? cPrincipal.error : undefined)}
        />
        <InputField
          label="Annual Interest Rate (%)"
          type="text"
          inputMode="decimal"
          value={rate}
          placeholder="e.g. 8.5"
          onChange={(e) => setRate(e.target.value)}
          unitBadge="% p.a."
          error={getVisibleError(rate, !cRate.valid ? cRate.error : undefined)}
        />
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-sm font-extrabold text-[#2D294E] dark:text-[#EAE6FF]">
              Loan Tenure
            </span>
            <div className="inline-flex rounded-full bg-[#F3F0FF] p-0.5 dark:bg-[#1B1736]">
              {(["years", "months"] as const).map((unit) => (
                <button
                  key={unit}
                  type="button"
                  onClick={() => setTenureUnit(unit)}
                  className={`cursor-pointer rounded-full px-2.5 py-0.5 text-[11px] font-extrabold capitalize ${
                    tenureUnit === unit ? "bg-[#7C5CFC] text-white" : "text-[#6D688A] dark:text-[#A8A2CA]"
                  }`}
                >
                  {unit}
                </button>
              ))}
            </div>
          </div>
          <InputField
            label=""
            aria-label="Loan tenure value"
            type="text"
            inputMode="decimal"
            value={tenureVal}
            placeholder={tenureUnit === "years" ? "e.g. 5" : "e.g. 60"}
            onChange={(e) => setTenureVal(e.target.value)}
            unitBadge={tenureUnit}
            error={getVisibleError(tenureVal, !cTenure.valid ? cTenure.error : undefined)}
          />
        </div>
      </ClayCard>

      <div className="md:col-span-7">
        <ResultCard
          title="Monthly EMI"
          hasError={!calculation.ok}
          emptyMessage={
            isEmpty
              ? "Enter loan amount, interest rate, and tenure to compute monthly EMI."
              : (!calculation.ok ? calculation.error : "")
          }
          copyText={
            calculation.ok
              ? `Monthly EMI: ${formatNumber(calculation.monthlyEmi, { maximumFractionDigits: 2 })} | Total Interest: ${formatNumber(calculation.totalInterest, { maximumFractionDigits: 2 })} | Total Payable: ${formatNumber(calculation.totalPayment, { maximumFractionDigits: 2 })}`
              : ""
          }
          onReset={() => {
            setPrincipal("");
            setRate("");
            setTenureUnit("years");
            setTenureVal("");
          }}
          badge={
            calculation.ok && (
              <span className="rounded-full bg-[#FFEDE0] px-3 py-1 text-xs font-extrabold text-[#C2410C] dark:bg-[#472B1C] dark:text-[#FDBA74]">
                {calculation.interestPercent.toFixed(1)}% interest share
              </span>
            )
          }
          primaryDisplay={
            calculation.ok ? (
              <div className="flex items-baseline gap-2">
                <AnimatedNumber
                  value={calculation.monthlyEmi}
                  formatter={(v) => formatNumber(v, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                />
                <span className="text-lg font-extrabold text-[#6246EA] dark:text-[#C4B5FD]">
                  / month
                </span>
              </div>
            ) : (
              "—"
            )
          }
          subtitle={
            calculation.ok && (
              <span>
                Total payable:{" "}
                <strong>{formatNumber(calculation.totalPayment, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong>{" "}
                (Interest: <strong>{formatNumber(calculation.totalInterest, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong>)
              </span>
            )
          }
        >
          {calculation.ok && (
            <div className="space-y-4">
              <div className="rounded-2xl bg-[#F8F6FF] p-3.5 dark:bg-[#1B1735]">
                <div className="mb-1.5 flex justify-between text-xs font-extrabold">
                  <span className="text-[#6246EA] dark:text-[#C4B5FD]">
                    Principal ({calculation.principalPercent.toFixed(1)}%)
                  </span>
                  <span className="text-[#EA580C] dark:text-[#FDBA74]">
                    Interest ({calculation.interestPercent.toFixed(1)}%)
                  </span>
                </div>
                <div className="flex h-3 overflow-hidden rounded-full bg-[#FFE8D6] dark:bg-[#3A2316]">
                  <div
                    className="h-full bg-[#7C5CFC] transition-all duration-300"
                    style={{ width: `${calculation.principalPercent}%` }}
                  />
                </div>
              </div>

              <div className="max-h-56 overflow-auto rounded-2xl border border-[#7C5CFC]/10 dark:border-[#A78BFA]/15">
                <table className="w-full min-w-[340px] text-left text-xs">
                  <thead className="bg-[#F4F1FF] text-[11px] font-extrabold text-[#5D5780] uppercase dark:bg-[#26204A] dark:text-[#C5BFE3]">
                    <tr>
                      <th className="px-3 py-2">Year</th>
                      <th className="px-3 py-2">Principal</th>
                      <th className="px-3 py-2">Interest</th>
                      <th className="px-3 py-2">Balance</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#7C5CFC]/10 font-bold text-[#1E1B3A] tabular-nums dark:divide-[#A78BFA]/10 dark:text-[#E5E0FA]">
                    {calculation.yearlySchedule.map((row) => (
                      <tr key={row.year}>
                        <td className="px-3 py-2">Yr {row.year}</td>
                        <td className="px-3 py-2">{formatNumber(row.principalPaid, { maximumFractionDigits: 0 })}</td>
                        <td className="px-3 py-2">{formatNumber(row.interestPaid, { maximumFractionDigits: 0 })}</td>
                        <td className="px-3 py-2">{formatNumber(row.endingBalance, { maximumFractionDigits: 0 })}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </ResultCard>
      </div>
    </div>
  );
}
