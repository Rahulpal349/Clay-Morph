"use client";

import { useMemo, useState } from "react";
import { analyzeText } from "@/lib/calculators/text";
import { formatInteger } from "@/lib/format";
import { ClayCard } from "@/components/ui/ClayCard";
import { CopyButton } from "@/components/ui/CopyButton";

const LIMITS = [
  { name: "X / Twitter Post", max: 280 },
  { name: "SEO Meta Description", max: 160 },
  { name: "SMS Segment", max: 160 },
  { name: "Instagram Bio", max: 150 },
];

export default function CharacterCounter() {
  const [text, setText] = useState("Soft, fast everyday tools right inside your browser!");
  const stats = useMemo(() => analyzeText(text), [text]);

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-7">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
            Input Text
          </h2>
          <div className="flex gap-2">
            <CopyButton text={text} label="Copy" disabled={!text} />
            <button
              type="button"
              onClick={() => setText("")}
              className="cursor-pointer rounded-full bg-[#F4F1FF] px-3.5 py-2 text-xs font-extrabold text-[#5B5579] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
            >
              Clear
            </button>
          </div>
        </div>

        <textarea
          aria-label="Text to count characters"
          rows={8}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type or paste text to inspect character and byte counts..."
          className="clay-input w-full resize-y p-4 text-base font-semibold text-[#1E1B3A] dark:text-white"
        />
      </ClayCard>

      <div className="space-y-4 md:col-span-5">
        <ClayCard>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "With Spaces", value: stats.charactersWithSpaces },
              { label: "No Spaces", value: stats.charactersWithoutSpaces },
              { label: "UTF-8 Bytes", value: stats.utf8Bytes },
              { label: "Lines", value: stats.lines },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl bg-[#F8F6FF] p-3.5 dark:bg-[#1B1735]">
                <p className="text-[11px] font-extrabold text-[#746E94] dark:text-[#A9A2CC]">
                  {item.label}
                </p>
                <p className="mt-1 text-2xl font-black text-[#1E1B3A] tabular-nums dark:text-white">
                  {formatInteger(item.value)}
                </p>
              </div>
            ))}
          </div>
        </ClayCard>

        <ClayCard>
          <h3 className="text-sm font-black text-[#1E1B3A] dark:text-white">
            Platform Length Limits
          </h3>
          <div className="mt-3 space-y-3">
            {LIMITS.map((limit) => {
              const pct = Math.min(100, Math.round((stats.charactersWithSpaces / limit.max) * 100));
              const over = stats.charactersWithSpaces > limit.max;
              return (
                <div key={limit.name}>
                  <div className="flex justify-between text-xs font-extrabold">
                    <span className="text-[#565173] dark:text-[#C5BFE3]">{limit.name}</span>
                    <span className={over ? "text-[#E11D48]" : "text-[#6246EA] dark:text-[#C4B5FD]"}>
                      {stats.charactersWithSpaces} / {limit.max}
                    </span>
                  </div>
                  <div className="mt-1 h-2 overflow-hidden rounded-full bg-[#EFEAFF] dark:bg-[#2A244D]">
                    <div
                      className={`h-full rounded-full transition-all ${over ? "bg-[#F43F5E]" : "bg-[#7C5CFC]"}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </ClayCard>
      </div>
    </div>
  );
}
