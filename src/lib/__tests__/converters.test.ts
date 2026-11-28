import { describe, expect, it } from "vitest";
import {
  convertCookingMeasurement,
  convertNumberBase,
  convertTemperature,
  convertTimeZone,
  intToRoman,
  numberToWords,
  romanToInt,
} from "@/lib/calculators/converters";
import {
  FALLBACK_USD_RATES,
  convertCurrencyAmount,
} from "@/lib/calculators/currency";
import {
  AREA_UNITS,
  DATA_SIZE_BINARY_UNITS,
  DATA_SIZE_DECIMAL_UNITS,
  PRESSURE_UNITS,
  SPEED_UNITS,
  WEIGHT_UNITS,
  convertLinearUnit,
} from "@/lib/units";

describe("Converters Engines", () => {
  it("converts linear unit families accurately without float drift", () => {
    expect(convertLinearUnit(1, "kg", "lb", WEIGHT_UNITS)).toBeCloseTo(2.20462262, 6);
    expect(convertLinearUnit(16, "oz", "lb", WEIGHT_UNITS)).toBe(1);
    expect(convertLinearUnit(10000, "m2", "ha", AREA_UNITS)).toBe(1);
    expect(convertLinearUnit(36, "kmh", "mps", SPEED_UNITS)).toBe(10);
    expect(convertLinearUnit(1, "gb", "mb", DATA_SIZE_DECIMAL_UNITS)).toBe(1000);
    expect(convertLinearUnit(1, "gb", "mb", DATA_SIZE_BINARY_UNITS)).toBe(1024);
    expect(convertLinearUnit(1, "bar", "kpa", PRESSURE_UNITS)).toBe(100);
  });

  it("converts temperatures and flags below absolute zero", () => {
    expect(convertTemperature(0, "c", "f")).toMatchObject({
      ok: true,
      converted: 32,
      belowAbsoluteZero: false,
    });
    expect(convertTemperature(-40, "c", "f")).toMatchObject({
      ok: true,
      converted: -40,
      belowAbsoluteZero: false,
    });
    expect(convertTemperature(-300, "c", "k")).toMatchObject({
      ok: true,
      belowAbsoluteZero: true,
    });
  });

  it("converts number bases with BigInt precision and validates invalid digits", () => {
    const res = convertNumberBase("255", 10);
    expect(res).toMatchObject({
      ok: true,
      binary: "11111111",
      octal: "377",
      hexadecimal: "FF",
      groupedBinary: "1111 1111",
    });

    const big = convertNumberBase("FFFFFFFFFFFFFFFF", 16);
    expect(big).toMatchObject({
      ok: true,
      decimal: "18446744073709551615",
    });

    expect(convertNumberBase("102", 2).ok).toBe(false);
  });

  it("validates Roman numerals, numbers-to-words, cooking, currency, and timezones", () => {
    expect(intToRoman(2026)).toMatchObject({ ok: true, roman: "MMXXVI" });
    expect(romanToInt("MMXXVI")).toEqual({ ok: true, value: 2026 });
    expect(romanToInt("IIII").ok).toBe(false);
    expect(intToRoman(4000).ok).toBe(false);

    expect(numberToWords("42")).toMatchObject({
      ok: true,
      words: "forty-two",
      currencyWords: "forty-two dollars",
    });
    expect(numberToWords("1234.05")).toMatchObject({
      ok: true,
      words: "one thousand, two hundred thirty-four point zero five",
      currencyWords: "one thousand, two hundred thirty-four dollars and five cents",
    });

    const flourCupToGrams = convertCookingMeasurement(1, "cup", "g", "flour");
    expect(flourCupToGrams.ok).toBe(true);
    if (flourCupToGrams.ok) expect(flourCupToGrams.converted).toBe(120);

    const usdToUsd = convertCurrencyAmount(100, "USD", "USD", FALLBACK_USD_RATES);
    expect(usdToUsd).toEqual({ ok: true, converted: 100, rate: 1 });

    const tz = convertTimeZone("2026-07-15", "12:00", "UTC", "Asia/Kolkata");
    expect(tz).toMatchObject({
      ok: true,
      targetTime24: "17:30",
      hourDiffLabel: "+5.5 hrs",
    });
  });
});
