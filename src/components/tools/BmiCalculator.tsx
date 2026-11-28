"use client";

import { useMemo, useState } from "react";
import { Activity, Scale, Ruler } from "lucide-react";
import {
  BmiUnitMode,
  calculateBmiImperial,
  calculateBmiMetric,
} from "@/lib/calculators/bmi";
import { formatNumber } from "@/lib/format";
import { useClay } from "@/components/providers/ClayProvider";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { ClayCard } from "@/components/ui/ClayCard";
import { InputField } from "@/components/ui/InputField";
import { ResultCard } from "@/components/ui/ResultCard";

const DEFAULT_METRIC = { heightCm: "175", weightKg: "70" };
const DEFAULT_IMPERIAL = { feet: "5", inches: "9", weightLbs: "154" };

export default function BmiCalculator() {
  const { unitSystem, setUnitSystem, hydrated } = useClay();
  const mode: BmiUnitMode = hydrated ? unitSystem : "metric";

  const [heightCm, setHeightCm] = useState(DEFAULT_METRIC.heightCm);
  const [weightKg, setWeightKg] = useState(DEFAULT_METRIC.weightKg);

  const [feet, setFeet] = useState(DEFAULT_IMPERIAL.feet);
  const [inches, setInches] = useState(DEFAULT_IMPERIAL.inches);
  const [weightLbs, setWeightLbs] = useState(DEFAULT_IMPERIAL.weightLbs);

  const handleReset = () => {
    if (mode === "metric") {
      setHeightCm(DEFAULT_METRIC.heightCm);
      setWeightKg(DEFAULT_METRIC.weightKg);
    } else {
      setFeet(DEFAULT_IMPERIAL.feet);
      setInches(DEFAULT_IMPERIAL.inches);
      setWeightLbs(DEFAULT_IMPERIAL.weightLbs);
    }
  };

  const calculation = useMemo(() => {
    if (mode === "metric") {
      return calculateBmiMetric(heightCm, weightKg);
    }
    return calculateBmiImperial(feet, inches, weightLbs);
  }, [mode, heightCm, weightKg, feet, inches, weightLbs]);

  const result = calculation.ok ? calculation.result : null;

  const copySummary = result
    ? `BMI: ${result.bmi.toFixed(1)} (${result.category.label}) • Healthy weight range: ${
        mode === "metric"
          ? `${result.healthyWeightRangeKg.min}–${result.healthyWeightRangeKg.max} kg`
          : `${result.healthyWeightRangeLbs.min}–${result.healthyWeightRangeLbs.max} lbs`
      }`
    : "";

  return (
    <div className="grid gap-6 md:grid-cols-12">
      {/* Input Card */}
      <ClayCard className="md:col-span-5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
            Body Metrics
          </h2>

          {/* Metric / Imperial pill switcher */}
          <div
            role="group"
            aria-label="Unit system"
            className="inline-flex rounded-full bg-[#F3F0FF] p-1 dark:bg-[#1B1736]"
          >
            {(["metric", "imperial"] as const).map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setUnitSystem(item)}
                className={`cursor-pointer rounded-full px-3 py-1 text-xs font-extrabold capitalize transition-all ${
                  mode === item
                    ? "bg-[#7C5CFC] text-white shadow-[0_4px_12px_-4px_rgba(124,92,252,0.6)]"
                    : "text-[#6D688A] hover:text-[#1E1B3A] dark:text-[#A8A2CA] dark:hover:text-white"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {mode === "metric" ? (
          <div className="mt-5 space-y-4">
            <InputField
              label="Height"
              type="text"
              inputMode="decimal"
              value={heightCm}
              onChange={(e) => setHeightCm(e.target.value)}
              placeholder="175"
              unitBadge="cm"
              leftIcon={<Ruler className="h-4 w-4" aria-hidden="true" />}
              error={
                !calculation.ok && calculation.field === "height"
                  ? calculation.error
                  : undefined
              }
            />

            <InputField
              label="Weight"
              type="text"
              inputMode="decimal"
              value={weightKg}
              onChange={(e) => setWeightKg(e.target.value)}
              placeholder="70"
              unitBadge="kg"
              leftIcon={<Scale className="h-4 w-4" aria-hidden="true" />}
              error={
                !calculation.ok && calculation.field === "weight"
                  ? calculation.error
                  : undefined
              }
            />
          </div>
        ) : (
          <div className="mt-5 space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <InputField
                label="Height (ft)"
                type="text"
                inputMode="numeric"
                value={feet}
                onChange={(e) => setFeet(e.target.value)}
                placeholder="5"
                unitBadge="ft"
                error={
                  !calculation.ok && calculation.field === "feet"
                    ? calculation.error
                    : undefined
                }
              />
              <InputField
                label="Inches"
                type="text"
                inputMode="decimal"
                value={inches}
                onChange={(e) => setInches(e.target.value)}
                placeholder="9"
                unitBadge="in"
                error={
                  !calculation.ok && calculation.field === "inches"
                    ? calculation.error
                    : undefined
                }
              />
            </div>

            <InputField
              label="Weight"
              type="text"
              inputMode="decimal"
              value={weightLbs}
              onChange={(e) => setWeightLbs(e.target.value)}
              placeholder="154"
              unitBadge="lbs"
              leftIcon={<Scale className="h-4 w-4" aria-hidden="true" />}
              error={
                !calculation.ok && calculation.field === "weight"
                  ? calculation.error
                  : undefined
              }
            />
          </div>
        )}

        <p className="mt-5 rounded-2xl bg-[#FAF8FF] p-3.5 text-xs leading-relaxed font-semibold text-[#6F6B8A] dark:bg-[#1B1735] dark:text-[#A9A2CC]">
          Standard adult WHO BMI screening scale (ages 20+). Muscle mass, age,
          and bone density are not factored into BMI alone.
        </p>
      </ClayCard>

      {/* Result Card */}
      <div className="md:col-span-7">
        <ResultCard
          title="Your Body Mass Index"
          hasError={!result}
          emptyMessage={
            !calculation.ok
              ? calculation.error
              : "Enter your height and weight to view your BMI."
          }
          copyText={copySummary}
          shareTitle="BMI Calculation on ClayTools"
          onReset={handleReset}
          badge={
            result && (
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold ${result.category.badgeBg} ${result.category.badgeText}`}
              >
                <Activity className="h-3.5 w-3.5" aria-hidden="true" />
                {result.category.label}
              </span>
            )
          }
          primaryDisplay={
            result ? (
              <div className="flex items-baseline gap-3">
                <AnimatedNumber
                  value={result.bmi}
                  formatter={(v) => v.toFixed(1)}
                />
                <span className="text-lg font-extrabold text-[#6246EA] sm:text-xl dark:text-[#C4B5FD]">
                  BMI
                </span>
              </div>
            ) : (
              "—"
            )
          }
          subtitle={result && <span>{result.category.description}</span>}
        >
          {result && (
            <div className="space-y-4">
              {/* Visual Pastel WHO Scale Gauge */}
              <div className="rounded-2xl bg-[#F8F6FF] p-4 dark:bg-[#1B1735]">
                <div className="mb-2 flex items-center justify-between text-[11px] font-extrabold text-[#746E94] dark:text-[#A9A2CC]">
                  <span>12</span>
                  <span>18.5</span>
                  <span>25.0</span>
                  <span>30.0</span>
                  <span>40+</span>
                </div>

                <div className="relative h-4 w-full overflow-hidden rounded-full bg-white/80 shadow-inner dark:bg-[#2A244D]">
                  <div className="flex h-full w-full">
                    <div
                      className="h-full bg-[#7DD3FC]"
                      style={{ width: "23.2%" }}
                    />
                    <div
                      className="h-full bg-[#4ADE80]"
                      style={{ width: "23.2%" }}
                    />
                    <div
                      className="h-full bg-[#FBBF24]"
                      style={{ width: "17.9%" }}
                    />
                    <div
                      className="h-full bg-[#FB7185]"
                      style={{ width: "35.7%" }}
                    />
                  </div>
                </div>

                {/* Sliding pointer */}
                <div className="relative mt-1 h-4">
                  <div
                    className="absolute top-0 -translate-x-1/2 transition-all duration-300"
                    style={{ left: `${result.gaugePercent}%` }}
                  >
                    <span className="block h-3.5 w-3.5 rounded-full border-2 border-[#7C5CFC] bg-white shadow-md" />
                  </div>
                </div>

                <div className="mt-1 grid grid-cols-4 gap-1 text-center text-[10px] font-extrabold text-[#746E94] dark:text-[#A9A2CC]">
                  <span>Under</span>
                  <span>Normal</span>
                  <span>Over</span>
                  <span>Obese</span>
                </div>
              </div>

              {/* Supporting Health Range Tiles */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl bg-[#E8FAEF] p-4 dark:bg-[#193528]">
                  <p className="text-xs font-extrabold text-[#15803D] dark:text-[#86EFAC]">
                    Healthy Weight Range
                  </p>
                  <p className="mt-1 text-lg font-black text-[#1E1B3A] tabular-nums dark:text-white">
                    {mode === "metric"
                      ? `${formatNumber(result.healthyWeightRangeKg.min, { maximumFractionDigits: 1 })} – ${formatNumber(result.healthyWeightRangeKg.max, { maximumFractionDigits: 1 })} kg`
                      : `${formatNumber(result.healthyWeightRangeLbs.min, { maximumFractionDigits: 1 })} – ${formatNumber(result.healthyWeightRangeLbs.max, { maximumFractionDigits: 1 })} lbs`}
                  </p>
                  <p className="mt-0.5 text-[11px] font-bold text-[#4D7C5F] dark:text-[#A7F3D0]">
                    {mode === "metric"
                      ? `${result.healthyWeightRangeLbs.min} – ${result.healthyWeightRangeLbs.max} lbs`
                      : `${result.healthyWeightRangeKg.min} – ${result.healthyWeightRangeKg.max} kg`}
                  </p>
                </div>

                <div className="rounded-2xl bg-[#F3F0FF] p-4 dark:bg-[#26204A]">
                  <p className="text-xs font-extrabold text-[#6246EA] dark:text-[#C4B5FD]">
                    BMI Prime
                  </p>
                  <p className="mt-1 text-lg font-black text-[#1E1B3A] tabular-nums dark:text-white">
                    {result.bmiPrime.toFixed(2)}
                  </p>
                  <p className="mt-0.5 text-[11px] font-bold text-[#6F6B8A] dark:text-[#A9A2CC]">
                    {result.bmiPrime < 0.74
                      ? "Below 0.74 (Underweight band)"
                      : result.bmiPrime < 1
                        ? "0.74 – 0.99 (Optimal band)"
                        : `${Math.round((result.bmiPrime - 1) * 100)}% above 25.0 threshold`}
                  </p>
                </div>
              </div>
            </div>
          )}
        </ResultCard>
      </div>
    </div>
  );
}
