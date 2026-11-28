import { cleanFloat } from "@/lib/format";

export type TempUnit = "c" | "f" | "k" | "r";

export const TEMPERATURE_UNITS: Array<{
  id: TempUnit;
  label: string;
  symbol: string;
}> = [
  { id: "c", label: "Celsius", symbol: "°C" },
  { id: "f", label: "Fahrenheit", symbol: "°F" },
  { id: "k", label: "Kelvin", symbol: "K" },
  { id: "r", label: "Rankine", symbol: "°R" },
];

export function convertTemperature(
  value: number,
  from: TempUnit,
  to: TempUnit
):
  | {
      ok: true;
      converted: number;
      all: Record<TempUnit, number>;
      belowAbsoluteZero: boolean;
    }
  | { ok: false; error: string } {
  if (!Number.isFinite(value)) {
    return { ok: false, error: "Enter a valid temperature." };
  }

  let celsius: number;
  switch (from) {
    case "c":
      celsius = value;
      break;
    case "f":
      celsius = ((value - 32) * 5) / 9;
      break;
    case "k":
      celsius = value - 273.15;
      break;
    case "r":
      celsius = ((value - 491.67) * 5) / 9;
      break;
  }

  const all: Record<TempUnit, number> = {
    c: cleanFloat(celsius, 10),
    f: cleanFloat((celsius * 9) / 5 + 32, 10),
    k: cleanFloat(celsius + 273.15, 10),
    r: cleanFloat(((celsius + 273.15) * 9) / 5, 10),
  };

  return {
    ok: true,
    converted: all[to],
    all,
    belowAbsoluteZero: all.k < 0,
  };
}

export type BaseRadix = 2 | 8 | 10 | 16;

export function convertNumberBase(
  rawInput: string,
  fromBase: BaseRadix
):
  | {
      ok: true;
      binary: string;
      octal: string;
      decimal: string;
      hexadecimal: string;
      groupedBinary: string;
      bitLength: number;
    }
  | { ok: false; error: string } {
  const cleaned = rawInput.trim().replace(/[\s_]/g, "");
  if (!cleaned) {
    return { ok: false, error: "Enter an integer to convert across bases." };
  }

  const negative = cleaned.startsWith("-");
  const body = negative || cleaned.startsWith("+") ? cleaned.slice(1) : cleaned;
  if (!body) {
    return { ok: false, error: "Enter digits after the sign." };
  }

  const normalizedBody = body
    .replace(/^0b/i, "")
    .replace(/^0o/i, "")
    .replace(/^0x/i, "");

  const patterns: Record<BaseRadix, RegExp> = {
    2: /^[01]+$/,
    8: /^[0-7]+$/,
    10: /^[0-9]+$/,
    16: /^[0-9a-fA-F]+$/,
  };

  const targetDigits =
    fromBase === 2 && /^0b/i.test(body)
      ? body.slice(2)
      : fromBase === 8 && /^0o/i.test(body)
        ? body.slice(2)
        : fromBase === 16 && /^0x/i.test(body)
          ? body.slice(2)
          : body;

  if (!targetDigits || !patterns[fromBase].test(targetDigits)) {
    const allowed: Record<BaseRadix, string> = {
      2: "0 and 1",
      8: "0–7",
      10: "0–9",
      16: "0–9 and A–F",
    };
    return {
      ok: false,
      error: `Base ${fromBase} only accepts characters ${allowed[fromBase]}.`,
    };
  }

  try {
    const prefix = fromBase === 2 ? "0b" : fromBase === 8 ? "0o" : fromBase === 16 ? "0x" : "";
    const magnitude = BigInt(`${prefix}${targetDigits}`);
    const zero = BigInt(0);
    const value = negative && magnitude !== zero ? -magnitude : magnitude;
    const sign = value < zero ? "-" : "";
    const abs = value < zero ? -value : value;

    const bin = abs.toString(2);
    const padLen = Math.ceil(bin.length / 4) * 4;
    const paddedBin = bin.padStart(padLen, "0");
    const groupedBinary = `${sign}${paddedBin.match(/.{1,4}/g)?.join(" ") ?? bin}`;

    void normalizedBody;
    return {
      ok: true,
      binary: `${sign}${bin}`,
      octal: `${sign}${abs.toString(8)}`,
      decimal: `${sign}${abs.toString(10)}`,
      hexadecimal: `${sign}${abs.toString(16).toUpperCase()}`,
      groupedBinary,
      bitLength: bin.length,
    };
  } catch {
    return { ok: false, error: "Could not parse number in selected base." };
  }
}

