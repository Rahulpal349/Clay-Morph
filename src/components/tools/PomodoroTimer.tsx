"use client";

import { useEffect, useState } from "react";
import { Coffee, Flame, Pause, Play, RotateCcw } from "lucide-react";
import { playCompletionChime } from "@/lib/audio";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";

type PomodoroPhase = "focus" | "short-break" | "long-break";

const PHASES: Record<PomodoroPhase, { label: string; minutes: number }> = {
  focus: { label: "Focus Session", minutes: 25 },
  "short-break": { label: "Short Break", minutes: 5 },
  "long-break": { label: "Long Break", minutes: 15 },
};

export default function PomodoroTimer() {
  const [phase, setPhase] = useState<PomodoroPhase>("focus");
  const [remainingSeconds, setRemainingSeconds] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [completedPomodoros, setCompletedPomodoros] = useState(0);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          setRunning(false);
          playCompletionChime();
          if (phase === "focus") {
            setCompletedPomodoros((c) => c + 1);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, phase]);

  const switchPhase = (nextPhase: PomodoroPhase) => {
    setRunning(false);
    setPhase(nextPhase);
    setRemainingSeconds(PHASES[nextPhase].minutes * 60);
  };

  const totalSec = PHASES[phase].minutes * 60;
  const pct = Math.round((remainingSeconds / totalSec) * 100);
  const mins = Math.floor(remainingSeconds / 60);
  const secs = remainingSeconds % 60;

  return (
    <ClayCard className="mx-auto max-w-2xl text-center" padding="lg">
      <div className="flex flex-wrap justify-center gap-2">
        {(Object.keys(PHASES) as PomodoroPhase[]).map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => switchPhase(p)}
            className={`cursor-pointer rounded-full px-4 py-2 text-xs font-extrabold transition-all ${
              phase === p
                ? "bg-[#7C5CFC] text-white shadow-[0_8px_16px_-6px_rgba(124,92,252,0.55)]"
                : "bg-[#F4F1FF] text-[#5B5579] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
            }`}
          >
            {PHASES[p].label} ({PHASES[p].minutes}m)
          </button>
        ))}
      </div>

      <div className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-[#FFF5D6] px-3.5 py-1 text-xs font-extrabold text-[#B45309] dark:bg-[#45381B] dark:text-[#FDE047]">
        {phase === "focus" ? (
          <Flame className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <Coffee className="h-3.5 w-3.5" aria-hidden="true" />
        )}
        <span>
          {PHASES[phase].label} • {completedPomodoros} completed today
        </span>
      </div>

      <p className="mt-5 font-mono text-6xl font-black tracking-tight text-[#1E1B3A] tabular-nums sm:text-7xl dark:text-white">
        {String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}
      </p>

      <div className="mx-auto mt-5 h-3 max-w-sm overflow-hidden rounded-full bg-[#EAE4FF] p-0.5 dark:bg-[#2C2654]">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#8769FF] to-[#22C55E] transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>

      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <ClayButton
          size="lg"
          onClick={() => {
            if (remainingSeconds === 0) setRemainingSeconds(totalSec);
            setRunning((r) => !r);
          }}
        >
          <span className="inline-flex items-center gap-2">
            {running ? (
              <>
                <Pause className="h-4 w-4" aria-hidden="true" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="h-4 w-4" aria-hidden="true" />
                <span>{remainingSeconds === 0 ? "Restart" : "Start"}</span>
              </>
            )}
          </span>
        </ClayButton>

        <ClayButton
          variant="soft"
          size="lg"
          onClick={() => switchPhase(phase)}
        >
          <span className="inline-flex items-center gap-2">
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Reset</span>
          </span>
        </ClayButton>
      </div>
    </ClayCard>
  );
}
