"use client";

import { useMemo, useState } from "react";
import { ReverseTextMode, reverseText } from "@/lib/calculators/text";
import { ClayCard } from "@/components/ui/ClayCard";
import { CopyButton } from "@/components/ui/CopyButton";

const MODES: Array<{ id: ReverseTextMode; label: string }> = [
  { id: "characters", label: "Reverse All Characters" },
  { id: "words", label: "Reverse Word Order" },
  { id: "each-word", label: "Reverse Each Word" },
  { id: "lines", label: "Reverse Lines" },
];

export default function TextReverser() {
  const [text, setText] = useState("");
  const [mode, setMode] = useState<ReverseTextMode>("characters");

  const output = useMemo(() => reverseText(text, mode), [text, mode]);

  return (
    <ClayCard>
      <div className="flex flex-wrap gap-2">
        {MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMode(m.id)}
            className={`cursor-pointer rounded-full px-3.5 py-2 text-xs font-extrabold transition-all ${
              mode === m.id
                ? "bg-[#7C5CFC] text-white"
                : "bg-[#F4F1FF] text-[#5B5579] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="rev-in" className="mb-1.5 block text-sm font-extrabold text-[#2D294E] dark:text-[#EAE6FF]">
            Input Text
          </label>
          <textarea
            id="rev-in"
            rows={6}
            value={text}
            placeholder="Enter text to reverse..."
            onChange={(e) => setText(e.target.value)}
            className="clay-input w-full resize-y p-3.5 text-base font-semibold text-[#1E1B3A] sm:text-sm dark:text-white"
          />
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-sm font-extrabold text-[#2D294E] dark:text-[#EAE6FF]">
              Reversed Result
            </span>
            <CopyButton text={output} label="Copy" disabled={!output} />
          </div>
          <textarea
            aria-label="Reversed text output"
            rows={6}
            readOnly
            value={output}
            className="clay-input w-full resize-y bg-[#F5F2FF] p-3.5 text-base font-bold text-[#1E1B3A] sm:text-sm dark:bg-[#191632] dark:text-white"
          />
        </div>
      </div>
    </ClayCard>
  );
}
