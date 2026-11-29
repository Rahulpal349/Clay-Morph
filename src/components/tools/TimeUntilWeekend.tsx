"use client";

import { useEffect, useState } from "react";
import { getTimeUntilWeekend } from "@/lib/fun/date-fun";
import { ClayCard } from "@/components/ui/ClayCard";
import { ResultCard } from "@/components/ui/ResultCard";

export default function TimeUntilWeekend() {
  const [fridayHour, setFridayHour] = useState(17);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const info = getTimeUntilWeekend(now, fridayHour);

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-4">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Weekend Kickoff Time
        </h2>
        <p className="text-sm font-semibold text-[#5E597B] dark:text-[#B4AED6]">
          Choose what time your Friday ends:
        </p>
        <div className="flex flex-wrap gap-2">
          {[15, 16, 17, 18, 20].map((hr) => (
            <button
              key={hr}
              type="button"
              onClick={() => setFridayHour(hr)}
              className={`min-h-10 cursor-pointer rounded-full px-4 py-1.5 text-xs font-extrabold ${
                fridayHour === hr
                  ? "bg-[#6D4AF6] text-white"
                  : "bg-[#F4F1FF] text-[#4F4A6D] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
              }`}
            >
              Fri {hr > 12 ? `${hr - 12} PM` : `${hr} PM`}
            </button>
          ))}
        </div>

        <div className="rounded-2xl bg-[#F8F6FF] p-4 dark:bg-[#1B1735]">
          <div className="flex justify-between text-xs font-extrabold text-[#5E597B] dark:text-[#C5BFE3]">
            <span>Week Progress</span>
            <span>{info.progressPercent}%</span>
          </div>
          <div className="mt-2 h-3 overflow-hidden rounded-full bg-[#ECE8FF] dark:bg-[#2A244D]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#8B6DFF] to-[#22C55E] transition-all duration-500"
              style={{ width: `${info.progressPercent}%` }}
            />
          </div>
        </div>
      </ClayCard>

      <div className="md:col-span-7">
        <ResultCard
          title="Countdown to the Weekend"
          copyText={
            info.isWeekend
              ? "It's already the weekend!"
              : `${info.days}d ${info.hours}h ${info.minutes}m ${info.seconds}s until the weekend!`
          }
          primaryDisplay={
            info.isWeekend ? (
              <span className="animate-tile-pop">🎉 Weekend Mode!</span>
            ) : (
              <span className="tabular-nums">
                {info.days}d {String(info.hours).padStart(2, "0")}h{" "}
                {String(info.minutes).padStart(2, "0")}m{" "}
                {String(info.seconds).padStart(2, "0")}s
              </span>
            )
          }
          subtitle={
            info.isWeekend
              ? "Enjoy your Saturday & Sunday recharge."
              : `Target: Friday at ${fridayHour > 12 ? `${fridayHour - 12}:00 PM` : `${fridayHour}:00 PM`}`
          }
        />
      </div>
    </div>
  );
}
