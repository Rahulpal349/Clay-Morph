"use client";

import { useState } from "react";
import { Volume2 } from "lucide-react";
import { morseToText, textToMorse } from "@/lib/fun/mini-tools";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";
import { CopyButton } from "@/components/ui/CopyButton";

export default function MorseCodeTranslator() {
  const [mode, setMode] = useState<"to-morse" | "to-text">("to-morse");
  const [input, setInput] = useState("");

  const output = input.trim()
    ? mode === "to-morse"
      ? textToMorse(input)
      : morseToText(input)
    : "";

  const playMorse = () => {
    const morse = mode === "to-morse" ? output : input;
    if (!morse.trim()) return;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      let t = ctx.currentTime + 0.05;
      for (const ch of morse.slice(0, 60)) {
        if (ch === "." || ch === "-") {
          const dur = ch === "." ? 0.08 : 0.22;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.frequency.value = 640;
          gain.gain.setValueAtTime(0.12, t);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(t);
          osc.stop(t + dur);
          t += dur + 0.06;
        } else {
          t += 0.14;
        }
      }
    } catch {
      // Optional audio
    }
  };

  return (
    <ClayCard className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-full bg-[#F3F0FF] p-1 dark:bg-[#1B1736]">
          {(
            [
              { id: "to-morse", label: "Text → Morse" },
              { id: "to-text", label: "Morse → Text" },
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

        <ClayButton size="sm" variant="secondary" onClick={playMorse} disabled={!output}>
          <span className="inline-flex items-center gap-1.5">
            <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Play Audio</span>
          </span>
        </ClayButton>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label htmlFor="morse-in" className="mb-1.5 block text-sm font-extrabold text-[#2D294E] dark:text-[#EAE6FF]">
            {mode === "to-morse" ? "Plain Text" : "Morse Code (e.g. ... --- ...)"}
          </label>
          <textarea
            id="morse-in"
            rows={5}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={mode === "to-morse" ? "Type message here…" : "... --- ... / .... .."}
            className="clay-input w-full resize-y p-3.5 font-mono text-base font-bold text-[#1E1B3A] sm:text-sm dark:text-white"
          />
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <span className="text-sm font-extrabold text-[#2D294E] dark:text-[#EAE6FF]">
              Translated Output
            </span>
            <CopyButton text={output} label="Copy" disabled={!output} />
          </div>
          <textarea
            aria-label="Morse translation output"
            rows={5}
            readOnly
            value={output}
            className="clay-input w-full resize-y bg-[#F5F2FF] p-3.5 font-mono text-base font-bold text-[#1E1B3A] sm:text-sm dark:bg-[#191632] dark:text-white"
          />
        </div>
      </div>
    </ClayCard>
  );
}
