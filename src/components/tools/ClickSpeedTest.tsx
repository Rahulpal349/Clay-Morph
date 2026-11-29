"use client";

import { useEffect, useRef, useState } from "react";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";

export default function ClickSpeedTest() {
  const [durationSec, setDurationSec] = useState(5);
  const [clicks, setClicks] = useState(0);
  const [timeLeftMs, setTimeLeftMs] = useState(5000);
  const [state, setState] = useState<"idle" | "running" | "done">("idle");
  const [rippleKey, setRippleKey] = useState(0);
  const startRef = useRef<number>(0);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
    };
  }, []);

  const reset = (sec = durationSec) => {
    if (timerRef.current !== null) window.clearInterval(timerRef.current);
    setDurationSec(sec);
    setClicks(0);
    setTimeLeftMs(sec * 1000);
    setState("idle");
  };

  const handleTap = () => {
    if (state === "done") return;

    setRippleKey((k) => k + 1);
    setClicks((c) => c + 1);

    if (state === "idle") {
      setState("running");
      startRef.current = performance.now();
      const totalMs = durationSec * 1000;
      timerRef.current = window.setInterval(() => {
        const elapsed = performance.now() - startRef.current;
        const left = Math.max(0, totalMs - elapsed);
        setTimeLeftMs(left);
        if (left <= 0) {
          if (timerRef.current !== null) window.clearInterval(timerRef.current);
          setState("done");
        }
      }, 40);
    }
  };

  const cps = (clicks / durationSec).toFixed(2);

  return (
    <ClayCard className="mx-auto max-w-2xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          {[5, 10].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => reset(s)}
              className={`min-h-10 cursor-pointer rounded-full px-4 py-1.5 text-xs font-extrabold ${
                durationSec === s
                  ? "bg-[#6D4AF6] text-white"
                  : "bg-[#F4F1FF] text-[#4F4A6D] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
              }`}
            >
              {s} Seconds
            </button>
          ))}
        </div>

        <div className="flex gap-4 text-sm font-black text-[#1E1B3A] tabular-nums dark:text-white">
          <span>Clicks: {clicks}</span>
          <span>{(timeLeftMs / 1000).toFixed(1)}s</span>
        </div>
      </div>

      <button
        type="button"
        onPointerDown={handleTap}
        className="relative flex min-h-60 w-full cursor-pointer flex-col items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-[#8B6DFF] to-[#6341EC] p-6 text-center text-white shadow-lg select-none active:scale-[0.99]"
      >
        {rippleKey > 0 && state === "running" && (
          <span
            key={rippleKey}
            aria-hidden="true"
            className="animate-pulse-ring pointer-events-none absolute h-32 w-32 rounded-full border-4 border-white/50"
          />
        )}

        {state === "idle" && (
          <>
            <p className="text-2xl font-black">Tap Anywhere Here to Start!</p>
            <p className="mt-1 text-sm font-semibold text-white/90">
              Timer begins automatically on your first tap.
            </p>
          </>
        )}
        {state === "running" && (
          <p className="text-6xl font-black tabular-nums">{clicks}</p>
        )}
        {state === "done" && (
          <div className="animate-tile-pop">
            <p className="text-5xl font-black tabular-nums">{cps} CPS</p>
            <p className="mt-2 text-sm font-bold text-white/90">
              {clicks} clicks in {durationSec} seconds!
            </p>
          </div>
        )}
      </button>

      {state === "done" && (
        <ClayButton onClick={() => reset()} className="w-full" withArrow>
          Try Again
        </ClayButton>
      )}
    </ClayCard>
  );
}
