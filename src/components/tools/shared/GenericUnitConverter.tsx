"use client";

import { useMemo, useState } from "react";
import { ArrowLeftRight, Gauge } from "lucide-react";
import { UNIT_GROUPS, convertLinearUnit, convertToAllUnits } from "@/lib/units";
import { formatNumber } from "@/lib/format";
import { getToolPreference, setToolPreference } from "@/lib/storage";
import { validateNumberInput, getVisibleError } from "@/lib/validation";
import { useClay } from "@/components/providers/ClayProvider";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { ClayCard } from "@/components/ui/ClayCard";
import { InputField } from "@/components/ui/InputField";
import { ResultCard } from "@/components/ui/ResultCard";
import { UnitSelect } from "@/components/ui/UnitSelect";

interface GenericUnitConverterProps {
  groupId: string;
  prefKey: string;
  title?: string;
  badgeColorClass?: string;
  defaultValue?: string;
  defaultFrom: string;
  defaultTo: string;
  samples?: string[];
  presets?: Array<{ label: string; from: string; to: string }>;
}

interface UnitPrefs {
  from: string;
  to: string;
}

export function GenericUnitConverter({
  groupId,
  prefKey,
  title = "Measurement",
  badgeColorClass = "bg-[#E4F8EC] text-[#15803D] dark:bg-[#1D3E2E] dark:text-[#86EFAC]",
  defaultValue = "",
  defaultFrom,
  defaultTo,
  samples = ["1", "10", "50", "100"],
  presets = [],
}: GenericUnitConverterProps) {
  const { hydrated } = useClay();
  const group = UNIT_GROUPS[groupId];

  const [rawValue, setRawValue] = useState("");
  const [unitOverride, setUnitOverride] = useState<UnitPrefs | null>(null);
  const [swapping, setSwapping] = useState(false);

  const savedPrefs = hydrated
    ? getToolPreference<UnitPrefs>(prefKey, {
        from: defaultFrom,
        to: defaultTo,
      })
    : { from: defaultFrom, to: defaultTo };

  const activePrefs = unitOverride ?? savedPrefs;
  const fromUnitId = group.units.some((u) => u.id === activePrefs.from)
    ? activePrefs.from
    : defaultFrom;
  const toUnitId = group.units.some((u) => u.id === activePrefs.to)
    ? activePrefs.to
    : defaultTo;

  const updateUnits = (nextFrom: string, nextTo: string) => {
    const next = { from: nextFrom, to: nextTo };
    setUnitOverride(next);
    setToolPreference<UnitPrefs>(prefKey, next);
  };

  const handleSwap = () => {
    setSwapping(true);
    updateUnits(toUnitId, fromUnitId);
    window.setTimeout(() => setSwapping(false), 220);
  };

  const handleReset = () => {
    setRawValue("");
    updateUnits(defaultFrom, defaultTo);
  };

  const unitOptions = useMemo(
    () =>
      group.units.map((u) => ({
        value: u.id,
        label: u.label,
        sublabel: u.symbol,
      })),
    [group.units]
  );

  const parsed = useMemo(
    () =>
      validateNumberInput(rawValue, {
        label: group.name,
        required: true,
        allowNegative: false,
        allowZero: true,
        max: 1e15,
      }),
    [rawValue, group.name]
  );

  const fromUnit = group.units.find((u) => u.id === fromUnitId) ?? group.units[0];
  const toUnit = group.units.find((u) => u.id === toUnitId) ?? group.units[1] ?? group.units[0];

  const convertedValue =
    parsed.valid && parsed.value !== undefined
      ? convertLinearUnit(parsed.value, fromUnit.id, toUnit.id, group.units)
      : NaN;

  const unitRate = convertLinearUnit(1, fromUnit.id, toUnit.id, group.units);

  const allConversions =
    parsed.valid && parsed.value !== undefined
      ? convertToAllUnits(parsed.value, fromUnit.id, group.units)
      : [];

  const hasError = !parsed.valid || parsed.value === undefined;
  const copySummary = !hasError
    ? `${formatNumber(parsed.value!)} ${fromUnit.symbol} = ${formatNumber(convertedValue)} ${toUnit.symbol}`
    : "";

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
            {title}
          </h2>
          <span
            className={`rounded-full px-2.5 py-1 text-[11px] font-extrabold ${badgeColorClass}`}
          >
            {group.units.length} units
          </span>
        </div>

        <div className="mt-5 space-y-4">
          <InputField
            label={`Value (${fromUnit.symbol})`}
            type="text"
            inputMode="decimal"
            value={rawValue}
            onChange={(e) => setRawValue(e.target.value)}
            placeholder={defaultValue ? `e.g. ${defaultValue}` : "Enter value"}
            leftIcon={<Gauge className="h-4 w-4" aria-hidden="true" />}
            unitBadge={fromUnit.symbol}
            error={getVisibleError(rawValue, !parsed.valid ? parsed.error : undefined)}
          />

          <div className="flex flex-wrap gap-1.5">
            {samples.map((sample) => (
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
              value={fromUnit.id}
              options={unitOptions}
              onChange={(e) => updateUnits(e.target.value, toUnit.id)}
            />

            <div className="flex justify-center">
              <button
                type="button"
                onClick={handleSwap}
                aria-label="Swap from and to units"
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
              value={toUnit.id}
              options={unitOptions}
              onChange={(e) => updateUnits(fromUnit.id, e.target.value)}
            />
          </div>

          {presets.length > 0 && (
            <div className="pt-1">
              <p className="mb-2 text-xs font-extrabold tracking-wide text-[#847FA1] uppercase dark:text-[#9D97C4]">
                Quick pairs
              </p>
              <div className="flex flex-wrap gap-2">
                {presets.map((pair) => {
                  const active = fromUnit.id === pair.from && toUnit.id === pair.to;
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
          )}
        </div>
      </ClayCard>

      <div className="md:col-span-7">
        <ResultCard
          title={`Converted ${group.name}`}
          hasError={hasError}
          emptyMessage={
            rawValue.trim() === ""
              ? `Enter a ${group.name.toLowerCase()} value to convert.`
              : (parsed.error ?? "Enter a valid number to convert.")
          }
          copyText={copySummary}
          shareTitle={`${group.name} Converter on ClayTools`}
          onReset={handleReset}
          badge={
            !hasError && (
              <span className={`rounded-full px-3 py-1 text-xs font-extrabold ${badgeColorClass}`}>
                1 {fromUnit.symbol} = {formatNumber(unitRate)} {toUnit.symbol}
              </span>
            )
          }
          primaryDisplay={
            !hasError ? (
              <div className="flex flex-wrap items-baseline gap-2.5">
                <AnimatedNumber value={convertedValue} />
                <span className="text-xl font-extrabold text-[#6246EA] sm:text-2xl dark:text-[#C4B5FD]">
                  {toUnit.symbol}
                </span>
              </div>
            ) : (
              "—"
            )
          }
          subtitle={
            !hasError && (
              <span>
                {formatNumber(parsed.value!)} {fromUnit.pluralLabel.toLowerCase()} ={" "}
                <strong>
                  {formatNumber(convertedValue)} {toUnit.pluralLabel.toLowerCase()}
                </strong>
              </span>
            )
          }
        >
          {!hasError && (
            <div>
              <p className="mb-2.5 text-xs font-extrabold tracking-wider text-[#7D779C] uppercase dark:text-[#A39DC7]">
                All {group.name} Units (click any to select target)
              </p>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {allConversions.map(({ unit, value }) => {
                  const isTarget = unit.id === toUnit.id;
                  return (
                    <button
                      key={unit.id}
                      type="button"
                      onClick={() => updateUnits(fromUnit.id, unit.id)}
                      className={`cursor-pointer rounded-2xl p-3 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C5CFC] ${
                        isTarget
                          ? "bg-[#ECE8FF] ring-2 ring-[#7C5CFC]/45 dark:bg-[#2E2759] dark:ring-[#A78BFA]/50"
                          : "bg-[#F8F6FF] hover:bg-[#F0ECFF] dark:bg-[#1B1735] dark:hover:bg-[#252047]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="truncate text-[11px] font-extrabold text-[#746E94] dark:text-[#A9A2CC]">
                          {unit.label}
                        </span>
                        <span className="shrink-0 rounded-md bg-white/80 px-1.5 py-0.5 text-[10px] font-extrabold text-[#6246EA] dark:bg-[#2A244D] dark:text-[#C4B5FD]">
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
