"use client";

import { useState } from "react";
import { Dices } from "lucide-react";
import { generateRandomNumbers } from "@/lib/calculators/generators";
import { validateNumberInput } from "@/lib/validation";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";
import { InputField } from "@/components/ui/InputField";
import { ResultCard } from "@/components/ui/ResultCard";

export default function RandomNumberGenerator() {
  const [minVal, setMinVal] = useState("");
  const [maxVal, setMaxVal] = useState("");
  const [count, setCount] = useState("1");
  const [unique, setUnique] = useState(true);
  const [sort, setSort] = useState(false);

  const [result, setResult] = useState<ReturnType<typeof generateRandomNumbers> | null>(null);

  const handleGenerate = () => {
    const cMin = validateNumberInput(minVal, { label: "Min", integerOnly: true });
    const cMax = validateNumberInput(maxVal, { label: "Max", integerOnly: true });
    const cCount = validateNumberInput(count, {
      label: "Quantity",
      integerOnly: true,
      min: 1,
      max: 200,
    });
    const failed = [cMin, cMax, cCount].find((c) => !c.valid || c.value === undefined);
    if (failed) {
      setResult({ ok: false, error: failed.error ?? "Invalid parameters." });
      return;
    }

    setResult(
      generateRandomNumbers({
        min: cMin.value!,
        max: cMax.value!,
        count: cCount.value!,
        unique,
        sort,
      })
    );
  };

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-6 space-y-4">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Range &amp; Options
        </h2>

        <div className="grid grid-cols-2 gap-3">
          <InputField label="Minimum" type="text" placeholder="e.g. 1" inputMode="numeric" value={minVal} onChange={(e) => setMinVal(e.target.value)} />
          <InputField label="Maximum" type="text" placeholder="e.g. 100" inputMode="numeric" value={maxVal} onChange={(e) => setMaxVal(e.target.value)} />
        </div>

        <InputField label="How Many Numbers (1–200)" type="text" inputMode="numeric" value={count} onChange={(e) => setCount(e.target.value)} />

        <div className="space-y-2 text-xs font-extrabold text-[#4F4A6D] dark:text-[#C5BFE3]">
          <label className="flex cursor-pointer items-center justify-between rounded-2xl bg-[#F8F6FF] p-3 dark:bg-[#1B1735]">
            <span>Unique numbers only (no duplicates)</span>
            <input type="checkbox" checked={unique} onChange={(e) => setUnique(e.target.checked)} className="h-4 w-4 accent-[#7C5CFC]" />
          </label>
          <label className="flex cursor-pointer items-center justify-between rounded-2xl bg-[#F8F6FF] p-3 dark:bg-[#1B1735]">
            <span>Sort ascending</span>
            <input type="checkbox" checked={sort} onChange={(e) => setSort(e.target.checked)} className="h-4 w-4 accent-[#7C5CFC]" />
          </label>
        </div>

        <ClayButton onClick={handleGenerate} className="w-full" withArrow>
          <span className="inline-flex items-center gap-2">
            <Dices className="h-4 w-4" aria-hidden="true" />
            <span>Generate Numbers</span>
          </span>
        </ClayButton>
      </ClayCard>

      <div className="md:col-span-6">
        <ResultCard
          title="Random Result"
          hasError={!result || !result.ok}
          emptyMessage={
            !result
              ? "Enter min and max bounds, then click Generate Numbers."
              : (!result.ok ? result.error : "")
          }
          copyText={result && result.ok ? result.numbers.join(", ") : ""}
          onReset={() => {
            setMinVal("");
            setMaxVal("");
            setCount("1");
            setResult(null);
          }}
          primaryDisplay={
            result && result.ok ? (
              result.numbers.length === 1 ? (
                <span className="tabular-nums">{result.numbers[0]}</span>
              ) : (
                <span className="text-2xl">{result.numbers.length} numbers generated</span>
              )
            ) : (
              "—"
            )
          }
        >
          {result && result.ok && result.numbers.length > 1 && (
            <div className="flex flex-wrap gap-2">
              {result.numbers.map((num, idx) => (
                <span
                  key={`${num}-${idx}`}
                  className="rounded-2xl bg-[#ECE8FF] px-3.5 py-2 font-mono text-sm font-black text-[#6246EA] tabular-nums dark:bg-[#2E2759] dark:text-[#C4B5FD]"
                >
                  {num}
                </span>
              ))}
            </div>
          )}
        </ResultCard>
      </div>
    </div>
  );
}
