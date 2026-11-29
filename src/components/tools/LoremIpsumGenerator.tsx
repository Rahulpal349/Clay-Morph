"use client";

import { useMemo, useState } from "react";
import { generateLoremIpsum } from "@/lib/calculators/text";
import { ClayCard } from "@/components/ui/ClayCard";
import { CopyButton } from "@/components/ui/CopyButton";
import { InputField } from "@/components/ui/InputField";

export default function LoremIpsumGenerator() {
  const [count, setCount] = useState("3");
  const [unit, setUnit] = useState<"paragraphs" | "sentences" | "words">("paragraphs");
  const [startClassic, setStartClassic] = useState(true);

  const output = useMemo(
    () => generateLoremIpsum(Number(count) || 1, unit, startClassic),
    [count, unit, startClassic]
  );

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-4 space-y-4">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Generator Options
        </h2>

        <InputField
          label="Quantity (1–50)"
          type="text"
          inputMode="numeric"
          value={count}
          onChange={(e) => setCount(e.target.value.replace(/\D/g, ""))}
        />

        <div className="flex flex-wrap gap-2">
          {(["paragraphs", "sentences", "words"] as const).map((u) => (
            <button
              key={u}
              type="button"
              onClick={() => setUnit(u)}
              className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-extrabold capitalize ${
                unit === u
                  ? "bg-[#7C5CFC] text-white"
                  : "bg-[#F4F1FF] text-[#5B5579] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
              }`}
            >
              {u}
            </button>
          ))}
        </div>

        <label className="flex cursor-pointer items-center gap-2 rounded-2xl bg-[#F8F6FF] p-3 text-xs font-extrabold text-[#4F4A6D] dark:bg-[#1B1735] dark:text-[#C5BFE3]">
          <input
            type="checkbox"
            checked={startClassic}
            onChange={(e) => setStartClassic(e.target.checked)}
            className="accent-[#7C5CFC]"
          />
          <span>Start with &ldquo;Lorem ipsum dolor sit amet…&rdquo;</span>
        </label>
      </ClayCard>

      <ClayCard className="md:col-span-8">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
            Generated Placeholder Text
          </h2>
          <CopyButton text={output} label="Copy Text" />
        </div>
        <div className="rounded-2xl bg-[#F8F6FF] p-5 text-sm leading-relaxed font-semibold whitespace-pre-line text-[#2B2748] dark:bg-[#1B1735] dark:text-[#E2DDFB]">
          {output}
        </div>
      </ClayCard>
    </div>
  );
}