const ROMAN_PAIRS: Array<[number, string]> = [
  [1000, "M"],
  [900, "CM"],
  [500, "D"],
  [400, "CD"],
  [100, "C"],
  [90, "XC"],
  [50, "L"],
  [40, "XL"],
  [10, "X"],
  [9, "IX"],
  [5, "V"],
  [4, "IV"],
  [1, "I"],
];

const ROMAN_VALUES: Record<string, number> = {
  I: 1,
  V: 5,
  X: 10,
  L: 50,
  C: 100,
  D: 500,
  M: 1000,
};

export function intToRoman(
  num: number
): { ok: true; roman: string; breakdown: string[] } | { ok: false; error: string } {
  if (!Number.isInteger(num) || num < 1 || num > 3999) {
    return {
      ok: false,
      error: "Standard Roman numerals support whole numbers from 1 to 3,999.",
    };
  }

  let rem = num;
  let roman = "";
  const breakdown: string[] = [];

  for (const [value, symbol] of ROMAN_PAIRS) {
    let count = 0;
    while (rem >= value) {
      roman += symbol;
      rem -= value;
      count++;
    }
    if (count > 0) {
      breakdown.push(`${symbol.repeat(count)} = ${value * count}`);
    }
  }

  return { ok: true, roman, breakdown };
}

export function romanToInt(
  raw: string
): { ok: true; value: number } | { ok: false; error: string } {
  const input = raw.trim().toUpperCase();
  if (!input) {
    return { ok: false, error: "Enter a Roman numeral (e.g. MMXXVI or XLII)." };
  }
  if (!/^[IVXLCDM]+$/.test(input)) {
    return {
      ok: false,
      error: "Roman numerals only use I, V, X, L, C, D, and M.",
    };
  }

  let total = 0;
  for (let i = 0; i < input.length; i++) {
    const curr = ROMAN_VALUES[input[i]];
    const next = ROMAN_VALUES[input[i + 1]] ?? 0;
    total += curr < next ? -curr : curr;
  }

  const canonical = intToRoman(total);
  if (!canonical.ok || canonical.roman !== input) {
    return {
      ok: false,
      error: `"${input}" is not a valid standard Roman numeral (did you mean ${canonical.ok ? canonical.roman : "1–3999"}?).`,
    };
  }

  return { ok: true, value: total };
}

const ONES = [
  "zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine",
  "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen",
  "seventeen", "eighteen", "nineteen",
];
const TENS = [
  "", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety",
];
const SCALES = ["", "thousand", "million", "billion", "trillion", "quadrillion"];

function chunkToWords(n: number): string {
  const parts: string[] = [];
  const hundreds = Math.floor(n / 100);
  const rem = n % 100;
  if (hundreds > 0) {
    parts.push(`${ONES[hundreds]} hundred`);
  }
  if (rem > 0) {
    if (rem < 20) {
      parts.push(ONES[rem]);
    } else {
      const t = Math.floor(rem / 10);
      const u = rem % 10;
      parts.push(u > 0 ? `${TENS[t]}-${ONES[u]}` : TENS[t]);
    }
  }
  return parts.join(" ");
}

