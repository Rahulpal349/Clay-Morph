"use client";

import { useEffect, useState } from "react";
import { type MathQuestion, generateMathQuestion } from "@/lib/fun/games";
import { useLocalState } from "@/lib/useLocalState";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";

const INITIAL_QUESTION: MathQuestion = { prompt: "12 + 15", answer: 27 };

export default function MathSpeedChallenge() {
  const [level, setLevel] = useState<"easy" | "medium" | "hard">("medium");
  const [phase, setPhase] = useState<"idle" | "playing" | "done">("idle");
  const [timeLeft, setTimeLeft] = useState(30);
  const [question, setQuestion] = useState<MathQuestion>(INITIAL_QUESTION);
  const [input, setInput] = useState("");
  const [score, setScore] = useState(0);
  const [solvedCount, setSolvedCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestScore, setBestScore] = useLocalState("claytools:math_best", 0);
  const [wrongShake, setWrongShake] = useState(0);

  useEffect(() => {
    if (phase !== "playing") return;
    const id = window.setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          setPhase("done");
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase]);

  const start = (nextLevel = level) => {
    setLevel(nextLevel);
    setScore(0);
    setSolvedCount(0);
    setStreak(0);
    setTimeLeft(30);
    setInput("");
    setQuestion(generateMathQuestion(nextLevel, 0, question.prompt));
    setPhase("playing");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phase !== "playing" || !input.trim()) return;
    if (Number(input) === question.answer) {
      const nextStreak = streak + 1;
      const multiplier = nextStreak >= 6 ? 3 : nextStreak >= 3 ? 2 : 1;
      const nextScore = score + 10 * multiplier;
      setScore(nextScore);
      setSolvedCount((c) => c + 1);
      setStreak(nextStreak);
      if (nextScore > bestScore) setBestScore(nextScore);
      setQuestion(generateMathQuestion(level, nextStreak, question.prompt));
      setInput("");
    } else {
      setStreak(0);
      setWrongShake((w) => w + 1);
      setInput("");
    }
  };

  const multiplier = streak >= 6 ? 3 : streak >= 3 ? 2 : 1;

  return (
    <ClayCard className="mx-auto max-w-xl space-y-5 text-center">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1.5">
          {(["easy", "medium", "hard"] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              disabled={phase === "playing"}
              onClick={() => setLevel(lvl)}
              className={`min-h-10 cursor-pointer rounded-full px-3.5 py-1 text-xs font-extrabold capitalize disabled:opacity-55 ${
                level === lvl
                  ? "bg-[#6D4AF6] text-white"
                  : "bg-[#F4F1FF] text-[#4F4A6D] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-3 text-xs font-black text-[#1E1B3A] tabular-nums dark:text-white">
          <span>Score: {score}</span>
          <span>🔥 {streak} ({multiplier}x)</span>
          <span className="text-[#593CE0] dark:text-[#C4B5FD]">Best: {bestScore}</span>
          <span>{timeLeft}s</span>
        </div>
      </div>

      {phase === "playing" && (
        <div className="h-2.5 overflow-hidden rounded-full bg-[#EFEAFF] dark:bg-[#2A244D]">
          <div
            className="h-full bg-gradient-to-r from-[#8B6DFF] to-[#22C55E] transition-all duration-1000 linear"
            style={{ width: `${(timeLeft / 30) * 100}%` }}
          />
        </div>
      )}

      {phase === "idle" && (
        <div className="space-y-4 py-6">
          <p className="text-lg font-extrabold text-[#1E1B3A] dark:text-white">
            Adaptive speed math with combos, division &amp; mystery-number twists!
          </p>
          <ClayButton onClick={() => start()} withArrow>
            Start 30s Challenge
          </ClayButton>
        </div>
      )}

      {phase === "playing" && (
        <form key={wrongShake} onSubmit={handleSubmit} className="space-y-4 py-2">
          <div
            className={`rounded-3xl bg-[#F4F1FF] py-7 text-4xl font-black text-[#1E1B3A] tabular-nums dark:bg-[#1B1735] dark:text-white ${
              wrongShake > 0 ? "animate-clay-shake" : ""
            }`}
          >
            {question.tag && (
              <span className="mb-2 inline-block rounded-full bg-[#FFE8F0] px-3 py-0.5 text-[11px] font-extrabold text-[#BE123C] dark:bg-[#462134] dark:text-[#FDA4AF]">
                {question.tag} • Bonus Twist
              </span>
            )}
            <div>
              {question.prompt.includes("=")
                ? question.prompt
                : `${question.prompt} = ?`}
            </div>
          </div>

          <div className="flex gap-2.5">
            <input
              type="text"
              inputMode="numeric"
              autoFocus
              value={input}
              onChange={(e) => setInput(e.target.value.replace(/[^\d-]/g, ""))}
              placeholder="Answer"
              aria-label="Enter math answer"
              className="clay-input min-h-12 flex-1 px-4 text-center text-xl font-black text-[#1E1B3A] dark:text-white"
            />
            <ClayButton type="submit" withArrow>
              Go
            </ClayButton>
          </div>
        </form>
      )}

      {phase === "done" && (
        <div className="animate-tile-pop space-y-4 rounded-3xl bg-[#E4F8EC] p-6 dark:bg-[#1D3E2E]">
          <p className="text-3xl font-black text-[#15803D] dark:text-[#86EFAC]">
            🏆 Score: {score} ({solvedCount} solved)
          </p>
          <ClayButton onClick={() => start()} withArrow>
            Play Again
          </ClayButton>
        </div>
      )}
    </ClayCard>
  );
}
