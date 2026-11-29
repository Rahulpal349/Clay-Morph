"use client";

import { useEffect, useMemo, useState } from "react";
import { FESTIVALS, getNextFestivalDate } from "@/lib/fun/date-fun";
import { calculateDaysUntil } from "@/lib/calculators/datetime";
import { ClayCard } from "@/components/ui/ClayCard";
import { ResultCard } from "@/components/ui/ResultCard";

export default function FestivalCountdown() {
  const [selectedId, setSelectedId] = useState("diwali");
  const [nowMs, setNowMs] = useState<number | null>(null);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => setNowMs(Date.now()));
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearInterval(id);
    };
  }, []);

  const festival = FESTIVALS.find((f) => f.id === selectedId) ?? FESTIVALS[0];
  const targetIso = useMemo(
    () => (nowMs === null ? null : getNextFestivalDate(festival, new Date(nowMs))),
    [festival, nowMs]
  );
  const calc = useMemo(
    () => (targetIso && nowMs !== null ? calculateDaysUntil(targetIso, nowMs) : null),
    [targetIso, nowMs]
  );

  const res = calc && calc.ok ? calc.result : null;

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-3">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Choose Celebration
        </h2>
        <div className="grid gap-2.5">
          {FESTIVALS.map((f) => {
            const active = f.id === selectedId;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setSelectedId(f.id)}
                className={`flex min-h-13 cursor-pointer items-center gap-3 rounded-2xl p-3.5 text-left transition-all active:scale-[0.98] ${
                  active
                    ? "bg-gradient-to-r from-[#8B6DFF] to-[#6341EC] text-white shadow-md"
                    : "bg-[#F8F6FF] text-[#1E1B3A] hover:bg-[#ECE7FF] dark:bg-[#1B1735] dark:text-white dark:hover:bg-[#2A244D]"
                }`}
              >
                <span className="text-2xl" aria-hidden="true">{f.emoji}</span>
                <span className="text-sm font-black">{f.name}</span>
              </button>
            );
          })}
        </div>
      </ClayCard>

      <div className="md:col-span-7">
        <ResultCard
          title={`${festival.emoji} ${festival.name}`}
          hasError={nowMs !== null && !res}
          copyText={
            res && targetIso
              ? `${res.daysRemaining} days, ${res.hoursRemaining}h ${res.minutesRemaining}m until ${festival.name} (${targetIso})`
              : ""
          }
          badge={
            targetIso ? (
              <span className="rounded-full bg-[#FFF5D6] px-3 py-1 text-xs font-extrabold text-[#B45309] dark:bg-[#45381B] dark:text-[#FDE047]">
                {targetIso}
              </span>
            ) : undefined
          }
          primaryDisplay={
            res ? (
              res.status === "today" ? (
                <span>Today! 🎉</span>
              ) : (
                <span className="tabular-nums">
                  {res.daysRemaining} {res.daysRemaining === 1 ? "Day" : "Days"} Left
                </span>
              )
            ) : (
              "Loading…"
            )
          }
          subtitle={festival.note}
        >
          {res && (
            <div className="grid grid-cols-3 gap-2.5 text-center">
              {[
                { label: "Hours", val: String(res.hoursRemaining).padStart(2, "0") },
                { label: "Minutes", val: String(res.minutesRemaining).padStart(2, "0") },
                { label: "Seconds", val: String(res.secondsRemaining).padStart(2, "0") },
              ].map((t) => (
                <div key={t.label} className="rounded-2xl bg-[#F8F6FF] p-3.5 dark:bg-[#1B1735]">
                  <p className="text-2xl font-black text-[#5537DF] tabular-nums dark:text-[#C4B5FD]">
                    {t.val}
                  </p>
                  <p className="mt-0.5 text-[11px] font-extrabold text-[#615B80] dark:text-[#B4AED6]">
                    {t.label}
                  </p>
                </div>
              ))}
            </div>
          )}
        </ResultCard>
      </div>
    </div>
  );
}
