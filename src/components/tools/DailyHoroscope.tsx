"use client";

import { useMemo, useState } from "react";
import { ZODIAC_SIGNS, getDailyHoroscope } from "@/lib/fun/personality";
import { getTodayLocalIso } from "@/lib/validation";
import { ClayCard } from "@/components/ui/ClayCard";
import { ResultCard } from "@/components/ui/ResultCard";

export default function DailyHoroscope() {
  const todayIso = useMemo(() => getTodayLocalIso(), []);
  const [selectedId, setSelectedId] = useState("aries");
  const reading = useMemo(
    () => getDailyHoroscope(selectedId, todayIso),
    [selectedId, todayIso]
  );

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5">
        <h2 className="mb-3 text-lg font-black text-[#1E1B3A] dark:text-white">
          Select Your Zodiac Sign
        </h2>
        <div className="grid grid-cols-3 gap-2">
          {ZODIAC_SIGNS.map((sign) => {
            const active = sign.id === selectedId;
            return (
              <button
                key={sign.id}
                type="button"
                onClick={() => setSelectedId(sign.id)}
                className={`flex min-h-14 cursor-pointer flex-col items-center justify-center rounded-2xl p-2 text-center transition-all active:scale-95 ${
                  active
                    ? "bg-gradient-to-br from-[#8B6DFF] to-[#6341EC] text-white shadow-[0_8px_16px_-6px_rgba(124,92,252,0.55)]"
                    : "bg-[#F8F6FF] text-[#1E1B3A] hover:bg-[#ECE7FF] dark:bg-[#1B1735] dark:text-white dark:hover:bg-[#2A244D]"
                }`}
              >
                <span className="text-lg leading-none" aria-hidden="true">
                  {sign.symbol}
                </span>
                <span className="mt-1 text-xs font-extrabold">{sign.name}</span>
              </button>
            );
          })}
        </div>
      </ClayCard>

      <div className="md:col-span-7">
        <ResultCard
          title={`Daily Card • ${todayIso}`}
          copyText={`${reading.sign.name} (${todayIso}): ${reading.reading}`}
          badge={
            <span className="rounded-full bg-[#F4E8FF] px-3 py-1 text-xs font-extrabold text-[#6D28D9] dark:bg-[#3A2252] dark:text-[#D8B4FE]">
              {reading.sign.element} Sign
            </span>
          }
          primaryDisplay={
            <div key={reading.sign.id} className="animate-tile-pop flex items-center gap-3">
              <span className="text-4xl" aria-hidden="true">
                {reading.sign.symbol}
              </span>
              <div>
                <p className="text-2xl font-black sm:text-3xl">{reading.sign.name}</p>
                <p className="text-xs font-bold text-[#5E597B] dark:text-[#C5BFE3]">
                  {reading.sign.dates}
                </p>
              </div>
            </div>
          }
          subtitle={reading.reading}
        >
          <div className="grid grid-cols-3 gap-2.5">
            {[
              { label: "Vibe Score", val: `${reading.score}%` },
              { label: "Daily Mood", val: reading.mood },
              { label: "Lucky Hour", val: reading.luckyHour },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl bg-[#F8F6FF] p-3 text-center dark:bg-[#1B1735]">
                <p className="text-[11px] font-extrabold text-[#615B80] dark:text-[#B4AED6]">
                  {item.label}
                </p>
                <p className="mt-1 text-sm font-black text-[#1E1B3A] dark:text-white">
                  {item.val}
                </p>
              </div>
            ))}
          </div>
        </ResultCard>
      </div>
    </div>
  );
}
