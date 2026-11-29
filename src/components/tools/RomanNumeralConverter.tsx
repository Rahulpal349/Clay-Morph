"use client";

import { useMemo, useState } from "react";
import { ArrowLeftRight } from "lucide-react";
import { intToRoman, romanToInt } from "@/lib/calculators/converters";
import { formatInteger } from "@/lib/format";
import { validateNumberInput } from "@/lib/validation";
import { ClayCard } from "@/components/ui/ClayCard";
import { InputField } from "@/components/ui/InputField";
import { ResultCard } from "@/components/ui/ResultCard";

export default function RomanNumeralConverter() {
  const [direction, setDirection] = useState<"to-roman" | "to-number">("to-roman");
  const [numberInput, setNumberInput] = useState("");
  const [romanInput, setRomanInput] = useState("");

  const calculation = useMemo(() => {
    if (direction === "to-roman") {
      const parsed = validateNumberInput(numberInput, {
        label: "Whole number",
        integerOnly: true,
        min: 1,
        max: 3999,
      });
      if (!parsed.valid || parsed.value === undefined) {
        return { ok: false as const, error: parsed.error ?? "" };
      }
      const res = intToRoman(parsed.value);
      return res.ok
        ? { ok: true as const, primary: res.roman, sub: res.breakdown.join(" + ") }
        : res;
    }

    const res = romanToInt(romanInput);
    return res.ok
      ? {
          ok: true as const,
          primary: formatInteger(res.value),
          sub: `${romanInput.trim().toUpperCase()} equals ${res.value}`,
        }
      : res;
  }, [direction, numberInput, romanInput]);

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
            Roman Numerals
          </h2>
          <button
            type="button"
            onClick={() =>
              setDirection((d) => (d === "to-roman" ? "to-number" : "to-roman"))
            }
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#ECE8FF] px-3 py-1 text-xs font-extrabold text-[#6246EA] dark:bg-[#2E2759] dark:text-[#C4B5FD]"
          >
            <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{direction === "to-roman" ? "123 → XIV" : "XIV → 123"}</span>
          </button>
        </div>

        {direction === "to-roman" ? (
          <InputField
            label="Whole Number (1 – 3,999)"
            type="text"
            inputMode="numeric"
            value={numberInput}
            placeholder="e.g. 2026"
            onChange={(e) => setNumberInput(e.target.value)}
            error={numberInput.trim() !== "" && !calculation.ok ? calculation.error : undefined}
          />
        ) : (
          <InputField
            label="Roman Numeral (I, V, X, L, C, D, M)"
            type="text"
            value={romanInput}
            placeholder="e.g. MMXXVI"
            onChange={(e) => setRomanInput(e.target.value.toUpperCase())}
            className="uppercase"
            error={romanInput.trim() !== "" && !calculation.ok ? calculation.error : undefined}
          />
        )}

        <div className="flex flex-wrap gap-1.5">
          {(direction === "to-roman"
            ? ["42", "99", "1999", "2026"]
            : ["XLII", "XCIX", "MCMXCIX", "MMXXVI"]
          ).map((sample) => (
            <button
              key={sample}
              type="button"
              onClick={() =>
                direction === "to-roman"
                  ? setNumberInput(sample)
                  : setRomanInput(sample)
              }
              className="cursor-pointer rounded-full bg-[#F4F1FF] px-3 py-1 text-xs font-extrabold text-[#5B5579] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
            >
              {sample}
            </button>
          ))}
        </div>
      </ClayCard>

      <div className="md:col-span-7">
        <ResultCard
          title={direction === "to-roman" ? "Roman Numeral" : "Decimal Number"}
          hasError={!calculation.ok}
          emptyMessage={
            (direction === "to-roman" ? numberInput : romanInput).trim() === ""
              ? "Enter a value to convert."
              : (!calculation.ok ? calculation.error : "")
          }
          copyText={calculation.ok ? calculation.primary : ""}
          onReset={() => {
            setDirection("to-roman");
            setNumberInput("");
            setRomanInput("");
          }}
          primaryDisplay={
            calculation.ok ? (
              <span className="tracking-wider">{calculation.primary}</span>
            ) : (
              "—"
            )
          }
          subtitle={calculation.ok && <span>{calculation.sub}</span>}
        />
      </div>
    </div>
  );
}
