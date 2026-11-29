"use client";

import { useState } from "react";
import { WORD_PUZZLES } from "@/lib/fun/games";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
const MAX_WRONG = 6;

export default function HangmanGame() {
  const [puzzleIdx, setPuzzleIdx] = useState(0);
  const [guessed, setGuessed] = useState<string[]>([]);

  const puzzle = WORD_PUZZLES[puzzleIdx];
  const word = puzzle.word;

  const wrongGuesses = guessed.filter((l) => !word.includes(l));
  const wrongCount = wrongGuesses.length;
  const isLost = wrongCount >= MAX_WRONG;
  const isWon = word.split("").every((l) => guessed.includes(l));

  const nextGame = () => {
    setPuzzleIdx((i) => (i + 1) % WORD_PUZZLES.length);
    setGuessed([]);
  };

  const handleLetter = (letter: string) => {
    if (isWon || isLost || guessed.includes(letter)) return;
    setGuessed((prev) => [...prev, letter]);
  };

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 flex flex-col items-center justify-between space-y-4 text-center">
        <div className="flex w-full items-center justify-between text-xs font-extrabold">
          <span className="rounded-full bg-[#ECE8FF] px-3 py-1 text-[#5537DF] dark:bg-[#2E2759] dark:text-[#C4B5FD]">
            {puzzle.category}
          </span>
          <span className="text-[#5E597B] dark:text-[#B4AED6]">
            Mistakes: {wrongCount}/{MAX_WRONG}
          </span>
        </div>

        {/* Animated SVG Figure */}
        <svg viewBox="0 0 180 160" className="h-44 w-44 stroke-[#5537DF] dark:stroke-[#C4B5FD]" fill="none" strokeWidth="4" strokeLinecap="round">
          <path d="M20 150 H110 M45 150 V18 H115 V34" className="opacity-35" />
          {wrongCount >= 1 && <circle cx="115" cy="48" r="14" className="animate-tile-pop" />}
          {wrongCount >= 2 && <line x1="115" y1="62" x2="115" y2="104" />}
          {wrongCount >= 3 && <line x1="115" y1="74" x2="92" y2="92" />}
          {wrongCount >= 4 && <line x1="115" y1="74" x2="138" y2="92" />}
          {wrongCount >= 5 && <line x1="115" y1="104" x2="96" y2="132" />}
          {wrongCount >= 6 && <line x1="115" y1="104" x2="134" y2="132" />}
        </svg>

        <p className="text-xs font-bold text-[#5E597B] dark:text-[#B4AED6]">
          💡 Hint: {puzzle.hint}
        </p>
      </ClayCard>

      <ClayCard className="md:col-span-7 flex flex-col justify-between space-y-5 text-center">
        <div className="flex flex-wrap justify-center gap-2 py-2">
          {word.split("").map((ch, idx) => {
            const revealed = guessed.includes(ch) || isLost;
            return (
              <span
                key={idx}
                className={`flex h-11 w-9 items-center justify-center rounded-xl border-b-4 text-xl font-black sm:w-11 ${
                  isLost && !guessed.includes(ch)
                    ? "border-[#F43F5E] bg-[#FFE8F0] text-[#BE123C] dark:bg-[#462134] dark:text-[#FDA4AF]"
                    : revealed
                      ? "animate-tile-pop border-[#7C5CFC] bg-[#ECE8FF] text-[#1E1B3A] dark:bg-[#2E2759] dark:text-white"
                      : "border-[#CBD5E1] bg-[#F8F6FF] text-transparent dark:border-[#3F3A68] dark:bg-[#1B1735]"
                }`}
              >
                {revealed ? ch : "_"}
              </span>
            );
          })}
        </div>

        {(isWon || isLost) && (
          <div
            className={`animate-tile-pop rounded-2xl p-3 text-sm font-black ${
              isWon
                ? "bg-[#E4F8EC] text-[#15803D] dark:bg-[#1D3E2E] dark:text-[#86EFAC]"
                : "bg-[#FFE8F0] text-[#BE123C] dark:bg-[#462134] dark:text-[#FDA4AF]"
            }`}
          >
            {isWon ? "🎉 Word Solved!" : `Game Over! Word was ${word}.`}
          </div>
        )}

        <div className="grid grid-cols-7 gap-1.5 sm:grid-cols-9">
          {ALPHABET.map((letter) => {
            const used = guessed.includes(letter);
            const hit = used && word.includes(letter);
            const miss = used && !word.includes(letter);

            return (
              <button
                key={letter}
                type="button"
                disabled={used || isWon || isLost}
                onClick={() => handleLetter(letter)}
                className={`flex min-h-10 cursor-pointer items-center justify-center rounded-xl text-xs font-black transition-all active:scale-90 disabled:cursor-default ${
                  hit
                    ? "bg-[#22C55E] text-white"
                    : miss
                      ? "bg-[#F4F1FF] text-[#7A7596] opacity-40 dark:bg-[#1B1735]"
                      : "bg-[#F4F1FF] text-[#1E1B3A] hover:bg-[#ECE8FF] dark:bg-[#2A244D] dark:text-white"
                }`}
              >
                {letter}
              </button>
            );
          })}
        </div>

        <ClayButton onClick={nextGame} variant={isWon || isLost ? "primary" : "secondary"} className="w-full">
          {isWon || isLost ? "Next Word" : "Skip Word"}
        </ClayButton>
      </ClayCard>
    </div>
  );
}
