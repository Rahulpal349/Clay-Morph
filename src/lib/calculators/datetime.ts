import { parseIsoDateStrict } from "@/lib/validation";

const MS_PER_DAY = 86_400_000;
const WEEKDAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
] as const;

function getDaysInUtcMonth(year: number, monthIndexZeroBased: number): number {
  return new Date(Date.UTC(year, monthIndexZeroBased + 1, 0)).getUTCDate();
}

export interface DateDifferenceResult {
  years: number;
  months: number;
  days: number;
  totalDays: number;
  totalWeeks: number;
  remainingWeekDays: number;
  weekdaysCount: number;
  weekendDaysCount: number;
  totalHours: number;
  totalMinutes: number;
  swapped: boolean;
}

export function calculateDateDifference(
  startDateIso: string,
  endDateIso: string,
  includeEndDate = false
): { ok: true; result: DateDifferenceResult } | { ok: false; error: string } {
  const startRaw = parseIsoDateStrict(startDateIso);
  const endRaw = parseIsoDateStrict(endDateIso);

  if (!startRaw || !endRaw) {
    return { ok: false, error: "Please select valid start and end dates." };
  }

  const swapped = startRaw.getTime() > endRaw.getTime();
  const start = swapped ? endRaw : startRaw;
  const endBase = swapped ? startRaw : endRaw;
  const end = includeEndDate
    ? new Date(endBase.getTime() + MS_PER_DAY)
    : endBase;

  let years = end.getUTCFullYear() - start.getUTCFullYear();
  let months = end.getUTCMonth() - start.getUTCMonth();
  let days = end.getUTCDate() - start.getUTCDate();

  let cursorYear = end.getUTCFullYear();
  let cursorMonth = end.getUTCMonth();
  while (days < 0) {
    cursorMonth -= 1;
    if (cursorMonth < 0) {
      cursorMonth = 11;
      cursorYear -= 1;
    }
    days += getDaysInUtcMonth(cursorYear, cursorMonth);
    months -= 1;
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  const totalDays = Math.round((end.getTime() - start.getTime()) / MS_PER_DAY);
  const totalWeeks = Math.floor(totalDays / 7);
  const remainingWeekDays = totalDays % 7;

  // Count weekdays and weekend days in O(1) using full weeks + remainder
  const fullWeeks = Math.floor(totalDays / 7);
  let weekdaysCount = fullWeeks * 5;
  let weekendDaysCount = fullWeeks * 2;
  const startDayOfWeek = start.getUTCDay();
  for (let i = 0; i < remainingWeekDays; i++) {
    const dow = (startDayOfWeek + i) % 7;
    if (dow === 0 || dow === 6) weekendDaysCount++;
    else weekdaysCount++;
  }

  return {
    ok: true,
    result: {
      years,
      months,
      days,
      totalDays,
      totalWeeks,
      remainingWeekDays,
      weekdaysCount,
      weekendDaysCount,
      totalHours: totalDays * 24,
      totalMinutes: totalDays * 24 * 60,
      swapped,
    },
  };
}

export interface DaysUntilResult {
  daysRemaining: number;
  hoursRemaining: number;
  minutesRemaining: number;
  secondsRemaining: number;
  totalCalendarDays: number;
  weeks: number;
  extraDays: number;
  targetWeekday: string;
  status: "upcoming" | "today" | "past";
}

export function calculateDaysUntil(
  targetDateIso: string,
  nowMs: number = Date.now()
): { ok: true; result: DaysUntilResult } | { ok: false; error: string } {
  const targetUtc = parseIsoDateStrict(targetDateIso);
  if (!targetUtc) {
    return { ok: false, error: "Please select a valid target date." };
  }

  const now = new Date(nowMs);
  const localTodayUtc = new Date(
    Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())
  );

  const calendarDiffDays = Math.round(
    (targetUtc.getTime() - localTodayUtc.getTime()) / MS_PER_DAY
  );

  // Target midnight in local time for real-time HH:MM:SS countdown
  const localTargetMidnight = new Date(
    targetUtc.getUTCFullYear(),
    targetUtc.getUTCMonth(),
    targetUtc.getUTCDate(),
    0,
    0,
    0,
    0
  ).getTime();

  const status: DaysUntilResult["status"] =
    calendarDiffDays === 0 ? "today" : calendarDiffDays > 0 ? "upcoming" : "past";

  const diffSecondsTotal = Math.max(
    0,
    Math.floor(Math.abs(localTargetMidnight - nowMs) / 1000)
  );
  const daysRemaining = Math.floor(diffSecondsTotal / 86400);
  const hoursRemaining = Math.floor((diffSecondsTotal % 86400) / 3600);
  const minutesRemaining = Math.floor((diffSecondsTotal % 3600) / 60);
  const secondsRemaining = diffSecondsTotal % 60;

  const absDays = Math.abs(calendarDiffDays);

  return {
    ok: true,
    result: {
      daysRemaining,
      hoursRemaining,
      minutesRemaining,
      secondsRemaining,
      totalCalendarDays: absDays,
      weeks: Math.floor(absDays / 7),
      extraDays: absDays % 7,
      targetWeekday: WEEKDAYS[targetUtc.getUTCDay()],
      status,
    },
  };
}
