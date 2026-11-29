"use client";

import { useMemo, useState } from "react";
import { Tag } from "lucide-react";
import { calculateDiscount } from "@/lib/calculators/finance";
import { formatNumber } from "@/lib/format";
import { getVisibleError, validateNumberInput } from "@/lib/validation";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { ClayCard } from "@/components/ui/ClayCard";
import { InputField } from "@/components/ui/InputField";
import { ResultCard } from "@/components/ui/ResultCard";

export default function DiscountCalculator() {
  const [price, setPrice] = useState("");
  const [discount, setDiscount] = useState("");
  const [extraDiscount, setExtraDiscount] = useState("");
  const [tax, setTax] = useState("");

  const cPrice = validateNumberInput(price, { label: "Original Price", allowNegative: false });
  const cDisc = validateNumberInput(discount, { label: "Discount %", min: 0, max: 100 });
  const cExtra = validateNumberInput(extraDiscount || "0", { label: "Extra Discount %", required: false, min: 0, max: 100 });
  const cTax = validateNumberInput(tax || "0", { label: "Sales Tax %", required: false, min: 0, max: 100 });
  const isEmpty = price.trim() === "" || discount.trim() === "";

  const calculation = useMemo(() => {
    if (!cPrice.valid || cPrice.value === undefined) return { ok: false as const, error: cPrice.error ?? "" };
    if (!cDisc.valid || cDisc.value === undefined) return { ok: false as const, error: cDisc.error ?? "" };
    if (!cExtra.valid) return { ok: false as const, error: cExtra.error ?? "" };
    if (!cTax.valid) return { ok: false as const, error: cTax.error ?? "" };
    return calculateDiscount(cPrice.value, cDisc.value, cExtra.value ?? 0, cTax.value ?? 0);
  }, [cPrice, cDisc, cExtra, cTax]);

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-6 space-y-4">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Price &amp; Discounts
        </h2>
        <InputField
          label="Original Price"
          type="text"
          inputMode="decimal"
          value={price}
          placeholder="e.g. 149.99"
          onChange={(e) => setPrice(e.target.value)}
          leftIcon={<Tag className="h-4 w-4" aria-hidden="true" />}
          error={getVisibleError(price, !cPrice.valid ? cPrice.error : undefined)}
        />
        <InputField
          label="Primary Discount (%)"
          type="text"
          inputMode="decimal"
          value={discount}
          placeholder="e.g. 25"
          onChange={(e) => setDiscount(e.target.value)}
          unitBadge="%"
          error={getVisibleError(discount, !cDisc.valid ? cDisc.error : undefined)}
        />
        <div className="grid grid-cols-2 gap-3">
          <InputField
            label="Extra Discount (%)"
            type="text"
            inputMode="decimal"
            value={extraDiscount}
            placeholder="0"
            onChange={(e) => setExtraDiscount(e.target.value)}
            unitBadge="%"
            error={getVisibleError(extraDiscount, !cExtra.valid ? cExtra.error : undefined)}
          />
          <InputField
            label="Sales Tax (%)"
            type="text"
            inputMode="decimal"
            value={tax}
            placeholder="0"
            onChange={(e) => setTax(e.target.value)}
            unitBadge="%"
            error={getVisibleError(tax, !cTax.valid ? cTax.error : undefined)}
          />
        </div>
      </ClayCard>

      <div className="md:col-span-6">
        <ResultCard
          title="Final Sale Price"
          hasError={!calculation.ok}
          emptyMessage={
            isEmpty
              ? "Enter an original price and discount percentage."
              : (!calculation.ok ? calculation.error : "")
          }
          copyText={
            calculation.ok
              ? `Final Price: ${formatNumber(calculation.finalPrice, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} | You Save: ${formatNumber(calculation.totalSavings, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} (${calculation.effectiveDiscountPercent.toFixed(1)}% off)`
              : ""
          }
          onReset={() => {
            setPrice("");
            setDiscount("");
            setExtraDiscount("");
            setTax("");
          }}
          badge={
            calculation.ok && (
              <span className="rounded-full bg-[#E4F8EC] px-3 py-1 text-xs font-extrabold text-[#15803D] dark:bg-[#1D3E2E] dark:text-[#86EFAC]">
                {calculation.effectiveDiscountPercent.toFixed(1)}% total off
              </span>
            )
          }
          primaryDisplay={
            calculation.ok ? (
              <AnimatedNumber
                value={calculation.finalPrice}
                formatter={(v) => formatNumber(v, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              />
            ) : (
              "—"
            )
          }
          subtitle={
            calculation.ok && (
              <span>
                You save{" "}
                <strong className="text-[#15803D] dark:text-[#86EFAC]">
                  {formatNumber(calculation.totalSavings, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </strong>
                {calculation.taxAmount > 0 &&
                  ` (includes ${formatNumber(calculation.taxAmount, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} tax)`}
              </span>
            )
          }
        />
      </div>
    </div>
  );
}
