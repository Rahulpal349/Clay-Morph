"use client";

import { useMemo, useState } from "react";
import { ArrowLeftRight, Ruler } from "lucide-react";
import { calculateLengthConversion } from "@/lib/calculators/length";
import { formatNumber } from "@/lib/format";
import { getToolPreference, setToolPreference } from "@/lib/storage";
import { LENGTH_UNITS } from "@/lib/units";
import { getVisibleError } from "@/lib/validation";
import { useClay } from "@/components/providers/ClayProvider";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { ClayCard } from "@/components/ui/ClayCard";
import { InputField } from "@/components/ui/InputField";
import { ResultCard } from "@/components/ui/ResultCard";
import { UnitSelect } from "@/components/ui/UnitSelect";

const TOOL_PREF_KEY = "length-converter";
const DEFAULT_FROM = "cm";
const DEFAULT_TO = "in";

interface LengthPrefs {
  from: string;
  to: string;
}

const PRESET_PAIRS = [
  { label: "cm → in", from: "cm", to: "in" },
  { label: "m → ft", from: "m", to: "ft" },
  { label: "km → mi", from: "km", to: "mi" },
  { label: "ft → cm", from: "ft", to: "cm" },
];

export default function LengthConverter() {
  const { hydrated } = useClay();
  const [rawValue, setRawValue] = useState("");
  const [unitOverride, setUnitOverride] = useState<LengthPrefs | null>(null);
  const [swapping, setSwapping] = useState(false);

  const savedPrefs = hydrated
    ? getToolPreference<LengthPrefs>(TOOL_PREF_KEY, {
        from: DEFAULT_FROM,
        to: DEFAULT_TO,
      })
    : { from: DEFAULT_FROM, to: DEFAULT_TO };

  const activePrefs = unitOverride ?? savedPrefs;
  const fromUnit = LENGTH_UNITS.some((u) => u.id === activePrefs.from)
    ? activePrefs.from
    : DEFAULT_FROM;
  const toUnit = LENGTH_UNITS.some((u) => u.id === activePrefs.to)
    ? activePrefs.to
    : DEFAULT_TO;

  const updateUnits = (nextFrom: string, nextTo: string) => {
    const next = { from: nextFrom, to: nextTo };
    setUnitOverride(next);
    setToolPreference<LengthPrefs>(TOOL_PREF_KEY, next);
  };

  const handleSwap = () => {
    setSwapping(true);
    updateUnits(toUnit, fromUnit);
    window.setTimeout(() => setSwapping(false), 220);
  };

  const handleReset = () => {
    setRawValue("");
    updateUnits(DEFAULT_FROM, DEFAULT_TO);
  };

  const unitOptions = useMemo(
    () =>
      LENGTH_UNITS.map((u) => ({
        value: u.id,
        label: u.label,
        sublabel: u.symbol,
      })),
    []
  );

  const calculation = useMemo(
    () => calculateLengthConversion(rawValue, fromUnit, toUnit),
    [rawValue, fromUnit, toUnit]
  );

  const result = calculation.ok ? calculation.result : null;

  const copySummary = result
    ? `${formatNumber(result.inputValue)} ${result.fromUnit.symbol} = ${formatNumber(result.convertedValue)} ${result.toUnit.symbol}`
    : "";

  return (
    <div className="grid gap-6 md:grid-cols-12">
      {/* Input Card */}
      <ClayCard className="md:col-span-5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
            Measurement
          </h2>
          <span className="rounded-full bg-[#E4F8EC] px-2.5 py-1 text-[11px] font-extrabold text-[#15803D] dark:bg-[#1D3E2E] dark:text-[#86EFAC]">
            8 units
          </span>
        </div>

        <div className="mt-5 space-y-4">
          <InputField
            label="Value to Convert"
            type="text"
            inputMode="decimal"
            value={rawValue}
            onChange={(e) => setRawValue(e.target.value)}
            placeholder="e.g. 100"
            leftIcon={<Ruler className="h-4 w-4" aria-hidden="true" />}
            unitBadge={fromUnit}
            error={getVisibleError(rawValue, !calculation.ok ? calculation.error : undefined)}
          />

          {/* Quick sample amounts */}
          <div className="flex flex-wrap gap-1.5">
            {["1", "10", "100", "1000"].map((sample) => (
              <button
                key={sample}
                type="button"
                onClick={() => setRawValue(sample)}
                className={`cursor-pointer rounded-full px-3 py-1 text-xs font-extrabold transition-all ${
                  rawValue === sample
                    ? "bg-[#7C5CFC] text-white"
                    : "bg-[#F4F1FF] text-[#5B5579] hover:bg-[#EAE4FF] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
                }`}
              >
                {sample}
              </button>
            ))}
          </div>

          <div className="grid gap-3">
            <UnitSelect
              label="From Unit"
              value={fromUnit}
              options={unitOptions}
              onChange={(e) => updateUnits(e.target.value, toUnit)}
            />

            <div className="flex justify-center">
              <button
                type="button"
                onClick={handleSwap}
                aria-label="Swap from and to units"
                title="Swap units"
                className="clay-circle-btn flex h-10 w-10 cursor-pointer items-center justify-center text-[#7C5CFC] hover:bg-[#F3F0FF] dark:text-[#C4B5FD]"
              >
                <ArrowLeftRight
                  className={`h-4 w-4 transition-transform duration-200 ${
                    swapping ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>

            <UnitSelect
              label="To Unit"
              value={toUnit}
              options={unitOptions}
              onChange={(e) => updateUnits(fromUnit, e.target.value)}
            />
          </div>

          <div className="pt-1">
            <p className="mb-2 text-xs font-extrabold tracking-wide text-[#847FA1] uppercase dark:text-[#9D97C4]">
              Popular pairs
            </p>
            <div className="flex flex-wrap gap-2">
              {PRESET_PAIRS.map((pair) => {
                const active = fromUnit === pair.from && toUnit === pair.to;
                return (
                  <button
                    key={pair.label}
                    type="button"
                    onClick={() => updateUnits(pair.from, pair.to)}
                    className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-extrabold transition-all ${
                      active
                        ? "bg-[#7C5CFC] text-white shadow-[0_6px_14px_-4px_rgba(124,92,252,0.5)]"
                        : "bg-[#F4F1FF] text-[#5B5579] hover:bg-[#EAE4FF] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
                    }`}
                  >
                    {pair.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </ClayCard>

      {/* Result Card */}
      <div className="md:col-span-7">
        <ResultCard
          title="Converted Length"
          hasError={!result}
          emptyMessage={
            rawValue.trim() === ""
              ? "Enter a length value to convert."
              : !calculation.ok
                ? calculation.error
                : "Enter a valid positive number to convert."
          }
          copyText={copySummary}
          shareTitle="Length Conversion on ClayTools"
          onReset={handleReset}
          badge={
            result && (
              <span className="rounded-full bg-[#E4F8EC] px-3 py-1 text-xs font-extrabold text-[#15803D] dark:bg-[#1D3E2E] dark:text-[#86EFAC]">
                1 {result.fromUnit.symbol} = {formatNumber(result.unitRate)}{" "}
                {result.toUnit.symbol}
              </span>
            )
          }
          primaryDisplay={
            result ? (
              <div className="flex flex-wrap items-baseline gap-2.5">
                <AnimatedNumber value={result.convertedValue} />
                <span className="text-xl font-extrabold text-[#6246EA] sm:text-2xl dark:text-[#C4B5FD]">
                  {result.convertedValue === 1
                    ? result.toUnit.label.toLowerCase()
                    : result.toUnit.pluralLabel.toLowerCase()}
                </span>
              </div>
            ) : (
              "—"
            )
          }
          subtitle={
            result && (
              <span>
                {formatNumber(result.inputValue)}{" "}
                {result.fromUnit.pluralLabel.toLowerCase()} equals{" "}
                <strong>
                  {formatNumber(result.convertedValue)} {result.toUnit.symbol}
                </strong>
              </span>
            )
          }
        >
          {result && (
            <div>
              <p className="mb-2.5 text-xs font-extrabold tracking-wider text-[#7D779C] uppercase dark:text-[#A39DC7]">
                All Length Units (click any to select target)
              </p>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {result.allConversions.map(({ unit, value }) => {
                  const isTarget = unit.id === toUnit;
                  return (
                    <button
                      key={unit.id}
                      type="button"
                      onClick={() => updateUnits(fromUnit, unit.id)}
                      className={`cursor-pointer rounded-2xl p-3 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C5CFC] ${
                        isTarget
                          ? "bg-[#ECE8FF] ring-2 ring-[#7C5CFC]/45 dark:bg-[#2E2759] dark:ring-[#A78BFA]/50"
                          : "bg-[#F8F6FF] hover:bg-[#F0ECFF] dark:bg-[#1B1735] dark:hover:bg-[#252047]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-[11px] font-extrabold text-[#746E94] dark:text-[#A9A2CC]">
                          {unit.label}
                        </span>
                        <span className="rounded-md bg-white/80 px-1.5 py-0.5 text-[10px] font-extrabold text-[#6246EA] dark:bg-[#2A244D] dark:text-[#C4B5FD]">
                          {unit.symbol}
                        </span>
                      </div>
                      <p className="mt-1 truncate text-sm font-black text-[#1E1B3A] tabular-nums dark:text-white">
                        {formatNumber(value)}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </ResultCard>
      </div>
    </div>
  );
}
