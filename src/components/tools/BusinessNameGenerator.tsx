"use client";

import { useState } from "react";
import { Briefcase } from "lucide-react";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";
import { CopyButton } from "@/components/ui/CopyButton";
import { InputField } from "@/components/ui/InputField";

const SUFFIXES = ["Labs", "Flow", "Forge", "Nest", "Pulse", "Stack", "Bloom", "Spark"];

export default function BusinessNameGenerator() {
  const [keyword, setKeyword] = useState("");
  const [seed, setSeed] = useState(0);

  const raw = (keyword.trim() || "Clay").replace(/\s+/g, "");
  const cap = raw.charAt(0).toUpperCase() + raw.slice(1);

  const names = SUFFIXES.map((suf, i) =>
    (i + seed) % 2 === 0 ? `${cap}${suf}` : `${suf}${cap}`
  );

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-4">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Brand Seed Word
        </h2>
        <InputField
          label="Industry or Core Word"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="e.g. Cloud, Coffee, Pixel"
          leftIcon={<Briefcase className="h-4 w-4" aria-hidden="true" />}
        />
        <ClayButton onClick={() => setSeed((s) => s + 1)} className="w-full" withArrow>
          Generate Brand Ideas
        </ClayButton>
      </ClayCard>

      <ClayCard className="md:col-span-7 space-y-3">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Startup &amp; Brand Concepts
        </h2>
        <div key={seed} className="grid gap-2.5 sm:grid-cols-2">
          {names.map((n, idx) => (
            <div
              key={n}
              style={{ animationDelay: `${idx * 40}ms` }}
              className="animate-tile-pop flex items-center justify-between gap-2 rounded-2xl bg-[#F8F6FF] px-3.5 py-2.5 dark:bg-[#1B1735]"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-black text-[#1E1B3A] dark:text-white">{n}</p>
                <p className="text-[11px] font-bold text-[#615B80] dark:text-[#B4AED6]">
                  {n.toLowerCase()}.com concept
                </p>
              </div>
              <CopyButton text={n} label="Copy" />
            </div>
          ))}
        </div>
      </ClayCard>
    </div>
  );
}
