"use client";

import { useEffect, useRef, useState } from "react";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";

type Phase = "idle" | "waiting" | "go" | "too-soon" | "result";

export default function ReactionTimeTest() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [lastMs, setLastMs] = useState<number | null>(null);
  const [attempts, setAttempts] = useState<number[]>([]);
  const timerRef = useRef<number | null>(null);
  const startPerfRef = useRef<number>(0);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const startRound = () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setPhase("waiting");
    const delay = 1400 + Math.floor(Math.random() * 2400);
    timerRef.current = window.setTimeout(() => {
      startPerfRef.current = performance.now();
      setPhase("go");
      timerRef.current = null;
    }, delay);
  };

  const handlePadTap = () => {
    if (phase === "idle" || phase === "too-soon" || phase === "result") {
      startRound();
      return;
    }
    if (phase === "waiting") {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      setPhase("too-soon");
      return;
    }
    if (phase === "go") {
      const elapsed = Math.max(1, Math.round(performance.now() - startPerfRef.current));
      setLastMs(elapsed);
      setAttempts((prev) => [elapsed, ...prev].slice(0, 5));
      setPhase("result");
    }
  };

  const avgMs =
    attempts.length > 0
      ? Math.round(attempts.reduce((a, b) => a + b, 0) / attempts.length)
      : null;

  const padStyle =
    phase === "waiting"
      ? "bg-gradient-to-br from-[#F43F5E] to-[#BE123C] text-white"
      : phase === "go"
        ? "bg-gradient-to-br from-[#22C55E] to-[#15803D] text-white scale-[1.01]"
        : phase === "too-soon"
          ? "animate-clay-shake bg-gradient-to-br from-[#F97316] to-[#C2410C] text-white"
          : "bg-gradient-to-br from-[#8B6DFF] to-[#6341EC] text-white";

  return (
    <ClayCard className="mx-auto max-w-2xl space-y-5">
      <button
        type="button"
        onPointerDown={handlePadTap}
        className={`flex min-h-64 w-full cursor-pointer flex-col items-center justify-center rounded-3xl p-6 text-center shadow-lg transition-all select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7C5CFC] ${padStyle}`}
      >
        {phase === "idle" && (
          <>
            <span className="text-5xl" aria-hidden="true">⚡</span>
            <p className="mt-3 text-2xl font-black">Tap to Test Your Reflexes</p>
            <p className="mt-1 text-sm font-semibold text-white/90">
              Wait for green, then tap as fast as possible.
            </p>
          </>
        )}
        {phase === "waiting" && (
          <>
            <p className="animate-pulse text-3xl font-black">Wait for Green…</p>
            <p className="mt-1 text-sm font-bold text-white/90">Do not tap yet!</p>
          </>
        )}
        {phase === "go" && (
          <p className="animate-tile-pop text-5xl font-black tracking-wide">
            TAP NOW!
          </p>
        )}
        {phase === "too-soon" && (
          <>
            <p className="text-3xl font-black">Too Soon!</p>
            <p className="mt-1 text-sm font-bold text-white/90">Tap to try that round again.</p>
          </>
        )}
        {phase === "result" && lastMs !== null && (
          <div className="animate-tile-pop">
            <p className="text-5xl font-black tabular-nums">{lastMs} ms</p>
            <p className="mt-2 text-sm font-bold text-white/90">
              {lastMs < 200 ? "🚀 Lightning reflexes!" : lastMs < 280 ? "✨ Fast!" : "👍 Good — tap to go again"}
            </p>
          </div>
        )}
      </button>

      {attempts.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#F8F6FF] p-4 dark:bg-[#1B1735]">
          <div>
            <p className="text-xs font-extrabold text-[#615B80] uppercase dark:text-[#B4AED6]">
              Average ({attempts.length} rounds)
            </p>
            <p className="text-xl font-black text-[#1E1B3A] tabular-nums dark:text-white">
              {avgMs} ms
            </p>
          </div>
          <ClayButton
            size="sm"
            variant="soft"
            onClick={() => {
              setAttempts([]);
              setLastMs(null);
              setPhase("idle");
            }}
          >
            Clear History
          </ClayButton>
        </div>
      )}
    </ClayCard>
  );
}
