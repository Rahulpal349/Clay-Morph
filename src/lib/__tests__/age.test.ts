import { describe, expect, it } from "vitest";
import { calculateAge, isLeapYear } from "@/lib/calculators/age";

describe("Age Calculator Engine", () => {
  it("evaluates Gregorian leap year rules accurately including century years", () => {
    expect(isLeapYear(2024)).toBe(true);
    expect(isLeapYear(2025)).toBe(false);
    expect(isLeapYear(2000)).toBe(true);
    expect(isLeapYear(1900)).toBe(false);
  });

  it("computes exact years, months, days, and totals for standard dates", () => {
    const res = calculateAge("2000-01-15", "2026-11-28");
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.years).toBe(26);
    expect(res.result.months).toBe(10);
    expect(res.result.days).toBe(13);
    expect(res.result.totalMonths).toBe(322);
    expect(res.result.birthWeekday).toBe("Saturday");
    expect(res.result.nextBirthdayDateIso).toBe("2027-01-15");
    expect(res.result.daysUntilNextBirthday).toBe(48);
    expect(res.result.isBirthdayToday).toBe(false);
  });

  it("handles same-day birth and target dates cleanly", () => {
    const res = calculateAge("2026-11-28", "2026-11-28");
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.years).toBe(0);
    expect(res.result.months).toBe(0);
    expect(res.result.days).toBe(0);
    expect(res.result.totalDays).toBe(0);
    expect(res.result.isBirthdayToday).toBe(true);
    expect(res.result.daysUntilNextBirthday).toBe(0);
    expect(res.result.birthdayProgressPercent).toBe(100);
  });

  it("never yields negative days across Jan 31 -> Mar 1 in leap and non-leap years", () => {
    const nonLeap = calculateAge("2023-01-31", "2023-03-01");
    expect(nonLeap.ok).toBe(true);
    if (nonLeap.ok) {
      expect(nonLeap.result.years).toBe(0);
      expect(nonLeap.result.months).toBe(0);
      expect(nonLeap.result.days).toBe(29);
      expect(nonLeap.result.totalDays).toBe(29);
    }

    const leap = calculateAge("2024-01-31", "2024-03-01");
    expect(leap.ok).toBe(true);
    if (leap.ok) {
      expect(leap.result.years).toBe(0);
      expect(leap.result.months).toBe(0);
      expect(leap.result.days).toBe(30);
      expect(leap.result.totalDays).toBe(30);
    }
  });

  it("handles February 29 leap-day births cleanly in leap and non-leap years", () => {
    const exactLeap = calculateAge("2000-02-29", "2024-02-29");
    expect(exactLeap.ok).toBe(true);
    if (exactLeap.ok) {
      expect(exactLeap.result.years).toBe(24);
      expect(exactLeap.result.months).toBe(0);
      expect(exactLeap.result.days).toBe(0);
      expect(exactLeap.result.isBirthdayToday).toBe(true);
      expect(exactLeap.result.isLeapDayBirth).toBe(true);
    }

    const nonLeapObserved = calculateAge("2000-02-29", "2025-03-01");
    expect(nonLeapObserved.ok).toBe(true);
    if (nonLeapObserved.ok) {
      expect(nonLeapObserved.result.years).toBe(25);
      expect(nonLeapObserved.result.isBirthdayToday).toBe(true);
      expect(nonLeapObserved.result.nextBirthdayDateIso).toBe("2026-03-01");
    }
  });

  it("rejects future birth dates and impossible calendar dates", () => {
    const future = calculateAge("2030-01-01", "2026-11-28");
    expect(future.ok).toBe(false);

    const invalidLeapDay = calculateAge("2025-02-29", "2026-11-28");
    expect(invalidLeapDay.ok).toBe(false);
  });
});
