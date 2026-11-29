"use client";

import { useMemo, useState } from "react";
import { ArrowLeftRight, Thermometer } from "lucide-react";
import {
  TEMPERATURE_UNITS,
  TempUnit,
  convertTemperature,
} from "@/lib/calculators/converters";
import { formatNumber } from "@/lib/format";
import { getVisibleError, validateNumberInput } from "@/lib/validation";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { ClayCard } from "@/components/ui/ClayCard";
import { InputField } from "@/components/ui/InputField";
import { ResultCard } from "@/components/ui/ResultCard";
import { UnitSelect } from "@/components/ui/UnitSelect";

export default function TemperatureConverter() {
  const [rawVal, setRawVal] = useState("");
  const [from, setFrom] = useState<TempUnit>("c");
  const [to, setTo] = useState<TempUnit>("f");

  const parsed = validateNumberInput(rawVal, { label: "Temperature" });
  const calculation = useMemo(() => {
    if (!parsed.valid || parsed.value === undefined) {
      return { ok: false as const, error: parsed.error ?? "" };
    }
    return convertTemperature(parsed.value, from, to);
  }, [parsed, from, to]);

  const fromMeta = TEMPERATURE_UNITS.find((u) => u.id === from)!;
  const toMeta = TEMPERATURE_UNITS.find((u) => u.id === to)!;

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-4">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Temperature
        </h2>
        <InputField
          label="Value"
          type="text"
          inputMode="decimal"
          value={rawVal}
          placeholder="e.g. 25"
          onChange={(e) => setRawVal(e.target.value)}
          leftIcon={<Thermometer className="h-4 w-4" aria-hidden="true" />}
          unitBadge={fromMeta.symbol}
          error={getVisibleError(rawVal, !parsed.valid ? parsed.error : undefined)}
        />

        <div className="flex flex-wrap gap-1.5">
          {["0", "25", "37", "100", "-40"].map((sample) => (
            <button
              key={sample}
              type="button"
              onClick={() => setRawVal(sample)}
              className="cursor-pointer rounded-full bg-[#F4F1FF] px-3 py-1 text-xs font-extrabold text-[#5B5579] hover:bg-[#EAE4FF] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
            >
              {sample}°
            </button>
          ))}
        </div>

        <UnitSelect
          label="From Scale"
          value={from}
          options={TEMPERATURE_UNITS.map((u) => ({
            value: u.id,
            label: u.label,
            sublabel: u.symbol,
          }))}
          onChange={(e) => setFrom(e.target.value as TempUnit)}
        />

        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => {
              setFrom(to);
              setTo(from);
            }}
            aria-label="Swap scales"
            className="clay-circle-btn flex h-10 w-10 cursor-pointer items-center justify-center text-[#7C5CFC]"
          >
            <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <UnitSelect
          label="To Scale"
          value={to}
          options={TEMPERATURE_UNITS.map((u) => ({
            value: u.id,
            label: u.label,
            sublabel: u.symbol,
          }))}
          onChange={(e) => setTo(e.target.value as TempUnit)}
        />
      </ClayCard>

      <div className="md:col-span-7">
        <ResultCard
          title="Converted Temperature"
          hasError={!calculation.ok}
          emptyMessage={
            rawVal.trim() === ""
              ? "Enter a temperature value to convert across scales."
              : (!calculation.ok ? calculation.error : "")
          }
          copyText={
            calculation.ok
              ? `${rawVal} ${fromMeta.symbol} = ${formatNumber(calculation.converted)} ${toMeta.symbol}`
              : ""
          }
          onReset={() => {
            setRawVal("");
            setFrom("c");
            setTo("f");
          }}
          badge={
            calculation.ok && calculation.belowAbsoluteZero ? (
              <span className="rounded-full bg-[#FFE8F0] px-3 py-1 text-xs font-extrabold text-[#BE185D] dark:bg-[#462134] dark:text-[#F9A8D4]">
                Below absolute zero (0 K)
              </span>
            ) : (
              <span className="rounded-full bg-[#E4F8EC] px-3 py-1 text-xs font-extrabold text-[#15803D] dark:bg-[#1D3E2E] dark:text-[#86EFAC]">
                Exact affine scale
              </span>
            )
          }
          primaryDisplay={
            calculation.ok ? (
              <div className="flex items-baseline gap-2">
                <AnimatedNumber value={calculation.converted} />
                <span className="text-2xl font-extrabold text-[#6246EA] dark:text-[#C4B5FD]">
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
              {TEMPERATURE_UNITS.map((unit) => (
                <button
                  key={unit.id}
                  type="button"
                  onClick={() => setTo(unit.id)}
                  className={`cursor-pointer rounded-2xl p-3 text-left transition-all ${
                    unit.id === to
                      ? "bg-[#ECE8FF] ring-2 ring-[#7C5CFC]/45 dark:bg-[#2E2759]"
                      : "bg-[#F8F6FF] hover:bg-[#F0ECFF] dark:bg-[#1B1735]"
                  }`}
                >
                  <span className="text-[11px] font-extrabold text-[#746E94] dark:text-[#A9A2CC]">
                    {unit.label}
                  </span>
                  <p className="mt-1 text-sm font-black text-[#1E1B3A] tabular-nums dark:text-white">
                    {formatNumber(calculation.all[unit.id], { maximumFractionDigits: 4 })}{" "}
                    {unit.symbol}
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
