"use client";

import { useEffect, useMemo, useState } from "react";
import { Lightbulb, Shuffle } from "lucide-react";
import { WORD_PUZZLES, scrambleWord } from "@/lib/fun/games";
import { useShuffleDeck } from "@/lib/fun/shuffle-bag";
import { useLocalState } from "@/lib/useLocalState";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";

type DiffFilter = "all" | "easy" | "medium" | "hard";

export default function WordScramble() {
  const [diffFilter, setDiffFilter] = useState<DiffFilter>("all");
  const { index: puzzleIdx, drawNext } = useShuffleDeck(
    WORD_PUZZLES.length,
    "word-scramble"
  );
  const [scrambled, setScrambled] = useState(() =>
    WORD_PUZZLES[0].word.split("").reverse().join("")
  );
  const [guess, setGuess] = useState("");
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useLocalState("claytools:scramble_best", 0);
  const [revealedCount, setRevealedCount] = useState(0);
  const [status, setStatus] = useState<"playing" | "won" | "wrong">("playing");
  const [showHint, setShowHint] = useState(false);

  const puzzle = WORD_PUZZLES[puzzleIdx] ?? WORD_PUZZLES[0];

  const allowedIndices = useMemo(
    () =>
      diffFilter === "all"
        ? undefined
        : WORD_PUZZLES.map((p, i) => (p.difficulty === diffFilter ? i : -1)).filter(
            (i) => i !== -1
          ),
    [diffFilter]
  );

  // Sync a fresh non-matching scramble whenever the active puzzle updates client-side
  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      setScrambled(scrambleWord(puzzle.word));
    });
    return () => window.cancelAnimationFrame(raf);
  }, [puzzle.word]);

  const loadNext = (overrideIndices = allowedIndices) => {
    const nextIdx = drawNext(overrideIndices);
    const nextWord = (WORD_PUZZLES[nextIdx] ?? WORD_PUZZLES[0]).word;
    setScrambled(scrambleWord(nextWord));
    setGuess("");
    setRevealedCount(0);
    setStatus("playing");
    setShowHint(false);
  };

  const handleDiffChange = (nextDiff: DiffFilter) => {
    setDiffFilter(nextDiff);
    const pool =
      nextDiff === "all"
        ? undefined
        : WORD_PUZZLES.map((p, i) => (p.difficulty === nextDiff ? i : -1)).filter(
            (i) => i !== -1
          );
    loadNext(pool);
  };

  const revealNextLetter = () => {
    const nextCount = Math.min(puzzle.word.length - 1, revealedCount + 1);
    setRevealedCount(nextCount);
    setGuess(puzzle.word.slice(0, nextCount));
    setStatus("playing");
  };

  const check = (e: React.FormEvent) => {
    e.preventDefault();
    if (guess.trim().toUpperCase() === puzzle.word) {
      const nextStreak = streak + 1;
      const pts = Math.max(5, 10 - revealedCount * 3) + Math.min(streak * 2, 10);
      setScore((s) => s + pts);
      setStreak(nextStreak);
      if (nextStreak > bestStreak) setBestStreak(nextStreak);
      setStatus("won");
    } else {
      setStreak(0);
      setStatus("wrong");
    }
  };

  return (
    <ClayCard className="mx-auto max-w-xl space-y-5 text-center">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {(["all", "easy", "medium", "hard"] as const).map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => handleDiffChange(d)}
              className={`min-h-9 cursor-pointer rounded-full px-3 py-1 text-xs font-extrabold capitalize ${
                diffFilter === d
                  ? "bg-[#6D4AF6] text-white"
                  : "bg-[#F4F1FF] text-[#4F4A6D] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
              }`}
            >
              {d}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3 text-xs font-black text-[#1E1B3A] tabular-nums dark:text-white">
          <span>Score: {score}</span>
          <span className="text-[#593CE0] dark:text-[#C4B5FD]">🔥 {streak} (Best {bestStreak})</span>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs font-extrabold">
        <span className="rounded-full bg-[#ECE8FF] px-3 py-1 text-[#5537DF] dark:bg-[#2E2759] dark:text-[#C4B5FD]">
          Topic: {puzzle.category} • {puzzle.difficulty.toUpperCase()}
        </span>
        <span className="text-[#615B80] dark:text-[#B4AED6]">
          {puzzle.word.length} Letters
        </span>
      </div>

      <div
        key={`${puzzleIdx}-${scrambled}`}
        className={`flex flex-wrap justify-center gap-2 py-3 ${
          status === "wrong" ? "animate-clay-shake" : ""
        }`}
      >
        {scrambled.split("").map((ch, idx) => (
          <button
            key={idx}
            type="button"
            disabled={status === "won"}
            onClick={() => {
              setGuess((g) => (g.length < puzzle.word.length ? g + ch : g));
              if (status === "wrong") setStatus("playing");
            }}
            style={{ animationDelay: `${idx * 40}ms` }}
            className="animate-tile-pop flex h-12 w-12 cursor-pointer items-center justify-center rounded-2xl bg-gradient-to-br from-[#F4F0FF] to-[#E2D9FF] text-xl font-black text-[#4F32D6] shadow-sm transition-transform hover:-translate-y-0.5 active:scale-95 sm:h-14 sm:w-14 dark:from-[#2E2759] dark:to-[#221C45] dark:text-[#C4B5FD]"
          >
            {ch}
          </button>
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
            🎉 Solved! {puzzle.word} ({puzzle.hint})
          </p>
          <ClayButton onClick={() => loadNext()} withArrow>
            Next Puzzle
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
            placeholder="Tap tiles or type your guess…"
            aria-label="Enter unscrambled word"
            className="clay-input min-h-12 w-full px-4 text-center text-base font-black tracking-widest text-[#1E1B3A] uppercase dark:text-white"
          />
          <div className="flex flex-wrap justify-center gap-2">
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
                <span>Reshuffle</span>
              </span>
            </ClayButton>
            <ClayButton
              type="button"
              variant="soft"
              onClick={revealNextLetter}
            >
              <span className="inline-flex items-center gap-1">
                <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Letter</span>
              </span>
            </ClayButton>
            <ClayButton
              type="button"
              variant="soft"
              onClick={() => setShowHint(true)}
            >
              Clue
            </ClayButton>
            <ClayButton
              type="button"
              variant="secondary"
              onClick={() => {
                setStreak(0);
                loadNext();
              }}
            >
              Skip
            </ClayButton>
          </div>
        </form>
      )}
    </ClayCard>
  );
}
