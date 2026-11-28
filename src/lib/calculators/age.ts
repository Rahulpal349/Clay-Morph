import { parseIsoDateStrict, formatUtcDateIso } from "@/lib/validation";

export interface AgeCalculationResult {
  years: number;
  months: number;
  days: number;
  totalMonths: number;
  totalWeeks: number;
  remainingWeekDays: number;
  totalDays: number;
  totalHours: number;
  totalMinutes: number;
  birthWeekday: string;
  nextBirthdayDateIso: string;
  nextBirthdayWeekday: string;
  daysUntilNextBirthday: number;
  isBirthdayToday: boolean;
  isLeapDayBirth: boolean;
  birthdayProgressPercent: number;
  nextAge: number;
}

const WEEKDAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
] as const;

const MS_PER_DAY = 86_400_000;

export function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

function getDaysInUtcMonth(year: number, monthIndexZeroBased: number): number {
  return new Date(Date.UTC(year, monthIndexZeroBased + 1, 0)).getUTCDate();
}

/**
 * Computes exact calendar age, total elapsed units, and next birthday countdown.
 * Uses UTC calendar arithmetic to stay immune to local Daylight Saving Time shifts.
 */
export function calculateAge(
  birthDateIso: string,
  targetDateIso: string
): { ok: true; result: AgeCalculationResult } | { ok: false; error: string } {
  const birth = parseIsoDateStrict(birthDateIso);
  if (!birth) {
    return { ok: false, error: "Please select a valid birth date." };
  }

  const target = parseIsoDateStrict(targetDateIso);
  if (!target) {
    return { ok: false, error: "Please select a valid target date." };
  }

  if (birth.getTime() > target.getTime()) {
    return {
      ok: false,
      error: "Birth date cannot be later than the target ('as of') date.",
    };
  }

  const birthYear = birth.getUTCFullYear();
  const birthMonth = birth.getUTCMonth();
  const birthDay = birth.getUTCDate();

  const targetYear = target.getUTCFullYear();
  const targetMonth = target.getUTCMonth();
  const targetDay = target.getUTCDate();

  let years = targetYear - birthYear;
  let months = targetMonth - birthMonth;
  let days = targetDay - birthDay;

  // Borrow full months from cursor moving backward when targetDay < birthDay.
  // Loop handles end-of-month transitions across February (28/29 days) cleanly.
  let cursorYear = targetYear;
  let cursorMonth = targetMonth;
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

  const totalDays = Math.round((target.getTime() - birth.getTime()) / MS_PER_DAY);
  const totalWeeks = Math.floor(totalDays / 7);
  const remainingWeekDays = totalDays % 7;
  const totalMonths = years * 12 + months;
  const totalHours = totalDays * 24;
  const totalMinutes = totalHours * 60;

  const isLeapDayBirth = birthMonth === 1 && birthDay === 29;

  // Determine the next celebratory birthday anniversary on or after targetDate.
  // For Feb 29 birthdays in non-leap years, birthday is observed on Mar 1 while tracking leap-year accuracy.
  const getObservedAnniversary = (year: number): Date => {
    if (isLeapDayBirth && !isLeapYear(year)) {
      return new Date(Date.UTC(year, 2, 1)); // March 1 in non-leap years
    }
    return new Date(Date.UTC(year, birthMonth, birthDay));
  };

  let lastBirthday = getObservedAnniversary(targetYear);
  let nextBirthday: Date;
  let isBirthdayToday = false;

  if (lastBirthday.getTime() === target.getTime()) {
    isBirthdayToday = true;
    nextBirthday = getObservedAnniversary(targetYear + 1);
  } else if (lastBirthday.getTime() > target.getTime()) {
    nextBirthday = lastBirthday;
    lastBirthday = getObservedAnniversary(targetYear - 1);
  } else {
    nextBirthday = getObservedAnniversary(targetYear + 1);
  }

  const daysUntilNextBirthday = isBirthdayToday
    ? 0
    : Math.round((nextBirthday.getTime() - target.getTime()) / MS_PER_DAY);

  const cycleDays = Math.max(
    1,
    Math.round((nextBirthday.getTime() - lastBirthday.getTime()) / MS_PER_DAY)
  );
  const elapsedInCycle = isBirthdayToday
    ? cycleDays
    : Math.max(0, Math.round((target.getTime() - lastBirthday.getTime()) / MS_PER_DAY));
  const birthdayProgressPercent = isBirthdayToday
    ? 100
    : Math.min(100, Math.max(0, Math.round((elapsedInCycle / cycleDays) * 100)));

  return {
    ok: true,
    result: {
      years,
      months,
      days,
      totalMonths,
      totalWeeks,
      remainingWeekDays,
      totalDays,
      totalHours,
      totalMinutes,
      birthWeekday: WEEKDAYS[birth.getUTCDay()],
      nextBirthdayDateIso: formatUtcDateIso(nextBirthday),
      nextBirthdayWeekday: WEEKDAYS[nextBirthday.getUTCDay()],
      daysUntilNextBirthday,
      isBirthdayToday,
      isLeapDayBirth,
      birthdayProgressPercent,
      nextAge: years + 1,
    },
  };
}
