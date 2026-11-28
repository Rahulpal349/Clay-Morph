import { describe, expect, it } from "vitest";
import { calculateLengthConversion } from "@/lib/calculators/length";

describe("Length Converter Engine", () => {
  it("performs exact international metric & imperial conversions", () => {
    const ftToIn = calculateLengthConversion("1", "ft", "in");
    expect(ftToIn.ok).toBe(true);
    if (ftToIn.ok) expect(ftToIn.result.convertedValue).toBe(12);

    const ydToIn = calculateLengthConversion("1", "yd", "in");
    expect(ydToIn.ok).toBe(true);
    if (ydToIn.ok) expect(ydToIn.result.convertedValue).toBe(36);

    const miToFt = calculateLengthConversion("1", "mi", "ft");
    expect(miToFt.ok).toBe(true);
    if (miToFt.ok) expect(miToFt.result.convertedValue).toBe(5280);

    const inToCm = calculateLengthConversion("1", "in", "cm");
    expect(inToCm.ok).toBe(true);
    if (inToCm.ok) expect(inToCm.result.convertedValue).toBe(2.54);

    const cmToM = calculateLengthConversion("100", "cm", "m");
    expect(cmToM.ok).toBe(true);
    if (cmToM.ok) expect(cmToM.result.convertedValue).toBe(1);
  });

  it("eliminates floating-point drift on chained ratios", () => {
    const ftToYd = calculateLengthConversion("3", "ft", "yd");
    expect(ftToYd.ok).toBe(true);
    if (ftToYd.ok) expect(ftToYd.result.convertedValue).toBe(1);

    const mToCm = calculateLengthConversion("0.3", "m", "cm");
    expect(mToCm.ok).toBe(true);
    if (mToCm.ok) expect(mToCm.result.convertedValue).toBe(30);
  });

  it("handles zero input and returns all 8 unit conversions", () => {
    const zero = calculateLengthConversion("0", "km", "mi");
    expect(zero.ok).toBe(true);
    if (zero.ok) {
      expect(zero.result.convertedValue).toBe(0);
      expect(zero.result.allConversions).toHaveLength(8);
    }
  });

  it("rejects negative, empty, and non-numeric inputs gracefully", () => {
    expect(calculateLengthConversion("-5", "m", "cm").ok).toBe(false);
    expect(calculateLengthConversion("", "m", "cm").ok).toBe(false);
    expect(calculateLengthConversion("abc", "m", "cm").ok).toBe(false);
  });
});
