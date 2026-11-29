"use client";

import { useMemo, useState } from "react";
import { removeDuplicateLines } from "@/lib/calculators/text";
import { ClayCard } from "@/components/ui/ClayCard";
import { CopyButton } from "@/components/ui/CopyButton";

export default function RemoveDuplicateLines() {
  const [text, setText] = useState("");
  const [caseSensitive, setCaseSensitive] = useState(false);
  const [trimLines, setTrimLines] = useState(true);
  const [removeEmpty, setRemoveEmpty] = useState(true);
  const [sortAlphabetically, setSortAlphabetically] = useState(false);

  const result = useMemo(
    () =>
      removeDuplicateLines(text, {
        caseSensitive,
        trimLines,
        removeEmpty,
        sortAlphabetically,
      }),
    [text, caseSensitive, trimLines, removeEmpty, sortAlphabetically]
  );

  return (
    <ClayCard>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-3 text-xs font-extrabold text-[#4F4A6D] dark:text-[#C5BFE3]">
          {[
            { label: "Case sensitive", val: caseSensitive, set: setCaseSensitive },
            { label: "Trim whitespace", val: trimLines, set: setTrimLines },
            { label: "Remove empty lines", val: removeEmpty, set: setRemoveEmpty },
            { label: "Sort A–Z", val: sortAlphabetically, set: setSortAlphabetically },
          ].map((opt) => (
            <label key={opt.label} className="flex cursor-pointer items-center gap-1.5 rounded-full bg-[#F4F1FF] px-3 py-1.5 dark:bg-[#2A244D]">
              <input
                type="checkbox"
                checked={opt.val}
                onChange={(e) => opt.set(e.target.checked)}
                className="accent-[#7C5CFC]"
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </div>

        <span className="rounded-full bg-[#E4F8EC] px-3 py-1 text-xs font-extrabold text-[#15803D] dark:bg-[#1D3E2E] dark:text-[#86EFAC]">
          Removed {result.removedCount} duplicate{result.removedCount === 1 ? "" : "s"} ({result.uniqueCount} kept)
        </span>
      </div>

      <div className="mt-5 grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="dedupe-in" className="mb-1.5 block text-sm font-extrabold text-[#2D294E] dark:text-[#EAE6FF]">
            Input Lines ({result.originalCount})
          </label>
          <textarea
            id="dedupe-in"
            rows={8}
            value={text}
            placeholder="Paste lines here (one item per line)..."
            onChange={(e) => setText(e.target.value)}
            className="clay-input w-full resize-y p-3.5 font-mono text-base font-semibold text-[#1E1B3A] sm:text-sm dark:text-white"
          />
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-sm font-extrabold text-[#2D294E] dark:text-[#EAE6FF]">
              Unique Lines ({result.uniqueCount})
            </span>
            <CopyButton text={result.cleaned} label="Copy Unique" disabled={!result.cleaned} />
          </div>
          <textarea
            aria-label="Deduplicated lines output"
            rows={8}
            readOnly
            value={result.cleaned}
            className="clay-input w-full resize-y bg-[#F5F2FF] p-3.5 font-mono text-base font-bold text-[#1E1B3A] sm:text-sm dark:bg-[#191632] dark:text-white"
          />
        </div>
      </div>
    </ClayCard>
  );
}
