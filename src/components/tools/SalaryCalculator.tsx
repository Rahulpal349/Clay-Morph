"use client";

import { useMemo, useState } from "react";
import { Briefcase } from "lucide-react";
import { SalaryBasis, calculateSalaryBreakdown } from "@/lib/calculators/finance";
import { formatNumber } from "@/lib/format";
import { getVisibleError, validateNumberInput } from "@/lib/validation";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { ClayCard } from "@/components/ui/ClayCard";
import { InputField } from "@/components/ui/InputField";
import { ResultCard } from "@/components/ui/ResultCard";
import { UnitSelect } from "@/components/ui/UnitSelect";

const BASIS_OPTIONS = [
  { value: "hourly", label: "Hourly" },
  { value: "daily", label: "Daily (8h)" },
  { value: "weekly", label: "Weekly" },
  { value: "biweekly", label: "Bi-weekly" },
  { value: "monthly", label: "Monthly" },
  { value: "annual", label: "Annual" },
];

export default function SalaryCalculator() {
  const [amount, setAmount] = useState("");
  const [basis, setBasis] = useState<SalaryBasis>("hourly");
  const [hoursPerWeek, setHoursPerWeek] = useState("40");
  const [weeksPerYear, setWeeksPerYear] = useState("52");

  const cAmt = validateNumberInput(amount, { label: "Wage Amount", allowNegative: false });
  const cHrs = validateNumberInput(hoursPerWeek, { label: "Hours/Week", min: 1, max: 168 });
  const cWks = validateNumberInput(weeksPerYear, { label: "Weeks/Year", min: 1, max: 52 });
  const isEmpty = amount.trim() === "";

  const calculation = useMemo(() => {
    if (!cAmt.valid || cAmt.value === undefined) return { ok: false as const, error: cAmt.error ?? "" };
    if (!cHrs.valid || cHrs.value === undefined) return { ok: false as const, error: cHrs.error ?? "" };
    if (!cWks.valid || cWks.value === undefined) return { ok: false as const, error: cWks.error ?? "" };
    return calculateSalaryBreakdown(cAmt.value, basis, cHrs.value, cWks.value);
  }, [cAmt, basis, cHrs, cWks]);

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-6 space-y-4">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Pay Schedule
        </h2>
        <InputField
          label="Wage / Salary Amount"
          type="text"
          inputMode="decimal"
          value={amount}
          placeholder="e.g. 35"
          onChange={(e) => setAmount(e.target.value)}
          leftIcon={<Briefcase className="h-4 w-4" aria-hidden="true" />}
          error={getVisibleError(amount, !cAmt.valid ? cAmt.error : undefined)}
        />
        <UnitSelect
          label="Pay Frequency"
          value={basis}
          options={BASIS_OPTIONS}
          onChange={(e) => setBasis(e.target.value as SalaryBasis)}
        />
        <div className="grid grid-cols-2 gap-3">
          <InputField
            label="Hours / Week"
            type="text"
            inputMode="decimal"
            value={hoursPerWeek}
            onChange={(e) => setHoursPerWeek(e.target.value)}
            error={getVisibleError(hoursPerWeek, !cHrs.valid ? cHrs.error : undefined)}
          />
          <InputField
            label="Weeks / Year"
            type="text"
            inputMode="decimal"
            value={weeksPerYear}
            onChange={(e) => setWeeksPerYear(e.target.value)}
            error={getVisibleError(weeksPerYear, !cWks.valid ? cWks.error : undefined)}
          />
        </div>
      </ClayCard>

      <div className="md:col-span-6">
        <ResultCard
          title="Annualized Salary"
          hasError={!calculation.ok}
          emptyMessage={
            isEmpty
              ? "Enter a wage or salary amount to convert across pay periods."
              : (!calculation.ok ? calculation.error : "")
          }
          copyText={
            calculation.ok
              ? `Annual: ${formatNumber(calculation.annual, { maximumFractionDigits: 2 })} | Monthly: ${formatNumber(calculation.monthly, { maximumFractionDigits: 2 })} | Hourly: ${formatNumber(calculation.hourly, { maximumFractionDigits: 2 })}`
              : ""
          }
          onReset={() => {
            setAmount("");
            setBasis("hourly");
            setHoursPerWeek("40");
            setWeeksPerYear("52");
          }}
          primaryDisplay={
            calculation.ok ? (
              <div className="flex items-baseline gap-2">
                <AnimatedNumber
                  value={calculation.annual}
                  formatter={(v) => formatNumber(v, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                />
                <span className="text-lg font-extrabold text-[#6246EA] dark:text-[#C4B5FD]">
                  / year
                </span>
              </div>
            ) : (
              "—"
            )
          }
        >
          {calculation.ok && (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {[
                { label: "Hourly", value: calculation.hourly },
                { label: "Daily", value: calculation.daily },
                { label: "Weekly", value: calculation.weekly },
                { label: "Bi-weekly", value: calculation.biweekly },
                { label: "Monthly", value: calculation.monthly },
                { label: "Annual", value: calculation.annual },
              ].map((row) => (
                <div key={row.label} className="rounded-2xl bg-[#F8F6FF] p-3 dark:bg-[#1B1735]">
                  <p className="text-[11px] font-extrabold text-[#746E94] dark:text-[#A9A2CC]">
                    {row.label}
                  </p>
                  <p className="mt-1 text-base font-black text-[#1E1B3A] tabular-nums dark:text-white">
                    {formatNumber(row.value, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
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
