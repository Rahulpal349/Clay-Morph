"use client";

import { useMemo, useState } from "react";
import { Receipt } from "lucide-react";
import { calculateGst } from "@/lib/calculators/finance";
import { formatNumber } from "@/lib/format";
import { getVisibleError, validateNumberInput } from "@/lib/validation";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { ClayCard } from "@/components/ui/ClayCard";
import { InputField } from "@/components/ui/InputField";
import { ResultCard } from "@/components/ui/ResultCard";

export default function GstCalculator() {
  const [amount, setAmount] = useState("");
  const [rate, setRate] = useState("");
  const [mode, setMode] = useState<"exclusive" | "inclusive">("exclusive");

  const cAmount = validateNumberInput(amount, { label: "Amount", allowNegative: false });
  const cRate = validateNumberInput(rate, { label: "GST / VAT Rate (%)", allowNegative: false, max: 100 });
  const isEmpty = amount.trim() === "" || rate.trim() === "";

  const calculation = useMemo(() => {
    if (!cAmount.valid || cAmount.value === undefined) return { ok: false as const, error: cAmount.error ?? "" };
    if (!cRate.valid || cRate.value === undefined) return { ok: false as const, error: cRate.error ?? "" };
    return calculateGst(cAmount.value, cRate.value, mode);
  }, [cAmount, cRate, mode]);

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
            Tax Setup
          </h2>
          <div className="inline-flex rounded-full bg-[#F3F0FF] p-1 dark:bg-[#1B1736]">
            {(
              [
                { id: "exclusive", label: "Add GST" },
                { id: "inclusive", label: "Remove GST" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setMode(opt.id)}
                className={`cursor-pointer rounded-full px-3 py-1 text-xs font-extrabold transition-all ${
                  mode === opt.id ? "bg-[#7C5CFC] text-white" : "text-[#6D688A] dark:text-[#A8A2CA]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <InputField
          label={mode === "exclusive" ? "Pre-Tax Net Amount" : "Tax-Inclusive Total"}
          type="text"
          inputMode="decimal"
          value={amount}
          placeholder="e.g. 1000"
          onChange={(e) => setAmount(e.target.value)}
          leftIcon={<Receipt className="h-4 w-4" aria-hidden="true" />}
          error={getVisibleError(amount, !cAmount.valid ? cAmount.error : undefined)}
        />

        <div>
          <InputField
            label="GST / VAT Rate (%)"
            type="text"
            inputMode="decimal"
            value={rate}
            placeholder="e.g. 18"
            onChange={(e) => setRate(e.target.value)}
            unitBadge="%"
            error={getVisibleError(rate, !cRate.valid ? cRate.error : undefined)}
          />
          <div className="mt-2 flex flex-wrap gap-1.5">
            {["5", "10", "12", "18", "20", "28"].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setRate(preset)}
                className={`cursor-pointer rounded-full px-3 py-1 text-xs font-extrabold ${
                  rate === preset
                    ? "bg-[#7C5CFC] text-white"
                    : "bg-[#F4F1FF] text-[#5B5579] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
                }`}
              >
                {preset}%
              </button>
            ))}
          </div>
        </div>
      </ClayCard>

      <div className="md:col-span-7">
        <ResultCard
          title={mode === "exclusive" ? "Gross Total (incl. Tax)" : "Net Amount (excl. Tax)"}
          hasError={!calculation.ok}
          emptyMessage={
            isEmpty
              ? "Enter an amount and choose or type a GST/VAT rate."
              : (!calculation.ok ? calculation.error : "")
          }
          copyText={
            calculation.ok
              ? `Net: ${formatNumber(calculation.netAmount, { maximumFractionDigits: 2 })} | Tax (${rate}%): ${formatNumber(calculation.gstAmount, { maximumFractionDigits: 2 })} | Total: ${formatNumber(calculation.grossAmount, { maximumFractionDigits: 2 })}`
              : ""
          }
          onReset={() => {
            setAmount("");
            setRate("");
            setMode("exclusive");
          }}
          badge={
            calculation.ok && (
              <span className="rounded-full bg-[#FFEDE0] px-3 py-1 text-xs font-extrabold text-[#C2410C] dark:bg-[#472B1C] dark:text-[#FDBA74]">
                GST: {formatNumber(calculation.gstAmount, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            )
          }
          primaryDisplay={
            calculation.ok ? (
              <AnimatedNumber
                value={mode === "exclusive" ? calculation.grossAmount : calculation.netAmount}
                formatter={(v) => formatNumber(v, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              />
            ) : (
              "—"
            )
          }
        >
          {calculation.ok && (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: "Net Price", value: calculation.netAmount },
                { label: "Total Tax", value: calculation.gstAmount },
                { label: "CGST (50%)", value: calculation.cgstAmount },
                { label: "SGST (50%)", value: calculation.sgstAmount },
              ].map((box) => (
                <div key={box.label} className="rounded-2xl bg-[#F8F6FF] p-3 dark:bg-[#1B1735]">
                  <p className="text-[11px] font-extrabold text-[#746E94] dark:text-[#A9A2CC]">
                    {box.label}
                  </p>
                  <p className="mt-1 text-sm font-black text-[#1E1B3A] tabular-nums dark:text-white">
                    {formatNumber(box.value, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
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
