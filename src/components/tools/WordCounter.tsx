"use client";

import { useMemo, useState } from "react";
import { analyzeText } from "@/lib/calculators/text";
import { formatInteger } from "@/lib/format";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { ClayCard } from "@/components/ui/ClayCard";
import { CopyButton } from "@/components/ui/CopyButton";

const SAMPLE_TEXT =
  "ClayTools helps you count words, measure reading time, and polish drafts quickly — right inside your browser with complete privacy.";

export default function WordCounter() {
  const [text, setText] = useState(SAMPLE_TEXT);
  const stats = useMemo(() => analyzeText(text), [text]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
        {[
          { label: "Words", val: stats.words, tint: "bg-[#E8F4FF] dark:bg-[#1C334B]" },
          { label: "Characters", val: stats.charactersWithSpaces, tint: "bg-[#ECE8FF] dark:bg-[#2D2654]" },
          { label: "No Spaces", val: stats.charactersWithoutSpaces, tint: "bg-[#E6FAEE] dark:bg-[#1B3A2C]" },
          { label: "Sentences", val: stats.sentences, tint: "bg-[#FFF8DF] dark:bg-[#41351B]" },
          { label: "Paragraphs", val: stats.paragraphs, tint: "bg-[#FFEBF2] dark:bg-[#432234]" },
          { label: "Read Time (min)", val: stats.readingTimeMinutes, tint: "bg-[#FFF1E4] dark:bg-[#442A1B]" },
        ].map((card) => (
          <div key={card.label} className={`rounded-[22px] p-4 ${card.tint}`}>
            <p className="text-[11px] font-extrabold text-[#5D5780] dark:text-[#C5BFE3]">
              {card.label}
            </p>
            <p className="mt-1 text-2xl font-black text-[#1E1B3A] tabular-nums dark:text-white">
              <AnimatedNumber
                value={card.val}
                formatter={(v) => formatInteger(Math.round(v))}
              />
            </p>
          </div>
        ))}
      </div>

      <ClayCard>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
            Your Text
          </h2>
          <div className="flex items-center gap-2">
            <CopyButton text={text} label="Copy Text" disabled={!text} />
            <button
              type="button"
              onClick={() => setText("")}
              className="cursor-pointer rounded-full bg-[#F4F1FF] px-3.5 py-2 text-xs font-extrabold text-[#5B5579] hover:bg-[#EAE4FF] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
            >
              Clear
            </button>
          </div>
        </div>

        <textarea
          aria-label="Text to count words"
          rows={8}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste or type your essay, blog post, or notes here..."
          className="clay-input w-full resize-y p-4 text-base font-semibold text-[#1E1B3A] dark:text-white"
        />

        {stats.topKeywords.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-xs font-extrabold text-[#746E94] dark:text-[#A9A2CC]">
              Top keywords:
            </span>
            {stats.topKeywords.map((kw) => (
              <span
                key={kw.word}
                className="rounded-full bg-[#F4F1FF] px-3 py-1 text-xs font-extrabold text-[#6246EA] dark:bg-[#2A244D] dark:text-[#C4B5FD]"
              >
                {kw.word} ({kw.count})
              </span>
            ))}
          </div>
        )}
      </ClayCard>
    </div>
  );
}
