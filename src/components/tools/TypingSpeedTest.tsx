"use client";

import { useEffect, useState } from "react";
import { RotateCcw } from "lucide-react";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";

const PROMPTS = [
  "The quick brown fox jumps cleanly over the lazy violet hound while stars shimmer above.",
  "Fast fingers glide across smooth keys when focus meets calm steady breathing.",
  "Every small puzzle sharpens curiosity and turns ordinary afternoons into playful victories.",
];

export default function TypingSpeedTest() {
  const [promptIdx, setPromptIdx] = useState(0);
  const [typed, setTyped] = useState("");
  const [startMs, setStartMs] = useState<number | null>(null);
  const [endMs, setEndMs] = useState<number | null>(null);
  const [nowMs, setNowMs] = useState(0);

  const target = PROMPTS[promptIdx];
  const finished = typed.length >= target.length;

  useEffect(() => {
    if (!startMs || finished) return;
    const id = window.setInterval(() => setNowMs(Date.now()), 150);
    return () => window.clearInterval(id);
  }, [startMs, finished]);

  const handleInput = (val: string) => {
    const trimmed = val.slice(0, target.length);
    const now = Date.now();
    if (!startMs && trimmed.length > 0) {
      setStartMs(now);
      setNowMs(now);
    }
    setTyped(trimmed);
    if (trimmed.length >= target.length && !endMs) {
      setEndMs(now);
    }
  };

  const reset = (nextIdx = promptIdx) => {
    setPromptIdx(nextIdx);
    setTyped("");
    setStartMs(null);
    setEndMs(null);
    setNowMs(0);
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
        <ClayButton variant="secondary" size="sm" onClick={() => reset(promptIdx)}>
          <span className="inline-flex items-center gap-1.5">
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Restart</span>
          </span>
        </ClayButton>
        <ClayButton
          size="sm"
          onClick={() => reset((promptIdx + 1) % PROMPTS.length)}
          withArrow
        >
          Next Sentence
        </ClayButton>
      </div>
    </ClayCard>
  );
}
