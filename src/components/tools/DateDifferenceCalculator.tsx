"use client";

import { useMemo, useState } from "react";
import { CalendarDays } from "lucide-react";
import { calculateDateDifference } from "@/lib/calculators/datetime";
import { formatInteger, pluralize } from "@/lib/format";
import { getTodayLocalIso } from "@/lib/validation";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { ClayCard } from "@/components/ui/ClayCard";
import { InputField } from "@/components/ui/InputField";
import { ResultCard } from "@/components/ui/ResultCard";

export default function DateDifferenceCalculator() {
  const todayIso = useMemo(() => getTodayLocalIso(), []);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState(todayIso);
  const [includeEnd, setIncludeEnd] = useState(false);

  const isEmpty = startDate.trim() === "" || endDate.trim() === "";
  const calculation = useMemo(
    () => calculateDateDifference(startDate, endDate, includeEnd),
    [startDate, endDate, includeEnd]
  );

  const res = calculation.ok ? calculation.result : null;

  return (
    <div className="grid gap-6 md:grid-cols-12">
      <ClayCard className="md:col-span-5 space-y-4">
        <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
          Date Range
        </h2>
        <InputField
          label="Start Date"
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          leftIcon={<CalendarDays className="h-4 w-4" aria-hidden="true" />}
        />
        <InputField
          label="End Date"
          type="date"
          value={endDate}
          onChange={(e) => setEndDate(e.target.value)}
        />

        <label className="flex cursor-pointer items-center gap-2.5 rounded-2xl bg-[#F8F6FF] p-3 text-xs font-extrabold text-[#4F4A6D] dark:bg-[#1B1735] dark:text-[#C5BFE3]">
          <input
            type="checkbox"
            checked={includeEnd}
            onChange={(e) => setIncludeEnd(e.target.checked)}
            className="h-4 w-4 accent-[#7C5CFC]"
          />
          <span>Include end date (+1 day)</span>
        </label>
      </ClayCard>

      <div className="md:col-span-7">
        <ResultCard
          title="Time Between Dates"
          hasError={!res}
          emptyMessage={
            isEmpty
              ? "Select both start and end dates to calculate the exact duration."
              : (!calculation.ok ? calculation.error : "")
          }
          copyText={
            res
              ? `${pluralize(res.years, "year")}, ${pluralize(res.months, "month")}, ${pluralize(res.days, "day")} (${formatInteger(res.totalDays)} total days, ${formatInteger(res.weekdaysCount)} weekdays)`
              : ""
          }
          onReset={() => {
            setStartDate("");
            setEndDate(getTodayLocalIso());
            setIncludeEnd(false);
          }}
          badge={
            res && (
              <span className="rounded-full bg-[#FFF5D6] px-3 py-1 text-xs font-extrabold text-[#B45309] dark:bg-[#45381B] dark:text-[#FDE047]">
                {formatInteger(res.totalDays)} total days
              </span>
            )
          }
          primaryDisplay={
            res ? (
              <div className="flex flex-wrap items-baseline gap-2.5">
                <span>
                  <AnimatedNumber value={res.years} formatter={(v) => formatInteger(Math.round(v))} />{" "}
                  <span className="text-xl font-extrabold text-[#5D5486] dark:text-[#C9C2E8]">
                    {res.years === 1 ? "yr" : "yrs"}
                  </span>
                </span>
                <span>
                  <AnimatedNumber value={res.months} formatter={(v) => formatInteger(Math.round(v))} />{" "}
                  <span className="text-xl font-extrabold text-[#5D5486] dark:text-[#C9C2E8]">
                    {res.months === 1 ? "mo" : "mos"}
                  </span>
                </span>
                <span>
                  <AnimatedNumber value={res.days} formatter={(v) => formatInteger(Math.round(v))} />{" "}
                  <span className="text-xl font-extrabold text-[#5D5486] dark:text-[#C9C2E8]">
                    {res.days === 1 ? "day" : "days"}
                  </span>
                </span>
              </div>
            ) : (
              "—"
            )
          }
          subtitle={
            res && (
              <span>
                {formatInteger(res.totalWeeks)} weeks + {res.remainingWeekDays}{" "}
                {res.remainingWeekDays === 1 ? "day" : "days"}
              </span>
            )
          }
        >
          {res && (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: "Total Days", value: formatInteger(res.totalDays) },
                { label: "Weekdays", value: formatInteger(res.weekdaysCount) },
                { label: "Weekend Days", value: formatInteger(res.weekendDaysCount) },
                { label: "Total Hours", value: formatInteger(res.totalHours) },
              ].map((stat) => (
                <div key={stat.label} className="rounded-2xl bg-[#F8F6FF] p-3.5 dark:bg-[#1B1735]">
                  <p className="text-[11px] font-extrabold text-[#746E94] dark:text-[#A9A2CC]">
                    {stat.label}
                  </p>
                  <p className="mt-1 text-base font-black text-[#1E1B3A] tabular-nums dark:text-white">
                    {stat.value}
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
