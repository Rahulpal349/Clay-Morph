"use client";

import { useEffect, useRef, useState } from "react";
import { useLocalState } from "@/lib/useLocalState";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";

export default function WhackAMole() {
  const [highScore, setHighScore] = useLocalState("claytools:mole_best", 0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [activeHole, setActiveHole] = useState<number | null>(null);
  const [isGolden, setIsGolden] = useState(false);
  const [whackedHole, setWhackedHole] = useState<number | null>(null);
  const [state, setState] = useState<"idle" | "playing" | "done">("idle");

  const spawnTimerRef = useRef<number | null>(null);
  const clockRef = useRef<number | null>(null);

  const stopAll = () => {
    if (spawnTimerRef.current !== null) window.clearInterval(spawnTimerRef.current);
    if (clockRef.current !== null) window.clearInterval(clockRef.current);
    spawnTimerRef.current = null;
    clockRef.current = null;
  };

  useEffect(() => stopAll, []);

  const startGame = () => {
    stopAll();
    setScore(0);
    setTimeLeft(30);
    setWhackedHole(null);
    setState("playing");
    const first = Math.floor(Math.random() * 9);
    setActiveHole(first);
    setIsGolden(Math.random() < 0.2);

    spawnTimerRef.current = window.setInterval(() => {
      setWhackedHole(null);
      setActiveHole((prev) => {
        let next = Math.floor(Math.random() * 9);
        if (next === prev) next = (next + 3) % 9;
        return next;
      });
      setIsGolden(Math.random() < 0.18);
    }, 780);

    clockRef.current = window.setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          stopAll();
          setActiveHole(null);
          setState("done");
          return 0;
        }
        return t - 1;
      });
    }, 1000);
  };

  const whack = (holeIdx: number) => {
    if (state !== "playing" || activeHole !== holeIdx) return;
    const pts = isGolden ? 30 : 10;
    const nextScore = score + pts;
    setScore(nextScore);
    if (nextScore > highScore) setHighScore(nextScore);
    setWhackedHole(holeIdx);
    setActiveHole(null);
  };

  return (
    <ClayCard className="mx-auto max-w-md space-y-5 text-center">
      <div className="flex items-center justify-between text-sm font-black text-[#1E1B3A] tabular-nums dark:text-white">
        <span>Score: {score}</span>
        <span className="text-[#593CE0] dark:text-[#C4B5FD]">Best: {highScore}</span>
        <span>{timeLeft}s</span>
      </div>

      <div className="grid grid-cols-3 gap-3 rounded-3xl bg-[#E8FAEF] p-4 dark:bg-[#193528]">
        {Array.from({ length: 9 }, (_, idx) => {
          const hasMole = state === "playing" && activeHole === idx;
          const popped = whackedHole === idx;

          return (
            <button
              key={idx}
              type="button"
              onPointerDown={() => whack(idx)}
              aria-label={`Burrow ${idx + 1}`}
              className="relative flex h-24 cursor-pointer items-end justify-center overflow-hidden rounded-2xl bg-[#6B4F35]/20 p-2 select-none focus-visible:outline-2 focus-visible:outline-[#7C5CFC] dark:bg-black/35"
            >
              {/* Burrow rim */}
              <span
                aria-hidden="true"
                className="h-4 w-full rounded-full bg-[#4A3525]/35 dark:bg-black/50"
              />

              {/* Pop-up Clay Mole */}
              <div
                aria-hidden="true"
                className={`absolute inset-x-0 bottom-2 flex flex-col items-center transition-transform duration-150 ${
                  hasMole ? "translate-y-0" : "translate-y-24"
                }`}
              >
                <span className="text-4xl">{isGolden ? "👑" : "🐹"}</span>
              </div>

              {popped && (
                <span className="animate-float-up pointer-events-none absolute top-2 text-xs font-black text-[#15803D] dark:text-[#86EFAC]">
                  +{isGolden ? 30 : 10}!
                </span>
              )}
            </button>
          );
        })}
      </div>

      <ClayButton onClick={startGame} className="w-full" withArrow>
        {state === "idle"
          ? "Start 30s Whack-a-Mole"
          : state === "done"
            ? `Final Score: ${score} — Play Again`
            : "Restart"}
      </ClayButton>
    </ClayCard>
  );
}
