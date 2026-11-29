"use client";

import { useState } from "react";
import { Shuffle } from "lucide-react";
import { WORD_PUZZLES, scrambleWord } from "@/lib/fun/games";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";

export default function WordScramble() {
  const [puzzleIdx, setPuzzleIdx] = useState(0);
  const [scrambled, setScrambled] = useState(() => scrambleWord(WORD_PUZZLES[0].word));
  const [guess, setGuess] = useState("");
  const [score, setScore] = useState(0);
  const [status, setStatus] = useState<"playing" | "won" | "wrong">("playing");
  const [showHint, setShowHint] = useState(false);

  const puzzle = WORD_PUZZLES[puzzleIdx];

  const loadNext = (idx = (puzzleIdx + 1) % WORD_PUZZLES.length) => {
    setPuzzleIdx(idx);
    setScrambled(scrambleWord(WORD_PUZZLES[idx].word));
    setGuess("");
    setStatus("playing");
    setShowHint(false);
  };

  const check = (e: React.FormEvent) => {
    e.preventDefault();
    if (guess.trim().toUpperCase() === puzzle.word) {
      setScore((s) => s + 1);
      setStatus("won");
    } else {
      setStatus("wrong");
    }
  };

  return (
    <ClayCard className="mx-auto max-w-xl space-y-5 text-center">
      <div className="flex items-center justify-between">
        <span className="rounded-full bg-[#ECE8FF] px-3 py-1 text-xs font-extrabold text-[#5537DF] dark:bg-[#2E2759] dark:text-[#C4B5FD]">
          Topic: {puzzle.category}
        </span>
        <span className="text-sm font-black text-[#1E1B3A] dark:text-white">
          Solved: {score}
        </span>
      </div>

      <div
        key={scrambled}
        className={`flex flex-wrap justify-center gap-2 py-4 ${
          status === "wrong" ? "animate-clay-shake" : ""
        }`}
      >
        {scrambled.split("").map((ch, idx) => (
          <span
            key={idx}
            style={{ animationDelay: `${idx * 45}ms` }}
            className="animate-tile-pop flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F4F0FF] to-[#E2D9FF] text-xl font-black text-[#4F32D6] shadow-sm sm:h-14 sm:w-14 dark:from-[#2E2759] dark:to-[#221C45] dark:text-[#C4B5FD]"
          >
            {ch}
          </span>
        ))}
      </div>

      {showHint && (
        <p className="animate-clay-reveal text-xs font-bold text-[#5E597B] dark:text-[#B4AED6]">
          💡 Hint: {puzzle.hint}
        </p>
      )}

      {status === "won" ? (
        <div className="animate-tile-pop space-y-3 rounded-2xl bg-[#E4F8EC] p-4 dark:bg-[#1D3E2E]">
          <p className="text-lg font-black text-[#15803D] dark:text-[#86EFAC]">
            🎉 Correct! The word was {puzzle.word}!
          </p>
          <ClayButton onClick={() => loadNext()} withArrow>
            Next Word
          </ClayButton>
        </div>
      ) : (
        <form onSubmit={check} className="space-y-3">
          <input
            type="text"
            value={guess}
            onChange={(e) => {
              setGuess(e.target.value);
              if (status === "wrong") setStatus("playing");
            }}
            placeholder="Unscramble the word…"
            aria-label="Enter unscrambled word"
            className="clay-input min-h-12 w-full px-4 text-center text-base font-black tracking-widest text-[#1E1B3A] uppercase dark:text-white"
          />
          <div className="flex flex-wrap justify-center gap-2.5">
            <ClayButton type="submit" withArrow>
              Check Word
            </ClayButton>
            <ClayButton
              type="button"
              variant="secondary"
              onClick={() => setScrambled(scrambleWord(puzzle.word))}
            >
              <span className="inline-flex items-center gap-1.5">
                <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Shuffle</span>
              </span>
            </ClayButton>
            <ClayButton
              type="button"
              variant="soft"
              onClick={() => setShowHint(true)}
            >
              Hint
            </ClayButton>
          </div>
        </form>
      )}
    </ClayCard>
  );
}
