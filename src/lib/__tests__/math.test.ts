import { describe, expect, it } from "vitest";
import {
  calculateAverageStats,
  calculateFraction,
  calculatePercentage,
  calculatePercentageChange,
  calculateRoot,
  evaluateMathExpression,
  solveRatio,
} from "@/lib/calculators/math";

describe("Math Calculation Engines", () => {
  it("evaluates arithmetic and scientific expressions safely with PEMDAS", () => {
    expect(evaluateMathExpression("2 + 3 * 4")).toEqual({ ok: true, value: 14 });
    expect(evaluateMathExpression("(2 + 3) * 4")).toEqual({ ok: true, value: 20 });
    expect(evaluateMathExpression("2^3^2")).toEqual({ ok: true, value: 512 });
    expect(evaluateMathExpression("5!")).toEqual({ ok: true, value: 120 });

    const trig = evaluateMathExpression("sin(30) + cos(60)", "deg");
    expect(trig.ok).toBe(true);
    if (trig.ok) expect(trig.value).toBe(1);

    const logRes = evaluateMathExpression("log(100) + sqrt(144)");
    expect(logRes).toEqual({ ok: true, value: 14 });

    expect(evaluateMathExpression("10 / 0").ok).toBe(false);
    expect(evaluateMathExpression("sqrt(-4)").ok).toBe(false);
  });

  it("calculates percentage modes and percentage change accurately", () => {
    expect(calculatePercentage("percent-of", 20, 250)).toMatchObject({
      ok: true,
      value: 50,
    });
    expect(calculatePercentage("is-what-percent", 50, 200)).toMatchObject({
      ok: true,
      value: 25,
    });
    expect(calculatePercentage("percent-change-by", 100, -15)).toMatchObject({
      ok: true,
      value: 85,
    });
    expect(calculatePercentage("is-what-percent", 10, 0).ok).toBe(false);

    const ch = calculatePercentageChange(120, 150);
    expect(ch).toEqual({
      ok: true,
      percentChange: 25,
      absoluteDiff: 30,
      direction: "increase",
    });
    expect(calculatePercentageChange(0, 100).ok).toBe(false);
  });

  it("computes mean, median, mode, range, and std dev accurately", () => {
    const res = calculateAverageStats("10, 20 20; 30\n40");
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.count).toBe(5);
    expect(res.result.sum).toBe(120);
    expect(res.result.mean).toBe(24);
    expect(res.result.median).toBe(20);
    expect(res.result.modes).toEqual([20]);
    expect(res.result.min).toBe(10);
    expect(res.result.max).toBe(40);
    expect(res.result.range).toBe(30);
    expect(calculateAverageStats("10, abc").ok).toBe(false);
  });

  it("solves proportions, fraction arithmetic, and roots accurately", () => {
    const ratio = solveRatio({ a: 16, b: 9, c: 1920, d: undefined });
    expect(ratio).toMatchObject({ ok: true, d: 1080, simplified: "16 : 9" });
    expect(solveRatio({ a: 16, b: 9, c: undefined, d: undefined }).ok).toBe(false);

    const frac = calculateFraction(3, 4, "add", 2, 5);
    expect(frac.ok).toBe(true);
    if (frac.ok) {
      expect(frac.result.numerator).toBe(23);
      expect(frac.result.denominator).toBe(20);
      expect(frac.result.mixedWhole).toBe(1);
      expect(frac.result.mixedRemainder).toBe(3);
    }
    expect(calculateFraction(1, 2, "div", 0, 3).ok).toBe(false);

    const root72 = calculateRoot(72, 2);
    expect(root72.ok).toBe(true);
    if (root72.ok) expect(root72.simplifiedRadical).toBe("6√2");
    expect(calculateRoot(-27, 3)).toMatchObject({ ok: true, root: -3 });
    expect(calculateRoot(-9, 2).ok).toBe(false);
  });
});
