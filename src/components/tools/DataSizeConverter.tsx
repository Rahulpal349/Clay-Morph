"use client";

import { useMemo, useState } from "react";
import { ArrowLeftRight, HardDrive } from "lucide-react";
import {
  DATA_SIZE_BINARY_UNITS,
  DATA_SIZE_DECIMAL_UNITS,
  convertLinearUnit,
  convertToAllUnits,
} from "@/lib/units";
import { formatNumber } from "@/lib/format";
import { getVisibleError, validateNumberInput } from "@/lib/validation";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { ClayCard } from "@/components/ui/ClayCard";
import { InputField } from "@/components/ui/InputField";
import { ResultCard } from "@/components/ui/ResultCard";
import { UnitSelect } from "@/components/ui/UnitSelect";

export default function DataSizeConverter() {
  const [rawValue, setRawValue] = useState("");
  const [standard, setStandard] = useState<"decimal" | "binary">("binary");
  const [fromUnit, setFromUnit] = useState("mb");
  const [toUnit, setToUnit] = useState("gb");

  const units =
    standard === "decimal" ? DATA_SIZE_DECIMAL_UNITS : DATA_SIZE_BINARY_UNITS;
  const parsed = validateNumberInput(rawValue, {
    label: "Data Size",
    allowNegative: false,
  });

  const fromObj = units.find((u) => u.id === fromUnit) ?? units[2];
  const toObj = units.find((u) => u.id === toUnit) ?? units[3];

  const converted = useMemo(() => {
    if (!parsed.valid || parsed.value === undefined) return NaN;
    return convertLinearUnit(parsed.value, fromObj.id, toObj.id, units);
  }, [parsed, fromObj.id, toObj.id, units]);

  const all = useMemo(() => {
    if (!parsed.valid || parsed.value === undefined) return [];
    return convertToAllUnits(parsed.value, fromObj.id, units);
  }, [parsed, fromObj.id, units]);

  const hasError = !parsed.valid || parsed.value === undefined;

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
            Digital Storage
          </h2>
          <div className="inline-flex rounded-full bg-[#F3F0FF] p-1 dark:bg-[#1B1736]">
            {(
              [
                { id: "binary", label: "Binary (1024)" },
                { id: "decimal", label: "SI (1000)" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setStandard(opt.id)}
                className={`cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-extrabold ${
                  standard === opt.id
                    ? "bg-[#7C5CFC] text-white"
                    : "text-[#6D688A] dark:text-[#A8A2CA]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <InputField
          label="Data Value"
          type="text"
          inputMode="decimal"
          value={rawValue}
          placeholder="e.g. 1024"
          onChange={(e) => setRawValue(e.target.value)}
          leftIcon={<HardDrive className="h-4 w-4" aria-hidden="true" />}
          unitBadge={fromObj.symbol}
          error={getVisibleError(rawValue, !parsed.valid ? parsed.error : undefined)}
        />

        <UnitSelect
          label="From Unit"
          value={fromObj.id}
          options={units.map((u) => ({
            value: u.id,
            label: u.label,
            sublabel: u.symbol,
          }))}
          onChange={(e) => setFromUnit(e.target.value)}
        />

        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => {
              setFromUnit(toObj.id);
              setToUnit(fromObj.id);
            }}
            aria-label="Swap units"
            className="clay-circle-btn flex h-10 w-10 cursor-pointer items-center justify-center text-[#7C5CFC]"
          >
            <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <UnitSelect
          label="To Unit"
          value={toObj.id}
          options={units.map((u) => ({
            value: u.id,
            label: u.label,
            sublabel: u.symbol,
          }))}
          onChange={(e) => setToUnit(e.target.value)}
        />
      </ClayCard>

      <div className="md:col-span-7">
        <ResultCard
          title="Converted Data Size"
          hasError={hasError}
          emptyMessage={
            rawValue.trim() === ""
              ? "Enter a storage or file size value to convert."
              : (parsed.error ?? "")
          }
          copyText={
            !hasError
              ? `${formatNumber(parsed.value!)} ${fromObj.symbol} = ${formatNumber(converted)} ${toObj.symbol}`
              : ""
          }
          onReset={() => {
            setRawValue("");
            setStandard("binary");
            setFromUnit("mb");
            setToUnit("gb");
          }}
          badge={
            <span className="rounded-full bg-[#E4F8EC] px-3 py-1 text-xs font-extrabold text-[#15803D] dark:bg-[#1D3E2E] dark:text-[#86EFAC]">
              {standard === "binary" ? "IEC Base-2 (1024)" : "SI Base-10 (1000)"}
            </span>
          }
          primaryDisplay={
            !hasError ? (
              <div className="flex items-baseline gap-2.5">
                <AnimatedNumber value={converted} />
                <span className="text-xl font-extrabold text-[#6246EA] dark:text-[#C4B5FD]">
                  {toObj.symbol}
                </span>
              </div>
            ) : (
              "—"
            )
          }
        >
          {!hasError && (
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {all.map(({ unit, value }) => (
                <button
                  key={unit.id}
                  type="button"
                  onClick={() => setToUnit(unit.id)}
                  className={`cursor-pointer rounded-2xl p-3 text-left transition-all ${
                    unit.id === toObj.id
                      ? "bg-[#ECE8FF] ring-2 ring-[#7C5CFC]/45 dark:bg-[#2E2759]"
                      : "bg-[#F8F6FF] hover:bg-[#F0ECFF] dark:bg-[#1B1735]"
                  }`}
                >
                  <span className="text-[11px] font-extrabold text-[#746E94] dark:text-[#A9A2CC]">
                    {unit.symbol}
                  </span>
                  <p className="mt-1 truncate text-sm font-black text-[#1E1B3A] tabular-nums dark:text-white">
                    {formatNumber(value)}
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
