"use client";

import { useEffect, useMemo, useState } from "react";
import { CalendarHeart } from "lucide-react";
import { calculateDaysUntil } from "@/lib/calculators/datetime";
import { formatInteger } from "@/lib/format";
import { ClayCard } from "@/components/ui/ClayCard";
import { ClayDatePicker } from "@/components/ui/ClayDatePicker";
import { InputField } from "@/components/ui/InputField";
import { ResultCard } from "@/components/ui/ResultCard";

export default function DaysUntilCalculator() {
  const [eventName, setEventName] = useState("");
  const [targetDate, setTargetDate] = useState("");
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const calculation = useMemo(
    () => calculateDaysUntil(targetDate, nowMs),
    [targetDate, nowMs]
  );

  const res = calculation.ok ? calculation.result : null;

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-4">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Target Event
        </h2>
        <InputField
          label="Event Name (optional)"
          type="text"
          value={eventName}
          onChange={(e) => setEventName(e.target.value)}
          placeholder="Vacation, Birthday, Launch…"
          leftIcon={<CalendarHeart className="h-4 w-4" aria-hidden="true" />}
        />
        <ClayDatePicker
          label="Target Date"
          value={targetDate}
          onChange={setTargetDate}
          error={targetDate.trim() !== "" && !calculation.ok ? calculation.error : undefined}
        />

        <div className="flex flex-wrap gap-1.5">
          {[
            { label: "New Year", date: `${new Date().getFullYear() + 1}-01-01` },
            { label: "Christmas", date: `${new Date().getFullYear()}-12-25` },
          ].map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => {
                setEventName(preset.label);
                setTargetDate(preset.date);
              }}
              className="cursor-pointer rounded-full bg-[#F4F1FF] px-3 py-1 text-xs font-extrabold text-[#5B5579] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </ClayCard>

      <div className="md:col-span-7">
        <ResultCard
          title={eventName.trim() ? `Countdown to ${eventName.trim()}` : "Countdown"}
          hasError={!res}
          emptyMessage={
            targetDate.trim() === ""
              ? "Pick a target date to start the live countdown."
              : (!calculation.ok ? calculation.error : "")
          }
          copyText={
            res
              ? `${res.totalCalendarDays} days ${res.status === "past" ? "since" : "until"} ${eventName || targetDate} (${targetDate})`
              : ""
          }
          onReset={() => {
            setEventName("");
            setTargetDate("");
          }}
          badge={
            res && (
              <span className="rounded-full bg-[#FFF5D6] px-3 py-1 text-xs font-extrabold text-[#B45309] dark:bg-[#45381B] dark:text-[#FDE047]">
                {res.targetWeekday}
              </span>
            )
          }
          primaryDisplay={
            res ? (
              res.status === "today" ? (
                <span>Today is the day! 🎉</span>
              ) : (
                <span>
                  {formatInteger(res.totalCalendarDays)}{" "}
                  <span className="text-xl font-extrabold text-[#6246EA] dark:text-[#C4B5FD]">
                    {res.totalCalendarDays === 1 ? "day" : "days"}{" "}
                    {res.status === "past" ? "ago" : "left"}
                  </span>
                </span>
              )
            ) : (
              "—"
            )
          }
          subtitle={
            res && (
              <span>
                {res.weeks} weeks &amp; {res.extraDays} days • Live clock:{" "}
                <strong suppressHydrationWarning className="tabular-nums">
                  {res.daysRemaining}d {String(res.hoursRemaining).padStart(2, "0")}h{" "}
                  {String(res.minutesRemaining).padStart(2, "0")}m{" "}
                  {String(res.secondsRemaining).padStart(2, "0")}s
                </strong>
              </span>
            )
          }
        />
      </div>
    </div>
  );
}
