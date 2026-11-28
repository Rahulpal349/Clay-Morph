"use client";

import { useMemo, useState } from "react";
import { Calendar, Cake, Clock, Sparkles } from "lucide-react";
import { calculateAge } from "@/lib/calculators/age";
import { formatInteger, pluralize } from "@/lib/format";
import { getTodayLocalIso } from "@/lib/validation";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { ClayCard } from "@/components/ui/ClayCard";
import { InputField } from "@/components/ui/InputField";
import { ResultCard } from "@/components/ui/ResultCard";

const DEFAULT_BIRTH_DATE = "1998-06-15";

function formatPrettyDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export default function AgeCalculator() {
  const todayIso = useMemo(() => getTodayLocalIso(), []);
  const [birthDate, setBirthDate] = useState(DEFAULT_BIRTH_DATE);
  const [targetDate, setTargetDate] = useState(todayIso);

  const calculation = useMemo(
    () => calculateAge(birthDate, targetDate),
    [birthDate, targetDate]
  );

  const handleReset = () => {
    setBirthDate(DEFAULT_BIRTH_DATE);
    setTargetDate(getTodayLocalIso());
  };

  const result = calculation.ok ? calculation.result : null;

  const copySummary = result
    ? `Age: ${pluralize(result.years, "year")}, ${pluralize(result.months, "month")}, ${pluralize(result.days, "day")} (${formatInteger(result.totalDays)} total days). Next birthday in ${pluralize(result.daysUntilNextBirthday, "day")} (${formatPrettyDate(result.nextBirthdayDateIso)}).`
    : "";

  return (
    <div className="grid gap-6 md:grid-cols-12">
      {/* Input Card */}
      <ClayCard className="md:col-span-5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
            Dates
          </h2>
          <span className="rounded-full bg-[#FFF5D6] px-2.5 py-1 text-[11px] font-extrabold text-[#B45309] dark:bg-[#45381B] dark:text-[#FDE047]">
            Leap-year accurate
          </span>
        </div>

        <div className="mt-5 space-y-4">
          <InputField
            label="Date of Birth"
            type="date"
            value={birthDate}
            max={targetDate || undefined}
            onChange={(e) => setBirthDate(e.target.value)}
            leftIcon={<Cake className="h-4 w-4" aria-hidden="true" />}
            error={
              !calculation.ok && !birthDate
                ? "Please choose a birth date."
                : !calculation.ok
                  ? calculation.error
                  : undefined
            }
          />

          <div className="space-y-2">
            <InputField
              label="Calculate Age As Of"
              type="date"
              value={targetDate}
              onChange={(e) => setTargetDate(e.target.value)}
              leftIcon={<Calendar className="h-4 w-4" aria-hidden="true" />}
              hint="Defaults to today"
            />
            {targetDate !== todayIso && (
              <button
                type="button"
                onClick={() => setTargetDate(getTodayLocalIso())}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#ECE8FF] px-3 py-1 text-xs font-extrabold text-[#6246EA] hover:bg-[#E1DBFF] dark:bg-[#2E2759] dark:text-[#C4B5FD]"
              >
                Use Today ({formatPrettyDate(todayIso)})
              </button>
            )}
          </div>

          <div className="pt-1">
            <p className="mb-2 text-xs font-extrabold tracking-wide text-[#847FA1] uppercase dark:text-[#9D97C4]">
              Quick sample years
            </p>
            <div className="flex flex-wrap gap-2">
              {["1990-01-01", "1998-06-15", "2004-02-29", "2015-09-10"].map(
                (sample) => (
                  <button
                    key={sample}
                    type="button"
                    onClick={() => setBirthDate(sample)}
                    className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-extrabold transition-all ${
                      birthDate === sample
                        ? "bg-[#7C5CFC] text-white shadow-[0_6px_14px_-4px_rgba(124,92,252,0.5)]"
                        : "bg-[#F4F1FF] text-[#5B5579] hover:bg-[#EAE4FF] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
                    }`}
                  >
                    {sample.slice(0, 4)}
                    {sample.endsWith("02-29") ? " (Leap)" : ""}
                  </button>
                )
              )}
            </div>
          </div>
        </div>
      </ClayCard>

      {/* Result Card */}
      <div className="md:col-span-7">
        <ResultCard
          title="Exact Chronological Age"
          hasError={!result}
          emptyMessage={
            !calculation.ok
              ? calculation.error
              : "Pick a valid birth date to calculate age."
          }
          copyText={copySummary}
          shareTitle="My Age Calculation on ClayTools"
          onReset={handleReset}
          badge={
            result && (
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold ${
                  result.isBirthdayToday
                    ? "bg-[#DCFCE7] text-[#15803D] dark:bg-[#193A2A] dark:text-[#86EFAC]"
                    : "bg-[#ECE8FF] text-[#5B3DF0] dark:bg-[#2E2759] dark:text-[#C4B5FD]"
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {result.isBirthdayToday
                  ? "Happy Birthday Today!"
                  : `${formatInteger(result.daysUntilNextBirthday)} days to next birthday`}
              </span>
            )
          }
          primaryDisplay={
            result ? (
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                <span>
                  <AnimatedNumber
                    value={result.years}
                    formatter={(v) => formatInteger(Math.round(v))}
                  />{" "}
                  <span className="text-xl font-extrabold text-[#5D5486] sm:text-2xl dark:text-[#C9C2E8]">
                    {result.years === 1 ? "yr" : "yrs"}
                  </span>
                </span>
                <span>
                  <AnimatedNumber
                    value={result.months}
                    formatter={(v) => formatInteger(Math.round(v))}
                  />{" "}
                  <span className="text-xl font-extrabold text-[#5D5486] sm:text-2xl dark:text-[#C9C2E8]">
                    {result.months === 1 ? "mo" : "mos"}
                  </span>
                </span>
                <span>
                  <AnimatedNumber
                    value={result.days}
                    formatter={(v) => formatInteger(Math.round(v))}
                  />{" "}
                  <span className="text-xl font-extrabold text-[#5D5486] sm:text-2xl dark:text-[#C9C2E8]">
                    {result.days === 1 ? "day" : "days"}
                  </span>
                </span>
              </div>
            ) : (
              "—"
            )
          }
          subtitle={
            result && (
              <span>
                Born on <strong>{result.birthWeekday}</strong>
                {result.isLeapDayBirth
                  ? " (Feb 29 leap day — observed Mar 1 in non-leap years)"
                  : ""}{" "}
                • Turning <strong>{result.nextAge}</strong> on{" "}
                <strong>{formatPrettyDate(result.nextBirthdayDateIso)}</strong> (
                {result.nextBirthdayWeekday})
              </span>
            )
          }
        >
          {result && (
            <div className="space-y-4">
              {/* Next Birthday Progress Bar */}
              <div className="rounded-2xl bg-[#F8F6FF] p-4 dark:bg-[#1B1735]">
                <div className="flex items-center justify-between text-xs font-extrabold">
                  <span className="flex items-center gap-1.5 text-[#565075] dark:text-[#C5BFE3]">
                    <Clock className="h-3.5 w-3.5 text-[#7C5CFC]" aria-hidden="true" />
                    Year progress to {result.nextAge}
                    {result.nextAge % 10 === 1 && result.nextAge % 100 !== 11
                      ? "st"
                      : result.nextAge % 10 === 2 && result.nextAge % 100 !== 12
                        ? "nd"
                        : result.nextAge % 10 === 3 && result.nextAge % 100 !== 13
                          ? "rd"
                          : "th"}{" "}
                    birthday
                  </span>
                  <span className="text-[#6246EA] dark:text-[#C4B5FD]">
                    {result.birthdayProgressPercent}%
                  </span>
                </div>
                <div
                  role="progressbar"
                  aria-valuenow={result.birthdayProgressPercent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label="Progress toward next birthday"
                  className="mt-2.5 h-3 overflow-hidden rounded-full bg-[#E8E2FF] p-0.5 dark:bg-[#2C2654]"
                >
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#8769FF] via-[#7351F8] to-[#EC4899] transition-all duration-300"
                    style={{ width: `${Math.max(4, result.birthdayProgressPercent)}%` }}
                  />
                </div>
              </div>

              {/* Elapsed Time Breakdown Tiles */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  {
                    label: "Total Months",
                    value: result.totalMonths,
                    tint: "bg-[#F3F0FF] dark:bg-[#26204A]",
                  },
                  {
                    label: "Total Weeks",
                    value: result.totalWeeks,
                    extra: result.remainingWeekDays
                      ? `+${result.remainingWeekDays}d`
                      : undefined,
                    tint: "bg-[#FFF8E3] dark:bg-[#382E18]",
                  },
                  {
                    label: "Total Days",
                    value: result.totalDays,
                    tint: "bg-[#E8FAEF] dark:bg-[#183528]",
                  },
                  {
                    label: "Total Hours",
                    value: result.totalHours,
                    tint: "bg-[#FFEBF2] dark:bg-[#3E1F30]",
                  },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className={`rounded-2xl p-3.5 ${stat.tint}`}
                  >
                    <p className="text-[11px] font-extrabold text-[#6E698C] dark:text-[#B3ACD6]">
                      {stat.label}
                    </p>
                    <p className="mt-1 text-lg font-black text-[#1E1B3A] tabular-nums dark:text-white">
                      <AnimatedNumber
                        value={stat.value}
                        formatter={(v) => formatInteger(Math.round(v))}
                      />
                      {stat.extra && (
                        <span className="ml-1 text-xs font-extrabold text-[#7A7596] dark:text-[#A8A2CA]">
                          {stat.extra}
                        </span>
                      )}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </ResultCard>
      </div>
    </div>
  );
}
