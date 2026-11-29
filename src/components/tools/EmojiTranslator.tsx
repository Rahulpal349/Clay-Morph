"use client";

import { useState } from "react";
import { translateToEmoji } from "@/lib/fun/mini-tools";
import { ClayCard } from "@/components/ui/ClayCard";
import { CopyButton } from "@/components/ui/CopyButton";

export default function EmojiTranslator() {
  const [text, setText] = useState("");
  const [mode, setMode] = useState<"append" | "replace">("append");
  const output = text ? translateToEmoji(text, mode) : "";

  return (
    <ClayCard className="space-y-4">
      <div className="inline-flex rounded-full bg-[#F3F0FF] p-1 dark:bg-[#1B1736]">
        {(
          [
            { id: "append", label: "Add Emojis Beside Words" },
            { id: "replace", label: "Replace Matching Words" },
          ] as const
        ).map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMode(m.id)}
            className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-extrabold ${
              mode === m.id
                ? "bg-[#6D4AF6] text-white"
                : "text-[#4F4A6D] dark:text-[#C5BFE3]"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label htmlFor="emoji-in" className="mb-1.5 block text-sm font-extrabold text-[#2D294E] dark:text-[#EAE6FF]">
            Your Sentence
          </label>
          <textarea
            id="emoji-in"
            rows={6}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Try words like: love, pizza, coffee, star, rocket, happy, music, home…"
            className="clay-input w-full resize-y p-3.5 text-base font-bold text-[#1E1B3A] sm:text-sm dark:text-white"
          />
        </div>
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-sm font-extrabold text-[#2D294E] dark:text-[#EAE6FF]">
              Emoji Version
            </span>
            <CopyButton text={output} label="Copy" disabled={!output} />
          </div>
          <textarea
            aria-label="Emoji translated output"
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
