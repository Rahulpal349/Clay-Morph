"use client";

import { useState } from "react";
import { renderAsciiBanner } from "@/lib/fun/mini-tools";
import { ClayCard } from "@/components/ui/ClayCard";
import { CopyButton } from "@/components/ui/CopyButton";
import { InputField } from "@/components/ui/InputField";

export default function AsciiArtGenerator() {
  const [text, setText] = useState("");
  const [glyph, setGlyph] = useState("█");

  const preview = renderAsciiBanner(text || "CLAY", glyph);

  return (
    <div className="space-y-5">
      <ClayCard className="grid gap-4 md:grid-cols-12 md:items-end">
        <div className="md:col-span-7">
          <InputField
            label="Short Banner Text (up to 14 characters)"
            maxLength={14}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="CLAY"
          />
        </div>
        <div className="md:col-span-5">
          <p className="mb-1.5 text-xs font-extrabold text-[#615B80] uppercase dark:text-[#B4AED6]">
            Block Character
          </p>
          <div className="flex gap-2">
            {["█", "#", "*", "@"].map((ch) => (
              <button
                key={ch}
                type="button"
                onClick={() => setGlyph(ch)}
                className={`min-h-11 flex-1 cursor-pointer rounded-2xl font-mono text-base font-black ${
                  glyph === ch
                    ? "bg-[#6D4AF6] text-white"
                    : "bg-[#F4F1FF] text-[#4F4A6D] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
                }`}
              >
                {ch}
              </button>
            ))}
          </div>
        </div>
      </ClayCard>

      <ClayCard className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
            ASCII Block Preview
          </h2>
          <CopyButton text={preview} label="Copy ASCII" disabled={!preview} />
        </div>
        <div className="overflow-x-auto rounded-2xl bg-[#1E1B3A] p-4 text-[#C4B5FD]">
          <pre className="font-mono text-xs leading-tight sm:text-sm">{preview}</pre>
        </div>
      </ClayCard>
    </div>
  );
}
