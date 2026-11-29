"use client";

import { useState } from "react";
import { FANCY_TEXT_STYLES } from "@/lib/fun/pickers-creative";
import { ClayCard } from "@/components/ui/ClayCard";
import { CopyButton } from "@/components/ui/CopyButton";
import { InputField } from "@/components/ui/InputField";

export default function FancyTextGenerator() {
  const [text, setText] = useState("");
  const preview = text || "ClayTools Fancy";

  return (
    <div className="space-y-6">
      <ClayCard>
        <InputField
          label="Type Text to Style"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type any word, bio, or heading…"
        />
      </ClayCard>

      <div className="grid gap-3.5 md:grid-cols-2">
        {FANCY_TEXT_STYLES.map((style) => {
          const rendered = style.transform(preview);
          return (
            <ClayCard
              key={style.id}
              padding="sm"
              className="flex items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <p className="text-[11px] font-extrabold tracking-wide text-[#615B80] uppercase dark:text-[#B4AED6]">
                  {style.label}
                </p>
                <p className="mt-1 truncate text-base font-bold text-[#1E1B3A] sm:text-lg dark:text-white">
                  {rendered}
                </p>
              </div>
              <CopyButton text={rendered} label="Copy" disabled={!text.trim()} />
            </ClayCard>
          );
        })}
      </div>
    </div>
  );
}