export function numberToWords(
  rawInput: string
):
  | { ok: true; words: string; titleCase: string; currencyWords: string }
  | { ok: false; error: string } {
  const cleaned = rawInput.trim().replace(/,/g, "");
  if (!cleaned) {
    return { ok: false, error: "Enter a number to convert to words." };
  }
  if (!/^[+-]?(\d+(\.\d+)?|\.\d+)$/.test(cleaned)) {
    return { ok: false, error: "Enter a valid decimal or whole number." };
  }

  const negative = cleaned.startsWith("-");
  const unsigned = cleaned.replace(/^[+-]/, "");
  const [intPartRaw, decPartRaw] = unsigned.split(".");
  const intNormalized = intPartRaw.replace(/^0+/, "") || "0";

  if (intNormalized.length > 18) {
    return {
      ok: false,
      error: "Supports numbers up to 999 quadrillion (18 digits).",
    };
  }

  let intWords = "";
  if (intNormalized === "0") {
    intWords = "zero";
  } else {
    let remaining = BigInt(intNormalized);
    const zero = BigInt(0);
    const thousand = BigInt(1000);
    const groups: string[] = [];
    let scaleIdx = 0;
    while (remaining > zero) {
      const chunk = Number(remaining % thousand);
      if (chunk > 0) {
        const chunkText = chunkToWords(chunk);
        const scale = SCALES[scaleIdx];
        groups.unshift(scale ? `${chunkText} ${scale}` : chunkText);
      }
      remaining /= thousand;
      scaleIdx++;
    }
    intWords = groups.join(", ");
  }

  const signPrefix =
    negative && (intNormalized !== "0" || (decPartRaw && /[1-9]/.test(decPartRaw)))
      ? "minus "
      : "";

  let words = `${signPrefix}${intWords}`;
  if (decPartRaw !== undefined) {
    const decDigits = decPartRaw
      .split("")
      .map((d) => ONES[Number(d)])
      .join(" ");
    words += ` point ${decDigits}`;
  }

  const titleCase = words.replace(/\b\w/g, (c) => c.toUpperCase());

  // Check-writing currency phrasing
  const centsRaw = (decPartRaw ?? "").padEnd(2, "0").slice(0, 2);
  const centsNum = Number(centsRaw);
  const dollarLabel = intNormalized === "1" ? "dollar" : "dollars";
  const centLabel = centsNum === 1 ? "cent" : "cents";
  const currencyWords =
    centsNum > 0
      ? `${signPrefix}${intWords} ${dollarLabel} and ${chunkToWords(centsNum)} ${centLabel}`
      : `${signPrefix}${intWords} ${dollarLabel}`;

  return { ok: true, words, titleCase, currencyWords };
}

export type CookingUnitId = "cup" | "tbsp" | "tsp" | "floz" | "ml" | "l" | "g" | "oz";

export interface CookingIngredient {
  id: string;
  label: string;
  gramsPerCup: number;
}

export const COOKING_INGREDIENTS: CookingIngredient[] = [
  { id: "water", label: "Water / Broth", gramsPerCup: 236.588 },
  { id: "flour", label: "All-Purpose Flour", gramsPerCup: 120 },
  { id: "sugar", label: "Granulated White Sugar", gramsPerCup: 200 },
  { id: "brown-sugar", label: "Packed Brown Sugar", gramsPerCup: 220 },
  { id: "butter", label: "Butter", gramsPerCup: 227 },
  { id: "milk", label: "Milk", gramsPerCup: 244 },
  { id: "honey", label: "Honey / Maple Syrup", gramsPerCup: 340 },
  { id: "oats", label: "Rolled Oats", gramsPerCup: 90 },
  { id: "cocoa", label: "Unsweetened Cocoa Powder", gramsPerCup: 85 },
];

