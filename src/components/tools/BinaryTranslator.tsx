"use client";

import { useState } from "react";
import { binaryToText, textToBinary } from "@/lib/fun/mini-tools";
import { ClayCard } from "@/components/ui/ClayCard";
import { CopyButton } from "@/components/ui/CopyButton";

export default function BinaryTranslator() {
  const [mode, setMode] = useState<"to-bin" | "to-text">("to-bin");
  const [input, setInput] = useState("");

  const decoded = mode === "to-text" ? binaryToText(input) : null;
  const output =
    mode === "to-bin"
      ? input
        ? textToBinary(input)
        : ""
      : decoded && decoded.ok
        ? decoded.text
        : "";

  return (
    <ClayCard className="space-y-5">
      <div className="inline-flex rounded-full bg-[#F3F0FF] p-1 dark:bg-[#1B1736]">
        {(
          [
            { id: "to-bin", label: "Text → Binary (8-bit UTF-8)" },
            { id: "to-text", label: "Binary → Text" },
          ] as const
        ).map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMode(m.id)}
            className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-extrabold ${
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
          <label htmlFor="bin-in" className="mb-1.5 block text-sm font-extrabold text-[#2D294E] dark:text-[#EAE6FF]">
            {mode === "to-bin" ? "Input Text" : "8-bit Binary String"}
          </label>
          <textarea
            id="bin-in"
            rows={6}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={mode === "to-bin" ? "Hello ClayTools!" : "01001000 01101001"}
            className="clay-input w-full resize-y p-3.5 font-mono text-base font-bold text-[#1E1B3A] sm:text-sm dark:text-white"
          />
          {decoded && !decoded.ok && input.trim() !== "" && (
            <p role="alert" className="mt-1.5 text-xs font-bold text-[#BE123C] dark:text-[#FDA4AF]">
              {decoded.error}
            </p>
          )}
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-sm font-extrabold text-[#2D294E] dark:text-[#EAE6FF]">
              Output
            </span>
            <CopyButton text={output} label="Copy" disabled={!output} />
          </div>
          <textarea
            aria-label="Binary translation output"
            rows={6}
            readOnly
            value={output}
            className="clay-input w-full resize-y bg-[#F5F2FF] p-3.5 font-mono text-base font-bold text-[#1E1B3A] sm:text-sm dark:bg-[#191632] dark:text-white"
          />
        </div>
      </div>
    </ClayCard>
  );
}
