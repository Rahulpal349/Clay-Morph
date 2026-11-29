"use client";

import { useState } from "react";
import { toPigLatin } from "@/lib/fun/mini-tools";
import { ClayCard } from "@/components/ui/ClayCard";
import { CopyButton } from "@/components/ui/CopyButton";

export default function PigLatinTranslator() {
  const [text, setText] = useState("");
  const output = text ? toPigLatin(text) : "";

  return (
    <ClayCard className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label htmlFor="pig-in" className="mb-1.5 block text-sm font-extrabold text-[#2D294E] dark:text-[#EAE6FF]">
            English Text
          </label>
          <textarea
            id="pig-in"
            rows={6}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type a sentence to translate into Pig Latin…"
            className="clay-input w-full resize-y p-3.5 text-base font-bold text-[#1E1B3A] sm:text-sm dark:text-white"
          />
        </div>
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-sm font-extrabold text-[#2D294E] dark:text-[#EAE6FF]">
              Igpay Atinlay
            </span>
            <CopyButton text={output} label="Copy" disabled={!output} />
          </div>
          <textarea
            aria-label="Pig Latin output"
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
