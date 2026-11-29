"use client";

import { useMemo, useState } from "react";
import { Award } from "lucide-react";
import { compareUnitPrices } from "@/lib/calculators/finance";
import { formatNumber } from "@/lib/format";
import { ClayCard } from "@/components/ui/ClayCard";
import { InputField } from "@/components/ui/InputField";
import { ResultCard } from "@/components/ui/ResultCard";
import { UnitSelect } from "@/components/ui/UnitSelect";

type Family = "weight" | "volume" | "count";

const UNIT_FAMILY_OPTIONS: Record<
  Family,
  Array<{ value: string; label: string; factor: number; baseLabel: string }>
> = {
  weight: [
    { value: "g", label: "g", factor: 1, baseLabel: "100 g" },
    { value: "kg", label: "kg", factor: 1000, baseLabel: "100 g" },
    { value: "oz", label: "oz", factor: 28.3495, baseLabel: "100 g" },
    { value: "lb", label: "lb", factor: 453.592, baseLabel: "100 g" },
  ],
  volume: [
    { value: "ml", label: "mL", factor: 1, baseLabel: "100 mL" },
    { value: "l", label: "L", factor: 1000, baseLabel: "100 mL" },
    { value: "floz", label: "fl oz", factor: 29.5735, baseLabel: "100 mL" },
  ],
  count: [
    { value: "unit", label: "pcs / units", factor: 1, baseLabel: "unit" },
    { value: "pack", label: "pack of 10", factor: 10, baseLabel: "unit" },
  ],
};

interface RowDraft {
  id: string;
  label: string;
  price: string;
  quantity: string;
  unit: string;
}

function emptyRows(defaultUnit: string): RowDraft[] {
  return [
    { id: "a", label: "Option A", price: "", quantity: "", unit: defaultUnit },
    { id: "b", label: "Option B", price: "", quantity: "", unit: defaultUnit },
    { id: "c", label: "Option C", price: "", quantity: "", unit: defaultUnit },
  ];
}

