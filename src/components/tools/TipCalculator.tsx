"use client";

import { useMemo, useState } from "react";
import { Users, Utensils } from "lucide-react";
import { calculateTip } from "@/lib/calculators/finance";
import { formatNumber } from "@/lib/format";
import { getVisibleError, validateNumberInput } from "@/lib/validation";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { ClayCard } from "@/components/ui/ClayCard";
import { InputField } from "@/components/ui/InputField";
import { ResultCard } from "@/components/ui/ResultCard";

export default function TipCalculator() {
  const [bill, setBill] = useState("");
  const [tipPct, setTipPct] = useState("");
  const [people, setPeople] = useState("1");
  const [roundUp, setRoundUp] = useState(false);

  const cBill = validateNumberInput(bill, { label: "Bill Amount", allowNegative: false });
  const cTip = validateNumberInput(tipPct || "0", { label: "Tip %", required: false, allowNegative: false, max: 200 });
  const cPeople = validateNumberInput(people, { label: "People", integerOnly: true, min: 1, max: 100 });
  const isEmpty = bill.trim() === "" || people.trim() === "";

  const calculation = useMemo(() => {
    if (!cBill.valid || cBill.value === undefined) return { ok: false as const, error: cBill.error ?? "" };
    if (!cTip.valid) return { ok: false as const, error: cTip.error ?? "" };
    if (!cPeople.valid || cPeople.value === undefined) return { ok: false as const, error: cPeople.error ?? "" };
    return calculateTip(cBill.value, cTip.value ?? 0, cPeople.value, roundUp);
  }, [cBill, cTip, cPeople, roundUp]);

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-4">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Bill &amp; Split
        </h2>

        <InputField
          label="Bill Amount"
          type="text"
          inputMode="decimal"
          value={bill}
          placeholder="e.g. 85.50"
          onChange={(e) => setBill(e.target.value)}
          leftIcon={<Utensils className="h-4 w-4" aria-hidden="true" />}
          error={getVisibleError(bill, !cBill.valid ? cBill.error : undefined)}
        />

        <div>
          <InputField
            label="Tip Percentage (%)"
            type="text"
            inputMode="decimal"
            value={tipPct}
            placeholder="e.g. 18"
            onChange={(e) => setTipPct(e.target.value)}
            unitBadge="%"
            error={getVisibleError(tipPct, !cTip.valid ? cTip.error : undefined)}
          />
          <div className="mt-2 flex flex-wrap gap-1.5">
            {["10", "15", "18", "20", "25"].map((pct) => (
              <button
                key={pct}
                type="button"
                onClick={() => setTipPct(pct)}
                className={`cursor-pointer rounded-full px-3 py-1 text-xs font-extrabold transition-all ${
                  tipPct === pct
                    ? "bg-[#7C5CFC] text-white"
                    : "bg-[#F4F1FF] text-[#5B5579] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
                }`}
              >
                {pct}%
              </button>
            ))}
          </div>
        </div>

        <InputField
          label="Split Between (People)"
          type="text"
          inputMode="numeric"
          value={people}
          placeholder="e.g. 2"
          onChange={(e) => setPeople(e.target.value)}
          leftIcon={<Users className="h-4 w-4" aria-hidden="true" />}
          error={getVisibleError(people, !cPeople.valid ? cPeople.error : undefined)}
        />

        <label className="flex cursor-pointer items-center gap-2.5 rounded-2xl bg-[#F8F6FF] p-3 text-xs font-extrabold text-[#4F4A6D] dark:bg-[#1B1735] dark:text-[#C5BFE3]">
          <input
            type="checkbox"
            checked={roundUp}
            onChange={(e) => setRoundUp(e.target.checked)}
            className="h-4 w-4 accent-[#7C5CFC]"
          />
          <span>Round up total per person to nearest whole number</span>
        </label>
      </ClayCard>

      <div className="md:col-span-7">
        <ResultCard
          title="Per Person Total"
          hasError={!calculation.ok}
          emptyMessage={
            isEmpty
              ? "Enter your bill amount and tip percentage to calculate."
              : (!calculation.ok ? calculation.error : "")
          }
          copyText={
            calculation.ok
              ? `Total: ${formatNumber(calculation.totalAmount, { maximumFractionDigits: 2 })} | Tip: ${formatNumber(calculation.tipAmount, { maximumFractionDigits: 2 })} | Per person (${people}): ${formatNumber(calculation.perPerson, { maximumFractionDigits: 2 })}`
              : ""
          }
          onReset={() => {
            setBill("");
            setTipPct("");
            setPeople("1");
            setRoundUp(false);
          }}
          badge={
            calculation.ok && (
              <span className="rounded-full bg-[#E0F8F3] px-3 py-1 text-xs font-extrabold text-[#0F766E] dark:bg-[#193D38] dark:text-[#5EEAD4]">
                Effective Tip: {calculation.effectiveTipPercent.toFixed(1)}%
              </span>
            )
          }
          primaryDisplay={
            calculation.ok ? (
              <div className="flex items-baseline gap-2">
                <AnimatedNumber
                  value={calculation.perPerson}
                  formatter={(v) => formatNumber(v, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                />
                <span className="text-lg font-extrabold text-[#6246EA] dark:text-[#C4B5FD]">
                  / person
                </span>
              </div>
            ) : (
              "—"
            )
          }
          subtitle={
            calculation.ok && (
              <span>
                Total bill with tip:{" "}
                <strong>{formatNumber(calculation.totalAmount, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</strong>
              </span>
            )
          }
        >
          {calculation.ok && (
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-[#F8F6FF] p-3.5 dark:bg-[#1B1735]">
                <p className="text-[11px] font-extrabold text-[#746E94] dark:text-[#A9A2CC]">
                  Total Tip
                </p>
                <p className="mt-1 text-lg font-black text-[#1E1B3A] tabular-nums dark:text-white">
                  {formatNumber(calculation.tipAmount, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
              </div>
              <div className="rounded-2xl bg-[#F8F6FF] p-3.5 dark:bg-[#1B1735]">
                <p className="text-[11px] font-extrabold text-[#746E94] dark:text-[#A9A2CC]">
                  Tip Per Person
                </p>
                <p className="mt-1 text-lg font-black text-[#1E1B3A] tabular-nums dark:text-white">
                  {formatNumber(calculation.tipPerPerson, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
              </div>
            </div>
          )}
        </ResultCard>
      </div>
    </div>
  );
}