export const COOKING_UNITS: Array<{
  id: CookingUnitId;
  label: string;
  symbol: string;
  mlPerUnit?: number;
  gramsPerUnit?: number;
}> = [
  { id: "cup", label: "US Cup", symbol: "cup", mlPerUnit: 236.5882365 },
  { id: "tbsp", label: "Tablespoon", symbol: "tbsp", mlPerUnit: 14.78676478 },
  { id: "tsp", label: "Teaspoon", symbol: "tsp", mlPerUnit: 4.92892159 },
  { id: "floz", label: "Fluid Ounce", symbol: "fl oz", mlPerUnit: 29.57352956 },
  { id: "ml", label: "Milliliter", symbol: "mL", mlPerUnit: 1 },
  { id: "l", label: "Liter", symbol: "L", mlPerUnit: 1000 },
  { id: "g", label: "Gram (by ingredient)", symbol: "g", gramsPerUnit: 1 },
  { id: "oz", label: "Ounce (weight)", symbol: "oz", gramsPerUnit: 28.349523125 },
];

const ML_PER_CUP = 236.5882365;

export function convertCookingMeasurement(
  amount: number,
  fromUnitId: CookingUnitId,
  toUnitId: CookingUnitId,
  ingredientId: string
):
  | {
      ok: true;
      converted: number;
      all: Array<{ unit: (typeof COOKING_UNITS)[number]; value: number }>;
    }
  | { ok: false; error: string } {
  if (!Number.isFinite(amount) || amount < 0) {
    return { ok: false, error: "Measurement amount cannot be negative." };
  }

  const ingredient =
    COOKING_INGREDIENTS.find((i) => i.id === ingredientId) ??
    COOKING_INGREDIENTS[0];
  const fromUnit = COOKING_UNITS.find((u) => u.id === fromUnitId);
  const toUnit = COOKING_UNITS.find((u) => u.id === toUnitId);
  if (!fromUnit || !toUnit) {
    return { ok: false, error: "Select valid cooking units." };
  }

  const gramsPerMl = ingredient.gramsPerCup / ML_PER_CUP;

  const toMl = (val: number, unit: (typeof COOKING_UNITS)[number]) =>
    unit.mlPerUnit !== undefined
      ? val * unit.mlPerUnit
      : (val * (unit.gramsPerUnit ?? 1)) / gramsPerMl;

  const fromMl = (ml: number, unit: (typeof COOKING_UNITS)[number]) =>
    unit.mlPerUnit !== undefined
      ? ml / unit.mlPerUnit
      : (ml * gramsPerMl) / (unit.gramsPerUnit ?? 1);

  const mlValue = toMl(amount, fromUnit);
  const converted = cleanFloat(fromMl(mlValue, toUnit), 6);
  const all = COOKING_UNITS.map((unit) => ({
    unit,
    value: cleanFloat(fromMl(mlValue, unit), 6),
  }));

  return { ok: true, converted, all };
}

export interface TimeZoneOption {
  id: string;
  label: string;
  city: string;
}

export const POPULAR_TIMEZONES: TimeZoneOption[] = [
  { id: "UTC", label: "UTC — Coordinated Universal Time", city: "UTC" },
  { id: "America/New_York", label: "New York (EST/EDT)", city: "New York" },
  { id: "America/Chicago", label: "Chicago (CST/CDT)", city: "Chicago" },
  { id: "America/Denver", label: "Denver (MST/MDT)", city: "Denver" },
  { id: "America/Los_Angeles", label: "Los Angeles (PST/PDT)", city: "Los Angeles" },
  { id: "America/Toronto", label: "Toronto (EST/EDT)", city: "Toronto" },
  { id: "America/Sao_Paulo", label: "São Paulo (BRT)", city: "São Paulo" },
  { id: "Europe/London", label: "London (GMT/BST)", city: "London" },
  { id: "Europe/Paris", label: "Paris / Berlin (CET/CEST)", city: "Paris" },
  { id: "Asia/Dubai", label: "Dubai (GST)", city: "Dubai" },
  { id: "Asia/Kolkata", label: "Mumbai / Delhi (IST)", city: "India (IST)" },
  { id: "Asia/Singapore", label: "Singapore (SGT)", city: "Singapore" },
  { id: "Asia/Tokyo", label: "Tokyo (JST)", city: "Tokyo" },
  { id: "Asia/Shanghai", label: "Beijing / Shanghai (CST)", city: "Shanghai" },
  { id: "Asia/Seoul", label: "Seoul (KST)", city: "Seoul" },
  { id: "Australia/Sydney", label: "Sydney (AEST/AEDT)", city: "Sydney" },
  { id: "Pacific/Auckland", label: "Auckland (NZST/NZDT)", city: "Auckland" },
];

