"use client";

import { useEffect, useRef, useState } from "react";
import { Flag, Pause, Play, RotateCcw } from "lucide-react";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";

function formatElapsedMs(ms: number): string {
  const totalCs = Math.floor(ms / 10);
  const cs = totalCs % 100;
  const totalSec = Math.floor(totalCs / 100);
  const sec = totalSec % 60;
  const min = Math.floor(totalSec / 60) % 60;
  const hrs = Math.floor(totalSec / 3600);

  const pad = (n: number) => String(n).padStart(2, "0");
  return hrs > 0
    ? `${pad(hrs)}:${pad(min)}:${pad(sec)}.${pad(cs)}`
    : `${pad(min)}:${pad(sec)}.${pad(cs)}`;
}

export default function StopwatchTool() {
  const [running, setRunning] = useState(false);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [laps, setLaps] = useState<Array<{ num: number; splitMs: number; totalMs: number }>>([]);

  const startRef = useRef<number>(0);
  const accumulatedRef = useRef<number>(0);

  useEffect(() => {
    if (!running) return;
    startRef.current = performance.now();
    let rafId = 0;

    const tick = () => {
      setElapsedMs(accumulatedRef.current + (performance.now() - startRef.current));
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [running]);

  const handleToggle = () => {
    if (running) {
      accumulatedRef.current += performance.now() - startRef.current;
      setElapsedMs(accumulatedRef.current);
      setRunning(false);
    } else {
      setRunning(true);
    }
  };

  const handleLap = () => {
    const prevTotal = laps[0]?.totalMs ?? 0;
    const splitMs = Math.max(0, elapsedMs - prevTotal);
    setLaps((prev) => [
      { num: prev.length + 1, splitMs, totalMs: elapsedMs },
      ...prev,
    ]);
  };

  const handleReset = () => {
    setRunning(false);
    accumulatedRef.current = 0;
    setElapsedMs(0);
    setLaps([]);
  };

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="flex flex-col items-center justify-center text-center md:col-span-7" padding="lg">
        <span className="rounded-full bg-[#FFF5D6] px-3 py-1 text-xs font-extrabold text-[#B45309] dark:bg-[#45381B] dark:text-[#FDE047]">
          {running ? "Running" : elapsedMs > 0 ? "Paused" : "Ready"}
        </span>

        <p
          aria-live="off"
          className="mt-5 font-mono text-5xl font-black tracking-tight text-[#1E1B3A] tabular-nums sm:text-6xl dark:text-white"
        >
          {formatElapsedMs(elapsedMs)}
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <ClayButton onClick={handleToggle} size="lg">
            <span className="inline-flex items-center gap-2">
              {running ? (
                <>
                  <Pause className="h-4 w-4" aria-hidden="true" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" aria-hidden="true" />
                  <span>{elapsedMs > 0 ? "Resume" : "Start"}</span>
                </>
              )}
            </span>
          </ClayButton>

          <ClayButton
            variant="secondary"
            size="lg"
            onClick={handleLap}
            disabled={!running && elapsedMs === 0}
          >
            <span className="inline-flex items-center gap-2">
              <Flag className="h-4 w-4" aria-hidden="true" />
              <span>Lap</span>
            </span>
          </ClayButton>

          <ClayButton
            variant="soft"
            size="lg"
            onClick={handleReset}
            disabled={!running && elapsedMs === 0 && laps.length === 0}
          >
            <span className="inline-flex items-center gap-2">
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Reset</span>
            </span>
          </ClayButton>
        </div>
      </ClayCard>

      <ClayCard className="md:col-span-5">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Lap Times ({laps.length})
        </h2>

        {laps.length > 0 ? (
          <div className="mt-4 max-h-72 space-y-2 overflow-y-auto pr-1">
            {laps.map((lap) => (
              <div
                key={lap.num}
                className="flex items-center justify-between rounded-2xl bg-[#F8F6FF] px-4 py-2.5 text-sm dark:bg-[#1B1735]"
              >
                <span className="font-extrabold text-[#6246EA] dark:text-[#C4B5FD]">
                  Lap {lap.num}
                </span>
                <span className="font-mono font-bold text-[#6F6B8A] tabular-nums dark:text-[#A9A2CC]">
                  +{formatElapsedMs(lap.splitMs)}
                </span>
                <span className="font-mono font-black text-[#1E1B3A] tabular-nums dark:text-white">
                  {formatElapsedMs(lap.totalMs)}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-4 rounded-2xl bg-[#F8F6FF] p-4 text-sm font-semibold text-[#6F6B8A] dark:bg-[#1B1735] dark:text-[#A9A2CC]">
            Tap <strong>Lap</strong> while running to record split times without pausing the stopwatch.
          </p>
        )}
      </ClayCard>
    </div>
  );
}
