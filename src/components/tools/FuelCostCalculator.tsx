"use client";

import { useMemo, useState } from "react";
import { Fuel } from "lucide-react";
import { calculateFuelCost } from "@/lib/calculators/finance";
import { formatNumber } from "@/lib/format";
import { getVisibleError, validateNumberInput } from "@/lib/validation";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { ClayCard } from "@/components/ui/ClayCard";
import { InputField } from "@/components/ui/InputField";
import { ResultCard } from "@/components/ui/ResultCard";
import { UnitSelect } from "@/components/ui/UnitSelect";

export default function FuelCostCalculator() {
  const [distance, setDistance] = useState("");
  const [distanceUnit, setDistanceUnit] = useState<"km" | "mi">("km");
  const [efficiency, setEfficiency] = useState("");
  const [efficiencyMode, setEfficiencyMode] = useState<"km-per-l" | "l-per-100km" | "mpg">("km-per-l");
  const [price, setPrice] = useState("");

  const cDist = validateNumberInput(distance, { label: "Distance", allowNegative: false });
  const cEff = validateNumberInput(efficiency, { label: "Fuel Efficiency", allowNegative: false, allowZero: false });
  const cPrice = validateNumberInput(price, { label: "Fuel Price", allowNegative: false });
  const isEmpty = distance.trim() === "" || efficiency.trim() === "" || price.trim() === "";

  const calculation = useMemo(() => {
    if (!cDist.valid || cDist.value === undefined) return { ok: false as const, error: cDist.error ?? "" };
    if (!cEff.valid || cEff.value === undefined) return { ok: false as const, error: cEff.error ?? "" };
    if (!cPrice.valid || cPrice.value === undefined) return { ok: false as const, error: cPrice.error ?? "" };
    return calculateFuelCost(cDist.value, distanceUnit, cEff.value, efficiencyMode, cPrice.value);
  }, [cDist, distanceUnit, cEff, efficiencyMode, cPrice]);

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-6 space-y-4">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Trip &amp; Efficiency
        </h2>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-12">
          <div className="sm:col-span-8">
            <InputField
              label="Trip Distance"
              type="text"
              inputMode="decimal"
              value={distance}
              placeholder="e.g. 350"
              onChange={(e) => setDistance(e.target.value)}
              leftIcon={<Fuel className="h-4 w-4" aria-hidden="true" />}
              error={getVisibleError(distance, !cDist.valid ? cDist.error : undefined)}
            />
          </div>
          <div className="sm:col-span-4">
            <UnitSelect
              label="Unit"
              value={distanceUnit}
              options={[
                { value: "km", label: "km" },
                { value: "mi", label: "miles" },
              ]}
              onChange={(e) => setDistanceUnit(e.target.value as "km" | "mi")}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <InputField
            label="Efficiency"
            type="text"
            inputMode="decimal"
            value={efficiency}
            placeholder="e.g. 15"
            onChange={(e) => setEfficiency(e.target.value)}
            error={getVisibleError(efficiency, !cEff.valid ? cEff.error : undefined)}
          />
          <UnitSelect
            label="Metric"
            value={efficiencyMode}
            options={[
              { value: "km-per-l", label: "km / L" },
              { value: "l-per-100km", label: "L / 100 km" },
              { value: "mpg", label: "MPG (US)" },
            ]}
            onChange={(e) =>
              setEfficiencyMode(e.target.value as "km-per-l" | "l-per-100km" | "mpg")
            }
          />
        </div>

        <InputField
          label={efficiencyMode === "mpg" ? "Fuel Price per Gallon" : "Fuel Price per Liter"}
          type="text"
          inputMode="decimal"
          value={price}
          placeholder="e.g. 1.65"
          onChange={(e) => setPrice(e.target.value)}
          error={getVisibleError(price, !cPrice.valid ? cPrice.error : undefined)}
        />
      </ClayCard>

      <div className="md:col-span-6">
        <ResultCard
          title="Estimated Trip Fuel Cost"
          hasError={!calculation.ok}
          emptyMessage={
            isEmpty
              ? "Enter distance, vehicle efficiency, and fuel price."
              : (!calculation.ok ? calculation.error : "")
          }
          copyText={
            calculation.ok
              ? `Fuel Cost: ${formatNumber(calculation.totalCost, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} | Fuel Needed: ${formatNumber(calculation.fuelNeededLiters, { maximumFractionDigits: 2 })} L (${formatNumber(calculation.fuelNeededGallons, { maximumFractionDigits: 2 })} gal)`
              : ""
          }
          onReset={() => {
            setDistance("");
            setDistanceUnit("km");
            setEfficiency("");
            setEfficiencyMode("km-per-l");
            setPrice("");
          }}
          primaryDisplay={
            calculation.ok ? (
              <AnimatedNumber
                value={calculation.totalCost}
                formatter={(v) => formatNumber(v, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              />
            ) : (
              "—"
            )
          }
          subtitle={
            calculation.ok && (
              <span>
                Fuel required:{" "}
                <strong>{formatNumber(calculation.fuelNeededLiters, { maximumFractionDigits: 2 })} L</strong>{" "}
                ({formatNumber(calculation.fuelNeededGallons, { maximumFractionDigits: 2 })} gal) •{" "}
                {formatNumber(calculation.costPerDistanceUnit, { minimumFractionDigits: 2, maximumFractionDigits: 3 })} / {distanceUnit}
              </span>
            )
          }
        />
      </div>
    </div>
  );
}
