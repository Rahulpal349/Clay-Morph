"use client";

import { useMemo, useState } from "react";
import { ArrowLeftRight, ChefHat } from "lucide-react";
import {
  COOKING_INGREDIENTS,
  COOKING_UNITS,
  CookingUnitId,
  convertCookingMeasurement,
} from "@/lib/calculators/converters";
import { formatNumber } from "@/lib/format";
import { getVisibleError, validateNumberInput } from "@/lib/validation";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { ClayCard } from "@/components/ui/ClayCard";
import { InputField } from "@/components/ui/InputField";
import { ResultCard } from "@/components/ui/ResultCard";
import { UnitSelect } from "@/components/ui/UnitSelect";

export default function CookingConverter() {
  const [amount, setAmount] = useState("");
  const [ingredient, setIngredient] = useState("flour");
  const [fromUnit, setFromUnit] = useState<CookingUnitId>("cup");
  const [toUnit, setToUnit] = useState<CookingUnitId>("g");

  const parsed = validateNumberInput(amount, { label: "Amount", allowNegative: false });

  const calculation = useMemo(() => {
    if (!parsed.valid || parsed.value === undefined) {
      return { ok: false as const, error: parsed.error ?? "" };
    }
    return convertCookingMeasurement(parsed.value, fromUnit, toUnit, ingredient);
  }, [parsed, fromUnit, toUnit, ingredient]);

  const toMeta = COOKING_UNITS.find((u) => u.id === toUnit)!;

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-4">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Recipe Ingredient &amp; Units
        </h2>

        <UnitSelect
          label="Ingredient (for accurate grams)"
          value={ingredient}
          options={COOKING_INGREDIENTS.map((ing) => ({
            value: ing.id,
            label: ing.label,
            sublabel: `${Math.round(ing.gramsPerCup)} g/cup`,
          }))}
          onChange={(e) => setIngredient(e.target.value)}
        />

        <InputField
          label="Quantity"
          type="text"
          inputMode="decimal"
          value={amount}
          placeholder="e.g. 1"
          onChange={(e) => setAmount(e.target.value)}
          leftIcon={<ChefHat className="h-4 w-4" aria-hidden="true" />}
          error={getVisibleError(amount, !parsed.valid ? parsed.error : undefined)}
        />

        <UnitSelect
          label="From Unit"
          value={fromUnit}
          options={COOKING_UNITS.map((u) => ({
            value: u.id,
            label: u.label,
            sublabel: u.symbol,
          }))}
          onChange={(e) => setFromUnit(e.target.value as CookingUnitId)}
        />

        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => {
              setFromUnit(toUnit);
              setToUnit(fromUnit);
            }}
            aria-label="Swap cooking units"
            className="clay-circle-btn flex h-10 w-10 cursor-pointer items-center justify-center text-[#7C5CFC]"
          >
            <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <UnitSelect
          label="To Unit"
          value={toUnit}
          options={COOKING_UNITS.map((u) => ({
            value: u.id,
            label: u.label,
            sublabel: u.symbol,
          }))}
          onChange={(e) => setToUnit(e.target.value as CookingUnitId)}
        />
      </ClayCard>

      <div className="md:col-span-7">
        <ResultCard
          title="Kitchen Conversion"
          hasError={!calculation.ok}
          emptyMessage={
            amount.trim() === ""
              ? "Enter an ingredient quantity to convert across kitchen units."
              : (!calculation.ok ? calculation.error : "")
          }
          copyText={
            calculation.ok
              ? `${amount} ${fromUnit} (${ingredient}) = ${formatNumber(calculation.converted)} ${toMeta.symbol}`
              : ""
          }
          onReset={() => {
            setAmount("");
            setIngredient("flour");
            setFromUnit("cup");
            setToUnit("g");
          }}
          primaryDisplay={
            calculation.ok ? (
              <div className="flex items-baseline gap-2.5">
                <AnimatedNumber value={calculation.converted} />
                <span className="text-xl font-extrabold text-[#6246EA] dark:text-[#C4B5FD]">
                  {toMeta.symbol}
                </span>
              </div>
            ) : (
              "—"
            )
          }
        >
          {calculation.ok && (
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {calculation.all.map(({ unit, value }) => (
                <button
                  key={unit.id}
                  type="button"
                  onClick={() => setToUnit(unit.id)}
                  className={`cursor-pointer rounded-2xl p-3 text-left transition-all ${
                    unit.id === toUnit
                      ? "bg-[#ECE8FF] ring-2 ring-[#7C5CFC]/45 dark:bg-[#2E2759]"
                      : "bg-[#F8F6FF] hover:bg-[#F0ECFF] dark:bg-[#1B1735]"
                  }`}
                >
                  <span className="text-[11px] font-extrabold text-[#746E94] dark:text-[#A9A2CC]">
                    {unit.label}
                  </span>
                  <p className="mt-1 text-sm font-black text-[#1E1B3A] tabular-nums dark:text-white">
                    {formatNumber(value, { maximumFractionDigits: 2 })} {unit.symbol}
                  </p>
                </button>
              ))}
            </div>
          )}
        </ResultCard>
      </div>
    </div>
  );
}
