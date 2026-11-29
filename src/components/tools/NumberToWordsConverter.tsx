"use client";

import { useMemo, useState } from "react";
import { SpellCheck } from "lucide-react";
import { numberToWords } from "@/lib/calculators/converters";
import { ClayCard } from "@/components/ui/ClayCard";
import { InputField } from "@/components/ui/InputField";
import { ResultCard } from "@/components/ui/ResultCard";

export default function NumberToWordsConverter() {
  const [rawNum, setRawNum] = useState("");

  const calculation = useMemo(() => numberToWords(rawNum), [rawNum]);

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-4">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Numeric Input
        </h2>
        <InputField
          label="Enter Any Number"
          type="text"
          inputMode="decimal"
          value={rawNum}
          placeholder="e.g. 12450.75"
          onChange={(e) => setRawNum(e.target.value)}
          leftIcon={<SpellCheck className="h-4 w-4" aria-hidden="true" />}
          error={rawNum.trim() !== "" && !calculation.ok ? calculation.error : undefined}
        />
        <div className="flex flex-wrap gap-1.5">
          {["42", "1999", "12450.75", "1000000"].map((sample) => (
            <button
              key={sample}
              type="button"
              onClick={() => setRawNum(sample)}
              className="cursor-pointer rounded-full bg-[#F4F1FF] px-3 py-1 text-xs font-extrabold text-[#5B5579] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
            >
              {sample}
            </button>
          ))}
        </div>
      </ClayCard>

      <div className="md:col-span-7">
        <ResultCard
          title="Spelled Out in Words"
          hasError={!calculation.ok}
          emptyMessage={
            rawNum.trim() === ""
              ? "Enter any integer or decimal number to spell it out in words."
              : (!calculation.ok ? calculation.error : "")
          }
          copyText={calculation.ok ? calculation.words : ""}
          onReset={() => setRawNum("")}
          primaryDisplay={
            calculation.ok ? (
              <span className="text-xl leading-snug sm:text-2xl">
                {calculation.titleCase}
              </span>
            ) : (
              "—"
            )
          }
          subtitle={
            calculation.ok && (
              <span>
                Check-writing format: <strong>{calculation.currencyWords}</strong>
              </span>
            )
          }
        />
      </div>
    </div>
  );
}
