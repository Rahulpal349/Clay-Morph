"use client";

import { useMemo, useState } from "react";
import { TextCaseMode, convertTextCase } from "@/lib/calculators/text";
import { ClayCard } from "@/components/ui/ClayCard";
import { CopyButton } from "@/components/ui/CopyButton";

const CASE_MODES: Array<{ id: TextCaseMode; label: string }> = [
  { id: "upper", label: "UPPERCASE" },
  { id: "lower", label: "lowercase" },
  { id: "title", label: "Title Case" },
  { id: "sentence", label: "Sentence case" },
  { id: "camel", label: "camelCase" },
  { id: "pascal", label: "PascalCase" },
  { id: "snake", label: "snake_case" },
  { id: "kebab", label: "kebab-case" },
];

export default function CaseConverter() {
  const [text, setText] = useState("");
  const [mode, setMode] = useState<TextCaseMode>("title");

  const output = useMemo(() => convertTextCase(text, mode), [text, mode]);

  return (
    <div className="space-y-6">
      <ClayCard>
        <div className="flex flex-wrap gap-2">
          {CASE_MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMode(m.id)}
              className={`cursor-pointer rounded-full px-3.5 py-2 text-xs font-extrabold transition-all ${
                mode === m.id
                  ? "bg-[#7C5CFC] text-white shadow-[0_6px_14px_-4px_rgba(124,92,252,0.5)]"
                  : "bg-[#F4F1FF] text-[#5B5579] hover:bg-[#EAE4FF] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <div>
            <label htmlFor="case-input" className="mb-1.5 block text-sm font-extrabold text-[#2D294E] dark:text-[#EAE6FF]">
              Original Text
            </label>
            <textarea
              id="case-input"
              rows={7}
              value={text}
              placeholder="Paste or type text here to convert its case..."
              onChange={(e) => setText(e.target.value)}
              className="clay-input w-full resize-y p-3.5 text-base font-semibold text-[#1E1B3A] sm:text-sm dark:text-white"
            />
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <span className="text-sm font-extrabold text-[#2D294E] dark:text-[#EAE6FF]">
                Converted Output
              </span>
              <CopyButton text={output} label="Copy Output" disabled={!output} />
            </div>
            <textarea
              aria-label="Converted case output"
              rows={7}
              readOnly
              value={output}
              className="clay-input w-full resize-y bg-[#F5F2FF] p-3.5 text-base font-bold text-[#1E1B3A] sm:text-sm dark:bg-[#191632] dark:text-white"
            />
          </div>
        </div>
      </ClayCard>
    </div>
  );
}
