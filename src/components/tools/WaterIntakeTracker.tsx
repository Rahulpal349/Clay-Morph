"use client";

import { Droplets, Plus, RotateCcw } from "lucide-react";
import { useLocalState } from "@/lib/useLocalState";
import { getTodayLocalIso } from "@/lib/validation";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";

export default function WaterIntakeTracker() {
  const today = getTodayLocalIso();
  const [data, setData] = useLocalState("claytools:water_tracker", {
    date: today,
    ml: 0,
    goalMl: 2500,
  });

  const currentMl = data.date === today ? data.ml : 0;
  const pct = Math.min(100, Math.round((currentMl / data.goalMl) * 100));

  const addWater = (amount: number) => {
    setData({
      date: today,
      ml: Math.max(0, currentMl + amount),
      goalMl: data.goalMl,
    });
  };

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-5">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Daily Hydration Log
        </h2>

        <div>
          <label htmlFor="water-goal" className="text-xs font-extrabold text-[#615B80] uppercase dark:text-[#B4AED6]">
            Daily Goal: {data.goalMl} ml ({(data.goalMl / 1000).toFixed(1)} L)
          </label>
          <input
            id="water-goal"
            type="range"
            min={1500}
            max={4500}
            step={250}
            value={data.goalMl}
            onChange={(e) =>
              setData({ date: today, ml: currentMl, goalMl: Number(e.target.value) })
            }
            className="mt-2 w-full cursor-pointer accent-[#0EA5E9]"
          />
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {[200, 250, 500, 750].map((amt) => (
            <ClayButton key={amt} size="sm" variant="secondary" onClick={() => addWater(amt)}>
              <span className="inline-flex items-center gap-1">
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{amt} ml</span>
              </span>
            </ClayButton>
          ))}
        </div>

        <ClayButton
          size="sm"
          variant="soft"
          onClick={() => setData({ date: today, ml: 0, goalMl: data.goalMl })}
          className="w-full"
        >
          <span className="inline-flex items-center gap-1.5">
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset Today</span>
          </span>
        </ClayButton>
      </ClayCard>

      <ClayCard className="md:col-span-7 flex flex-col items-center justify-center py-6 text-center">
        {/* Animated Clay Water Vessel */}
        <div className="relative flex h-56 w-36 items-end overflow-hidden rounded-[36px] border-4 border-[#7DD3FC]/50 bg-[#F0F9FF] shadow-inner dark:border-[#38BDF8]/30 dark:bg-[#142336]">
          <div
            className="w-full bg-gradient-to-t from-[#0284C7] via-[#38BDF8] to-[#7DD3FC] transition-all duration-500 ease-out"
            style={{ height: `${pct}%` }}
          />
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <Droplets
              className={`h-7 w-7 ${pct > 52 ? "text-white" : "text-[#0284C7] dark:text-[#7DD3FC]"}`}
              aria-hidden="true"
            />
            <span
              className={`mt-1 text-2xl font-black tabular-nums ${
                pct > 52 ? "text-white" : "text-[#1E1B3A] dark:text-white"
              }`}
            >
              {pct}%
            </span>
          </div>
        </div>

        <p className="mt-4 text-2xl font-black text-[#1E1B3A] tabular-nums dark:text-white">
          {currentMl} / {data.goalMl} ml
        </p>
        <p className="mt-1 text-xs font-bold text-[#5E597B] dark:text-[#B4AED6]">
          {pct >= 100
            ? "🎉 Daily hydration goal reached!"
            : `${data.goalMl - currentMl} ml more to hit today's goal`}
        </p>
      </ClayCard>
    </div>
  );
}
