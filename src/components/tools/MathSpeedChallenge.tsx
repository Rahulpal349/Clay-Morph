"use client";

import { useEffect, useState } from "react";
import { generateMathQuestion } from "@/lib/fun/games";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";

export default function MathSpeedChallenge() {
  const [level, setLevel] = useState<"easy" | "medium" | "hard">("medium");
  const [phase, setPhase] = useState<"idle" | "playing" | "done">("idle");
  const [timeLeft, setTimeLeft] = useState(30);
  const [question, setQuestion] = useState(() => generateMathQuestion("medium"));
  const [input, setInput] = useState("");
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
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
    setStreak(0);
    setTimeLeft(30);
    setInput("");
    setQuestion(generateMathQuestion(nextLevel));
    setPhase("playing");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phase !== "playing" || !input.trim()) return;
    if (Number(input) === question.answer) {
      setScore((s) => s + 1);
      setStreak((st) => st + 1);
      setQuestion(generateMathQuestion(level));
      setInput("");
    } else {
      setStreak(0);
      setWrongShake((w) => w + 1);
      setInput("");
    }
  };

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
        <div className="flex gap-4 text-sm font-black text-[#1E1B3A] tabular-nums dark:text-white">
          <span>Score: {score}</span>
          <span>🔥 {streak}</span>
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
            Solve as many equations as you can in 30 seconds!
          </p>
          <ClayButton onClick={() => start()} withArrow>
            Start 30s Challenge
          </ClayButton>
        </div>
      )}

      {phase === "playing" && (
        <form key={wrongShake} onSubmit={handleSubmit} className="space-y-4 py-2">
          <div
            className={`rounded-3xl bg-[#F4F1FF] py-8 text-4xl font-black text-[#1E1B3A] tabular-nums dark:bg-[#1B1735] dark:text-white ${
              wrongShake > 0 ? "animate-clay-shake" : ""
            }`}
          >
            {question.prompt} = ?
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
            🏆 Time&apos;s Up! Score: {score}
          </p>
          <ClayButton onClick={() => start()} withArrow>
            Play Again
          </ClayButton>
        </div>
      )}
    </ClayCard>
  );
}
