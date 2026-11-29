import { describe, expect, it } from "vitest";
import { cleanFloat, formatNumber } from "@/lib/format";
import { searchTools } from "@/lib/search";
import { validateNumberInput } from "@/lib/validation";

describe("Formatting, Validation & Fuzzy Search", () => {
  it("normalizes IEEE-754 floating-point noise and -0", () => {
    expect(cleanFloat(0.1 + 0.2)).toBe(0.3);
    expect(Object.is(cleanFloat(-0), 0)).toBe(true);
    expect(formatNumber(0.1 + 0.2)).toBe("0.3");
  });

  it("validates numeric inputs with friendly inline messages", () => {
    expect(validateNumberInput("1,250.5")).toEqual({
      valid: true,
      value: 1250.5,
    });
    expect(validateNumberInput("").valid).toBe(false);
    expect(validateNumberInput("-", { allowNegative: true }).valid).toBe(false);
    expect(validateNumberInput("0", { allowZero: false }).valid).toBe(false);
    expect(validateNumberInput("-1", { allowNegative: false }).valid).toBe(false);
  });

  it("ranks exact, keyword, and fuzzy tool matches accurately", () => {
    const bmiMatches = searchTools("bmi");
    expect(bmiMatches[0]?.tool.slug).toBe("bmi-calculator");

    const fuzzyLength = searchTools("lnth");
    expect(fuzzyLength.some((m) => m.tool.slug === "length-converter")).toBe(true);

    const birthdayMatches = searchTools("birthday");
    expect(birthdayMatches[0]?.tool.slug).toBe("birthday-fun-facts");
    expect(birthdayMatches.some((m) => m.tool.slug === "age-calculator")).toBe(true);

    const keywordMatch = searchTools("dob");
    expect(keywordMatch[0]?.tool.slug).toBe("age-calculator");

    const emptyQuery = searchTools("");
    expect(emptyQuery.length).toBeGreaterThanOrEqual(3);
  });
});
