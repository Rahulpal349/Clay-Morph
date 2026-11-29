"use client";

import { useState } from "react";
import { AtSign } from "lucide-react";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";
import { CopyButton } from "@/components/ui/CopyButton";
import { InputField } from "@/components/ui/InputField";

const ADJECTIVES = ["bright", "swift", "cosmic", "clever", "lunar", "mint"];
const NOUNS = ["craft", "lab", "pilot", "orbit", "forge", "hq"];

export default function UsernameGenerator() {
  const [keyword, setKeyword] = useState("");
  const [addDigits, setAddDigits] = useState(false);
  const [seed, setSeed] = useState(0);

  const base = (keyword.trim() || "clay")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");

  const handles = ADJECTIVES.map((adj, idx) => {
    const noun = NOUNS[(idx + seed) % NOUNS.length];
    const num = addDigits ? String(((idx * 17 + seed * 7 + 12) % 89) + 10) : "";
    const handle =
      idx % 2 === 0 ? `@${adj}_${base}${num}` : `@${base}.${noun}${num}`;
    return handle;
  });

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-4">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Handle Builder
        </h2>
        <InputField
          label="Name or Topic Word"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="e.g. design, rahul, studio"
          leftIcon={<AtSign className="h-4 w-4" aria-hidden="true" />}
        />
        <label className="flex cursor-pointer items-center gap-2.5 rounded-2xl bg-[#F8F6FF] p-3 text-xs font-extrabold text-[#4F4A6D] dark:bg-[#1B1735] dark:text-[#C5BFE3]">
          <input
            type="checkbox"
            checked={addDigits}
            onChange={(e) => setAddDigits(e.target.checked)}
            className="h-4 w-4 accent-[#7C5CFC]"
          />
          <span>Append random numbers</span>
        </label>
        <ClayButton onClick={() => setSeed((s) => s + 1)} className="w-full" withArrow>
          Mix New Usernames
        </ClayButton>
      </ClayCard>

      <ClayCard className="md:col-span-7 space-y-3">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Username Ideas
        </h2>
        <div key={seed} className="grid gap-2.5 sm:grid-cols-2">
          {handles.map((h, i) => (
            <div
              key={h}
              style={{ animationDelay: `${i * 40}ms` }}
              className="animate-tile-pop flex items-center justify-between gap-2 rounded-2xl bg-[#F8F6FF] px-3.5 py-2.5 dark:bg-[#1B1735]"
            >
              <span className="truncate font-mono text-sm font-bold text-[#1E1B3A] dark:text-white">
                {h}
              </span>
              <CopyButton text={h} label="Copy" />
            </div>
          ))}
        </div>
      </ClayCard>
    </div>
  );
}
