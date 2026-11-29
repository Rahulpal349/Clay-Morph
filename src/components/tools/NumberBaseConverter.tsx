"use client";

import { useMemo, useState } from "react";
import { Binary } from "lucide-react";
import { BaseRadix, convertNumberBase } from "@/lib/calculators/converters";
import { ClayCard } from "@/components/ui/ClayCard";
import { InputField } from "@/components/ui/InputField";
import { ResultCard } from "@/components/ui/ResultCard";

const BASES: Array<{ id: BaseRadix; label: string; sample: string }> = [
  { id: 10, label: "Decimal (Base 10)", sample: "255" },
  { id: 2, label: "Binary (Base 2)", sample: "11111111" },
  { id: 16, label: "Hex (Base 16)", sample: "FF" },
  { id: 8, label: "Octal (Base 8)", sample: "377" },
];

export default function NumberBaseConverter() {
  const [fromBase, setFromBase] = useState<BaseRadix>(10);
  const [rawVal, setRawVal] = useState("");

  const calculation = useMemo(
    () => convertNumberBase(rawVal, fromBase),
    [rawVal, fromBase]
  );

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-4">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Input Base &amp; Value
        </h2>

        <div className="grid grid-cols-2 gap-2">
          {BASES.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => {
                setFromBase(b.id);
                setRawVal(b.sample);
              }}
              className={`cursor-pointer rounded-2xl px-3 py-2 text-xs font-extrabold transition-all ${
                fromBase === b.id
                  ? "bg-[#7C5CFC] text-white shadow-[0_6px_14px_-4px_rgba(124,92,252,0.5)]"
                  : "bg-[#F4F1FF] text-[#5B5579] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>

        <InputField
          label={`Value in Base ${fromBase}`}
          type="text"
          value={rawVal}
          placeholder={`e.g. ${BASES.find((b) => b.id === fromBase)?.sample ?? "255"}`}
          onChange={(e) => setRawVal(e.target.value)}
          leftIcon={<Binary className="h-4 w-4" aria-hidden="true" />}
          className="font-mono"
          error={rawVal.trim() !== "" && !calculation.ok ? calculation.error : undefined}
        />
      </ClayCard>

      <div className="md:col-span-7">
        <ResultCard
          title="All Number Bases"
          hasError={!calculation.ok}
          emptyMessage={
            rawVal.trim() === ""
              ? "Enter an integer to convert across Decimal, Binary, Hex, and Octal."
              : (!calculation.ok ? calculation.error : "")
          }
          copyText={
            calculation.ok
              ? `DEC: ${calculation.decimal} | BIN: ${calculation.binary} | OCT: ${calculation.octal} | HEX: ${calculation.hexadecimal}`
              : ""
          }
          onReset={() => {
            setFromBase(10);
            setRawVal("");
          }}
          badge={
            calculation.ok && (
              <span className="rounded-full bg-[#E4F8EC] px-3 py-1 text-xs font-extrabold text-[#15803D] dark:bg-[#1D3E2E] dark:text-[#86EFAC]">
                {calculation.bitLength}-bit integer
              </span>
            )
          }
          primaryDisplay={
            calculation.ok ? (
              <span className="font-mono break-all text-2xl sm:text-3xl">
                {fromBase === 2 ? calculation.decimal : calculation.binary}
              </span>
            ) : (
              "—"
            )
          }
          subtitle={
            calculation.ok && (
              <span>
                {fromBase === 2 ? "Decimal equivalent" : `Grouped binary: ${calculation.groupedBinary}`}
              </span>
            )
          }
        >
          {calculation.ok && (
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                { label: "Decimal (10)", value: calculation.decimal },
                { label: "Binary (2)", value: calculation.binary },
                { label: "Hexadecimal (16)", value: `0x${calculation.hexadecimal}` },
                { label: "Octal (8)", value: `0o${calculation.octal}` },
              ].map((item) => (
                <div key={item.label} className="rounded-2xl bg-[#F8F6FF] p-3.5 dark:bg-[#1B1735]">
                  <p className="text-[11px] font-extrabold text-[#746E94] dark:text-[#A9A2CC]">
                    {item.label}
                  </p>
                  <p className="mt-1 font-mono text-sm font-black break-all text-[#1E1B3A] dark:text-white">
                    {item.value}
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
