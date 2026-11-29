"use client";

import { useEffect, useRef, useState } from "react";
import { useLocalState } from "@/lib/useLocalState";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";

type Critter = "normal" | "golden" | "bomb";

function pickNextHole(prev: number | null): number {
  let next = Math.floor(Math.random() * 9);
  if (next === prev) next = (next + 1 + Math.floor(Math.random() * 8)) % 9;
  return next;
}

function pickCritter(remainingSec: number): Critter {
  const r = Math.random();
  if (remainingSec < 22 && r < 0.16) return "bomb";
  if (r < 0.34) return "golden";
  return "normal";
}

export default function WhackAMole() {
  const [highScore, setHighScore] = useLocalState("claytools:mole_best", 0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [activeHole, setActiveHole] = useState<number | null>(null);
  const [critter, setCritter] = useState<Critter>("normal");
  const [whacked, setWhacked] = useState<{ hole: number; text: string; isBad: boolean } | null>(
    null
  );
  const [state, setState] = useState<"idle" | "playing" | "done">("idle");

  const spawnTimerRef = useRef<number | null>(null);
  const clockRef = useRef<number | null>(null);
  const timeLeftRef = useRef(30);
  const activeHoleRef = useRef<number | null>(null);

  const stopAll = () => {
    if (spawnTimerRef.current !== null) window.clearTimeout(spawnTimerRef.current);
    if (clockRef.current !== null) window.clearInterval(clockRef.current);
    spawnTimerRef.current = null;
    clockRef.current = null;
  };

  useEffect(() => stopAll, []);

  const scheduleNextSpawn = () => {
    const rem = timeLeftRef.current;
    // Escalating pace: 840ms early down to ~500ms in final sprint
    const delayMs = Math.max(490, 500 + rem * 11);
    spawnTimerRef.current = window.setTimeout(() => {
      if (timeLeftRef.current <= 0) return;
      const next = pickNextHole(activeHoleRef.current);
      activeHoleRef.current = next;
      setActiveHole(next);
      setCritter(pickCritter(timeLeftRef.current));
      setWhacked(null);
      scheduleNextSpawn();
    }, delayMs);
  };

  const startGame = () => {
    stopAll();
    timeLeftRef.current = 30;
    setScore(0);
    setTimeLeft(30);
    setWhacked(null);
    setState("playing");

    const first = pickNextHole(null);
    activeHoleRef.current = first;
    setActiveHole(first);
    setCritter("normal");
    scheduleNextSpawn();

    clockRef.current = window.setInterval(() => {
      setTimeLeft((t) => {
        const nextT = t - 1;
        timeLeftRef.current = nextT;
        if (nextT <= 0) {
          stopAll();
          activeHoleRef.current = null;
          setActiveHole(null);
          setState("done");
          return 0;
        }
        return nextT;
      });
    }, 1000);
  };

  const whack = (holeIdx: number) => {
    if (state !== "playing" || activeHole !== holeIdx) return;
    const pts = critter === "bomb" ? -20 : critter === "golden" ? 30 : 10;
    const nextScore = Math.max(0, score + pts);
    setScore(nextScore);
    if (nextScore > highScore) setHighScore(nextScore);
    setWhacked({
      hole: holeIdx,
      text: critter === "bomb" ? "-20 💥" : `+${pts}!`,
      isBad: critter === "bomb",
    });
    activeHoleRef.current = null;
    setActiveHole(null);
  };

  return (
    <ClayCard className="mx-auto max-w-md space-y-5 text-center">
      <div className="flex items-center justify-between text-sm font-black text-[#1E1B3A] tabular-nums dark:text-white">
        <span>Score: {score}</span>
        <span className="text-[#593CE0] dark:text-[#C4B5FD]">Best: {highScore}</span>
        <span>{timeLeft}s</span>
      </div>

      <p className="text-xs font-bold text-[#5E597B] dark:text-[#B4AED6]">
        🐹 +10 pts • 👑 +30 pts • Dodge 💣 (-20 pts) as waves speed up!
      </p>

      <div className="grid grid-cols-3 gap-3 rounded-3xl bg-[#E8FAEF] p-4 dark:bg-[#193528]">
        {Array.from({ length: 9 }, (_, idx) => {
          const hasMole = state === "playing" && activeHole === idx;
          const badge = whacked?.hole === idx ? whacked : null;

          return (
            <button
              key={idx}
              type="button"
              onPointerDown={() => whack(idx)}
              aria-label={`Burrow ${idx + 1}`}
              className="relative flex h-24 cursor-pointer items-end justify-center overflow-hidden rounded-2xl bg-[#6B4F35]/20 p-2 select-none focus-visible:outline-2 focus-visible:outline-[#7C5CFC] dark:bg-black/35"
            >
              <span
                aria-hidden="true"
                className="h-4 w-full rounded-full bg-[#4A3525]/35 dark:bg-black/50"
              />

              <div
                aria-hidden="true"
                className={`absolute inset-x-0 bottom-2 flex flex-col items-center transition-transform duration-150 ${
                  hasMole ? "translate-y-0" : "translate-y-24"
                }`}
              >
                <span className="text-4xl">
                  {critter === "bomb" ? "💣" : critter === "golden" ? "👑" : "🐹"}
                </span>
              </div>

              {badge && (
                <span
                  className={`animate-float-up pointer-events-none absolute top-2 text-xs font-black ${
                    badge.isBad
                      ? "text-[#BE123C] dark:text-[#FDA4AF]"
                      : "text-[#15803D] dark:text-[#86EFAC]"
                  }`}
                >
                  {badge.text}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <ClayButton onClick={startGame} className="w-full" withArrow>
        {state === "idle" ? "Start 30s Whack" : state === "playing" ? "Restart" : "Play Again"}
      </ClayButton>
    </ClayCard>
  );
}