export default function UnitPriceCalculator() {
  const [family, setFamily] = useState<Family>("weight");
  const [rows, setRows] = useState<RowDraft[]>(() => emptyRows("g"));

  const units = UNIT_FAMILY_OPTIONS[family];
  const displayMultiplier = family === "count" ? 1 : 100;
  const baseLabel = units[0].baseLabel;

  const handleFamilyChange = (nextFamily: Family) => {
    setFamily(nextFamily);
    const defaultUnit = UNIT_FAMILY_OPTIONS[nextFamily][0].value;
    setRows((prev) => prev.map((r) => ({ ...r, unit: defaultUnit })));
  };

  const updateRow = (id: string, patch: Partial<RowDraft>) => {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  };

  const activeRows = rows.filter(
    (r) => r.price.trim() !== "" && r.quantity.trim() !== ""
  );

  const calculation = useMemo(() => {
    if (activeRows.length < 2) {
      return {
        ok: false as const,
        error: "Enter price and quantity for at least 2 options to compare.",
      };
    }
    const parsed = activeRows.map((r) => ({
      id: r.id,
      label: r.label,
      price: Number(r.price),
      quantity: Number(r.quantity),
      unitFactorToBase: units.find((u) => u.value === r.unit)?.factor ?? 1,
    }));
    return compareUnitPrices(parsed);
  }, [activeRows, units]);

  const bestItem = calculation.ok
    ? calculation.ranked.find((r) => r.isBestValue)
    : null;

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
            Compare Products
          </h2>
          <div className="inline-flex rounded-full bg-[#F3F0FF] p-1 dark:bg-[#1B1736]">
            {(["weight", "volume", "count"] as const).map((fam) => (
              <button
                key={fam}
                type="button"
                onClick={() => handleFamilyChange(fam)}
                className={`cursor-pointer rounded-full px-3 py-1 text-xs font-extrabold capitalize ${
                  family === fam ? "bg-[#7C5CFC] text-white" : "text-[#6D688A] dark:text-[#A8A2CA]"
                }`}
              >
                {fam}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {rows.map((row) => (
            <div
              key={row.id}
              className="grid grid-cols-12 gap-2 rounded-2xl bg-[#F8F6FF] p-3 dark:bg-[#1B1735]"
            >
              <div className="col-span-12 text-xs font-extrabold text-[#6246EA] dark:text-[#C4B5FD]">
                {row.label}
              </div>
              <div className="col-span-6 sm:col-span-4">
                <InputField
                  label="Price"
                  type="text"
                  inputMode="decimal"
                  value={row.price}
                  placeholder="0.00"
                  onChange={(e) => updateRow(row.id, { price: e.target.value })}
                />
              </div>
              <div className="col-span-6 sm:col-span-4">
                <InputField
                  label="Qty"
                  type="text"
                  inputMode="decimal"
                  value={row.quantity}
                  placeholder="0"
                  onChange={(e) => updateRow(row.id, { quantity: e.target.value })}
                />
              </div>
              <div className="col-span-12 sm:col-span-4">
                <UnitSelect
                  label="Unit"
                  value={row.unit}
                  options={units.map((u) => ({ value: u.value, label: u.label }))}
                  onChange={(e) => updateRow(row.id, { unit: e.target.value })}
                />
              </div>
            </div>
          ))}
        </div>
      </ClayCard>

      <div className="md:col-span-6">
        <ResultCard
          title="Best Value Winner"
          hasError={!calculation.ok}
          emptyMessage={!calculation.ok ? calculation.error : ""}
          copyText={
            bestItem
              ? `Best Value: ${bestItem.label} (${formatNumber(bestItem.unitPricePerBase * displayMultiplier, { maximumFractionDigits: 3 })} per ${baseLabel})`
              : ""
          }
          onReset={() => {
            setFamily("weight");
            setRows(emptyRows("g"));
          }}
          badge={
            bestItem && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#E4F8EC] px-3 py-1 text-xs font-extrabold text-[#15803D] dark:bg-[#1D3E2E] dark:text-[#86EFAC]">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                Best Deal
              </span>
            )
          }
          primaryDisplay={bestItem ? <span>{bestItem.label}</span> : "—"}
          subtitle={
            bestItem && (
              <span>
                Lowest unit cost:{" "}
                <strong>
                  {formatNumber(bestItem.unitPricePerBase * displayMultiplier, {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 3,
                  })}
                </strong>{" "}
                per {baseLabel}
              </span>
            )
          }
        >
          {calculation.ok && (
            <div className="space-y-2.5">
              {calculation.ranked.map((item) => (
                <div
                  key={item.id}
                  className={`flex items-center justify-between rounded-2xl p-3.5 ${
                    item.isBestValue
                      ? "bg-[#E4F8EC] ring-2 ring-[#22C55E]/40 dark:bg-[#193528]"
                      : "bg-[#F8F6FF] dark:bg-[#1B1735]"
                  }`}
                >
                  <div>
                    <p className="text-sm font-extrabold text-[#1E1B3A] dark:text-white">
                      {item.label}
                    </p>
                    <p className="text-xs font-semibold text-[#6F6B8A] dark:text-[#A9A2CC]">
                      {formatNumber(item.unitPricePerBase * displayMultiplier, {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 3,
                      })}{" "}
                      / {baseLabel}
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-extrabold ${
                      item.isBestValue
                        ? "bg-white text-[#15803D] dark:bg-[#224A37] dark:text-[#86EFAC]"
                        : "bg-white/70 text-[#746E94] dark:bg-[#26204A] dark:text-[#C5BFE3]"
                    }`}
                  >
                    {item.isBestValue
                      ? "Best Value"
                      : `+${item.percentMoreThanBest.toFixed(1)}% costlier`}
                  </span>
                </div>
              ))}
            </div>
          )}
        </ResultCard>
      </div>
    </div>
  );
}
