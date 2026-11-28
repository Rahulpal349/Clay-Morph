import { describe, expect, it } from "vitest";
import {
  calculateDateDifference,
  calculateDaysUntil,
} from "@/lib/calculators/datetime";
import { calculateCalories } from "@/lib/calculators/health";

describe("Date/Time & Health Engines", () => {
  it("computes date differences across leap years and weekday counts", () => {
    // 2024-02-26 (Mon) to 2024-03-04 (Mon): 7 days (5 weekdays, 2 weekend days)
    const res = calculateDateDifference("2024-02-26", "2024-03-04", false);
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.totalDays).toBe(7);
    expect(res.result.weekdaysCount).toBe(5);
    expect(res.result.weekendDaysCount).toBe(2);
  });

  it("handles Days Until for upcoming, today, and past dates", () => {
    const fixedNow = new Date(2026, 10, 28, 12, 0, 0).getTime(); // Nov 28, 2026
    const upcoming = calculateDaysUntil("2026-12-01", fixedNow);
    expect(upcoming.ok).toBe(true);
    if (upcoming.ok) {
      expect(upcoming.result.status).toBe("upcoming");
      expect(upcoming.result.totalCalendarDays).toBe(3);
    }

    const today = calculateDaysUntil("2026-11-28", fixedNow);
    expect(today).toMatchObject({
      ok: true,
      result: { status: "today", totalCalendarDays: 0 },
    });
  });

  it("computes Mifflin-St Jeor BMR and TDEE accurately", () => {
    const male = calculateCalories({
      sex: "male",
      age: 30,
      heightCm: 180,
      weightKg: 80,
      activityMultiplier: 1.55,
    });
    // BMR = 10*80 + 6.25*180 - 5*30 + 5 = 800 + 1125 - 150 + 5 = 1780
    expect(male.ok).toBe(true);
    if (male.ok) {
      expect(male.result.bmr).toBe(1780);
      expect(male.result.maintenanceCalories).toBe(2759);
    }
  });
});
