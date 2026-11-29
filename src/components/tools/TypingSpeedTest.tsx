"use client";

import { useEffect, useState } from "react";
import { RotateCcw } from "lucide-react";
import {
  TYPING_PROMPTS,
  generateProceduralTypingPrompt,
} from "@/lib/fun/games";
import { useShuffleDeck } from "@/lib/fun/shuffle-bag";
import { useLocalState } from "@/lib/useLocalState";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";

export default function TypingSpeedTest() {
  const [mode, setMode] = useState<"curated" | "procedural">("curated");
  const { index: promptIdx, drawNext } = useShuffleDeck(
    TYPING_PROMPTS.length,
    "typing-speed"
  );
  const [customPrompt, setCustomPrompt] = useState("");
  const [typed, setTyped] = useState("");
  const [startMs, setStartMs] = useState<number | null>(null);
  const [endMs, setEndMs] = useState<number | null>(null);
  const [nowMs, setNowMs] = useState(0);
  const [bestWpm, setBestWpm] = useLocalState("claytools:typing_best_wpm", 0);

  const target =
    mode === "procedural" && customPrompt
      ? customPrompt
      : TYPING_PROMPTS[promptIdx] ?? TYPING_PROMPTS[0];
  const finished = typed.length >= target.length;

  useEffect(() => {
    if (!startMs || finished) return;
    const id = window.setInterval(() => setNowMs(Date.now()), 150);
    return () => window.clearInterval(id);
  }, [startMs, finished]);

  const resetSame = () => {
    setTyped("");
    setStartMs(null);
    setEndMs(null);
    setNowMs(0);
  };

  const switchMode = (nextMode: "curated" | "procedural") => {
    setMode(nextMode);
    if (nextMode === "procedural") {
      setCustomPrompt(generateProceduralTypingPrompt());
    } else {
      drawNext();
    }
    resetSame();
  };

  const nextSentence = () => {
    if (mode === "procedural") {
      setCustomPrompt(generateProceduralTypingPrompt());
    } else {
      drawNext();
    }
    resetSame();
  };

  const handleInput = (val: string) => {
    const trimmed = val.slice(0, target.length);
    const now = Date.now();
    const effectiveStart = !startMs && trimmed.length > 0 ? now : startMs;
    if (!startMs && trimmed.length > 0) {
      setStartMs(now);
      setNowMs(now);
    }
    setTyped(trimmed);
    if (trimmed.length >= target.length && !endMs) {
      setEndMs(now);
      if (effectiveStart) {
        const secs = Math.max(0.5, (now - effectiveStart) / 1000);
        let hits = 0;
        for (let i = 0; i < trimmed.length; i++) {
          if (trimmed[i] === target[i]) hits++;
        }
        const finalWpm = Math.round((hits / 5 / secs) * 60);
        if (finalWpm > bestWpm) setBestWpm(finalWpm);
      }
    }
  };

  const elapsedSec = startMs
    ? Math.max(0.5, ((endMs ?? nowMs) - startMs) / 1000)
    : 0;
  let correctChars = 0;
  for (let i = 0; i < typed.length; i++) {
    if (typed[i] === target[i]) correctChars++;
  }
  const wpm = elapsedSec > 0 ? Math.round((correctChars / 5 / elapsedSec) * 60) : 0;
  const accuracy =
    typed.length > 0 ? Math.round((correctChars / typed.length) * 100) : 100;

  return (
    <ClayCard className="mx-auto max-w-3xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1.5">
          {(
            [
              { id: "curated", label: "Story Passages" },
              { id: "procedural", label: "Endless Procedural" },
            ] as const
          ).map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => switchMode(m.id)}
              className={`min-h-9 cursor-pointer rounded-full px-3.5 py-1 text-xs font-extrabold ${
                mode === m.id
                  ? "bg-[#6D4AF6] text-white"
                  : "bg-[#F4F1FF] text-[#4F4A6D] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
        <span className="text-xs font-black text-[#593CE0] dark:text-[#C4B5FD]">
          Best: {bestWpm} WPM
        </span>
      </div>

      <div className="grid grid-cols-3 gap-3 text-center">
        <div className="rounded-2xl bg-[#ECE8FF] p-3.5 dark:bg-[#2E2759]">
          <p className="text-[11px] font-extrabold text-[#5537DF] uppercase dark:text-[#C4B5FD]">
            Speed
          </p>
          <p className="text-2xl font-black text-[#1E1B3A] tabular-nums dark:text-white">
            {wpm} WPM
          </p>
        </div>
        <div className="rounded-2xl bg-[#E4F8EC] p-3.5 dark:bg-[#1D3E2E]">
          <p className="text-[11px] font-extrabold text-[#15803D] uppercase dark:text-[#86EFAC]">
            Accuracy
          </p>
          <p className="text-2xl font-black text-[#1E1B3A] tabular-nums dark:text-white">
            {accuracy}%
          </p>
        </div>
        <div className="rounded-2xl bg-[#FFF3DC] p-3.5 dark:bg-[#443118]">
          <p className="text-[11px] font-extrabold text-[#B45309] uppercase dark:text-[#FDE047]">
            Progress
          </p>
          <p className="text-2xl font-black text-[#1E1B3A] tabular-nums dark:text-white">
            {Math.round((typed.length / target.length) * 100)}%
          </p>
        </div>
      </div>

      <div
        aria-label="Prompt sentence"
        className="rounded-2xl bg-[#F8F6FF] p-5 font-mono text-base leading-relaxed font-bold sm:text-lg dark:bg-[#1B1735]"
      >
        {Array.from(target).map((char, idx) => {
          const isTyped = idx < typed.length;
          const isCurrent = idx === typed.length;
          const match = isTyped && typed[idx] === char;

          return (
            <span
              key={idx}
              className={
                isTyped
                  ? match
                    ? "text-[#15803D] dark:text-[#86EFAC]"
                    : "rounded bg-[#FFE4E6] text-[#BE123C] dark:bg-[#4C1D2C] dark:text-[#FDA4AF]"
                  : isCurrent
                    ? "border-b-2 border-[#7C5CFC] text-[#1E1B3A] dark:text-white"
                    : "text-[#7A7596] dark:text-[#8E88B5]"
              }
            >
              {char}
            </span>
          );
        })}
      </div>

      <input
        type="text"
        value={typed}
        disabled={finished}
        onChange={(e) => handleInput(e.target.value)}
        placeholder="Start typing the sentence above…"
        aria-label="Type the prompt sentence here"
        className="clay-input min-h-12 w-full px-4 py-3 text-base font-bold text-[#1E1B3A] dark:text-white"
      />

      <div className="flex flex-wrap items-center justify-between gap-2">
        <ClayButton variant="secondary" size="sm" onClick={resetSame}>
          <span className="inline-flex items-center gap-1.5">
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Restart Same</span>
          </span>
        </ClayButton>
        <ClayButton size="sm" onClick={nextSentence} withArrow>
          New Prompt
        </ClayButton>
      </div>
    </ClayCard>
  );
}
