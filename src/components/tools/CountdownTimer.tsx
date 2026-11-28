"use client";

import { useEffect, useState } from "react";
import { BellRing, Pause, Play, RotateCcw } from "lucide-react";
import { playCompletionChime } from "@/lib/audio";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";
import { InputField } from "@/components/ui/InputField";

function formatClock(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const secs = s % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return hrs > 0 ? `${pad(hrs)}:${pad(mins)}:${pad(secs)}` : `${pad(mins)}:${pad(secs)}`;
}

export default function CountdownTimer() {
  const [hours, setHours] = useState("0");
  const [minutes, setMinutes] = useState("5");
  const [seconds, setSeconds] = useState("0");

  const configuredSeconds = Math.max(
    1,
    (Math.max(0, Number(hours) || 0) * 3600) +
      (Math.max(0, Number(minutes) || 0) * 60) +
      Math.max(0, Number(seconds) || 0)
  );

  const [remainingSeconds, setRemainingSeconds] = useState(300);
  const [totalSeconds, setTotalSeconds] = useState(300);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          setRunning(false);
          setFinished(true);
          playCompletionChime();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const applyPreset = (mins: number) => {
    setRunning(false);
    setFinished(false);
    setHours("0");
    setMinutes(String(mins));
    setSeconds("0");
    setRemainingSeconds(mins * 60);
    setTotalSeconds(mins * 60);
  };

  const applyCustom = () => {
    setRunning(false);
    setFinished(false);
    setRemainingSeconds(configuredSeconds);
    setTotalSeconds(configuredSeconds);
  };

  const progress =
    totalSeconds > 0 ? Math.round((remainingSeconds / totalSeconds) * 100) : 0;

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-4">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Set Duration
        </h2>

        <div className="grid grid-cols-3 gap-2.5">
          <InputField
            label="Hours"
            type="number"
            min={0}
            max={99}
            value={hours}
            onChange={(e) => setHours(e.target.value)}
          />
          <InputField
            label="Minutes"
            type="number"
            min={0}
            max={59}
            value={minutes}
            onChange={(e) => setMinutes(e.target.value)}
          />
          <InputField
            label="Seconds"
            type="number"
            min={0}
            max={59}
            value={seconds}
            onChange={(e) => setSeconds(e.target.value)}
          />
        </div>

        <ClayButton variant="secondary" size="sm" onClick={applyCustom} className="w-full">
          Apply Custom Time
        </ClayButton>

        <div>
          <p className="mb-2 text-xs font-extrabold tracking-wide text-[#847FA1] uppercase dark:text-[#9D97C4]">
            Quick Presets
          </p>
          <div className="flex flex-wrap gap-2">
            {[1, 3, 5, 10, 15, 30].map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => applyPreset(m)}
                className="cursor-pointer rounded-full bg-[#F4F1FF] px-3 py-1.5 text-xs font-extrabold text-[#5B5579] hover:bg-[#EAE4FF] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
              >
                {m} min
              </button>
            ))}
          </div>
        </div>
      </ClayCard>

      <ClayCard className="flex flex-col items-center justify-center text-center md:col-span-7" padding="lg">
        {finished ? (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DCFCE7] px-3.5 py-1 text-xs font-extrabold text-[#15803D] dark:bg-[#193A2A] dark:text-[#86EFAC]">
            <BellRing className="h-3.5 w-3.5" aria-hidden="true" />
            Time&apos;s Up!
          </span>
        ) : (
          <span className="rounded-full bg-[#ECE8FF] px-3 py-1 text-xs font-extrabold text-[#6246EA] dark:bg-[#2E2759] dark:text-[#C4B5FD]">
            {running ? "Counting down" : "Paused / Ready"}
          </span>
        )}

        <p className="mt-5 font-mono text-5xl font-black tracking-tight text-[#1E1B3A] tabular-nums sm:text-6xl dark:text-white">
          {formatClock(remainingSeconds)}
        </p>

        <div className="mt-5 h-3 w-full max-w-sm overflow-hidden rounded-full bg-[#EAE4FF] p-0.5 dark:bg-[#2C2654]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#8769FF] to-[#EC4899] transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <ClayButton
            size="lg"
            onClick={() => {
              setFinished(false);
              if (remainingSeconds === 0) setRemainingSeconds(totalSeconds);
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
            onClick={() => {
              setRunning(false);
              setFinished(false);
              setRemainingSeconds(totalSeconds);
            }}
          >
            <span className="inline-flex items-center gap-2">
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Reset</span>
            </span>
          </ClayButton>
        </div>
      </ClayCard>
    </div>
  );
}