function getTzParts(date: Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).formatToParts(date);

  const get = (type: string) =>
    Number(parts.find((p) => p.type === type)?.value ?? 0);
  const hour = get("hour") === 24 ? 0 : get("hour");
  return Date.UTC(
    get("year"),
    get("month") - 1,
    get("day"),
    hour,
    get("minute"),
    get("second")
  );
}

/**
 * Resolves a wall-clock YYYY-MM-DD + HH:MM in `fromTz` into an instant Date,
 * then formats it into `toTz` using browser-native IANA DST rules.
 */
export function convertTimeZone(
  dateIso: string,
  time24: string,
  fromTz: string,
  toTz: string
):
  | {
      ok: true;
      targetDateFormatted: string;
      targetTime12: string;
      targetTime24: string;
      sourceTzAbbr: string;
      targetTzAbbr: string;
      hourDiffLabel: string;
      dayShiftLabel: string;
    }
  | { ok: false; error: string } {
  const dateMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateIso);
  const timeMatch = /^(\d{2}):(\d{2})$/.exec(time24);
  if (!dateMatch || !timeMatch) {
    return { ok: false, error: "Enter a valid date and time." };
  }

  const desiredWallUtcMs = Date.UTC(
    Number(dateMatch[1]),
    Number(dateMatch[2]) - 1,
    Number(dateMatch[3]),
    Number(timeMatch[1]),
    Number(timeMatch[2]),
    0
  );

  try {
    // Two-pass offset refinement accurately resolves DST boundaries
    const guess1 = new Date(desiredWallUtcMs);
    const offset1 = getTzParts(guess1, fromTz) - guess1.getTime();
    const guess2 = new Date(desiredWallUtcMs - offset1);
    const offset2 = getTzParts(guess2, fromTz) - guess2.getTime();
    const instant = new Date(desiredWallUtcMs - offset2);

    const targetDateFormatted = new Intl.DateTimeFormat("en-US", {
      timeZone: toTz,
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(instant);

    const targetTime12 = new Intl.DateTimeFormat("en-US", {
      timeZone: toTz,
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    }).format(instant);

    const targetTime24 = new Intl.DateTimeFormat("en-GB", {
      timeZone: toTz,
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(instant);

    const getAbbr = (tz: string) =>
      new Intl.DateTimeFormat("en-US", {
        timeZone: tz,
        timeZoneName: "short",
      })
        .formatToParts(instant)
        .find((p) => p.type === "timeZoneName")?.value ?? tz;

    const fromOffsetMin = Math.round(
      (getTzParts(instant, fromTz) - instant.getTime()) / 60000
    );
    const toOffsetMin = Math.round(
      (getTzParts(instant, toTz) - instant.getTime()) / 60000
    );
    const diffHours = cleanFloat((toOffsetMin - fromOffsetMin) / 60, 4);
    const hourDiffLabel =
      diffHours === 0
        ? "Same time"
        : `${diffHours > 0 ? "+" : ""}${diffHours} hrs`;

    const fromDayStr = new Intl.DateTimeFormat("en-CA", {
      timeZone: fromTz,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(instant);
    const toDayStr = new Intl.DateTimeFormat("en-CA", {
      timeZone: toTz,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(instant);

    const dayShiftLabel =
      fromDayStr === toDayStr
        ? "Same day"
        : toDayStr > fromDayStr
          ? "Next day (+1d)"
          : "Previous day (-1d)";

    return {
      ok: true,
      targetDateFormatted,
      targetTime12,
      targetTime24,
      sourceTzAbbr: getAbbr(fromTz),
      targetTzAbbr: getAbbr(toTz),
      hourDiffLabel,
      dayShiftLabel,
    };
  } catch {
    return { ok: false, error: "Unsupported time zone selection." };
  }
}
