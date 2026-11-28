import { cleanFloat } from "@/lib/format";

/**
 * Unbiased cryptographically random integer in [0, maxExclusive).
 * Falls back cleanly if Web Crypto is unavailable in constrained environments.
 */
function secureRandomInt(maxExclusive: number): number {
  if (maxExclusive <= 1) return 0;
  if (typeof globalThis.crypto?.getRandomValues === "function") {
    const limit = Math.floor(0x100000000 / maxExclusive) * maxExclusive;
    const buf = new Uint32Array(1);
    while (true) {
      globalThis.crypto.getRandomValues(buf);
      if (buf[0] < limit) {
        return buf[0] % maxExclusive;
      }
    }
  }
  return Math.floor(Math.random() * maxExclusive);
}

export interface PasswordOptions {
  length: number;
  uppercase: boolean;
  lowercase: boolean;
  numbers: boolean;
  symbols: boolean;
  excludeAmbiguous?: boolean;
}

const UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LOWER = "abcdefghijklmnopqrstuvwxyz";
const NUMS = "0123456789";
const SYMS = "!@#$%^&*()-_=+[]{};:,.<>?";
const AMBIGUOUS = new Set(["I", "l", "1", "O", "0", "|"]);

export function generatePassword(
  options: PasswordOptions
):
  | {
      ok: true;
      password: string;
      entropyBits: number;
      strengthLabel: "Weak" | "Fair" | "Strong" | "Very Strong";
    }
  | { ok: false; error: string } {
  const length = Math.max(4, Math.min(128, Math.round(options.length)));

  const filterAmbiguous = (chars: string) =>
    options.excludeAmbiguous
      ? chars
          .split("")
          .filter((c) => !AMBIGUOUS.has(c))
          .join("")
      : chars;

  const activePools: string[] = [];
  if (options.uppercase) activePools.push(filterAmbiguous(UPPER));
  if (options.lowercase) activePools.push(filterAmbiguous(LOWER));
  if (options.numbers) activePools.push(filterAmbiguous(NUMS));
  if (options.symbols) activePools.push(filterAmbiguous(SYMS));

  if (activePools.length === 0) {
    return {
      ok: false,
      error: "Enable at least one character type (uppercase, lowercase, numbers, or symbols).",
    };
  }

  const combinedPool = activePools.join("");
  const chars: string[] = [];

  // Guarantee at least one character from each enabled character class
  for (const pool of activePools) {
    if (chars.length < length) {
      chars.push(pool[secureRandomInt(pool.length)]);
    }
  }
  while (chars.length < length) {
    chars.push(combinedPool[secureRandomInt(combinedPool.length)]);
  }

  // Fisher-Yates shuffle
  for (let i = chars.length - 1; i > 0; i--) {
    const j = secureRandomInt(i + 1);
    const tmp = chars[i];
    chars[i] = chars[j];
    chars[j] = tmp;
  }

  const entropyBits = Math.round(length * Math.log2(combinedPool.length));
  const strengthLabel =
    entropyBits < 40
      ? "Weak"
      : entropyBits < 60
        ? "Fair"
        : entropyBits < 85
          ? "Strong"
          : "Very Strong";

  return {
    ok: true,
    password: chars.join(""),
    entropyBits,
    strengthLabel,
  };
}

export function generateRandomNumbers(options: {
  min: number;
  max: number;
  count: number;
  unique: boolean;
  sort?: boolean;
}): { ok: true; numbers: number[] } | { ok: false; error: string } {
  const { min, max, count, unique, sort = false } = options;
  if (!Number.isInteger(min) || !Number.isInteger(max)) {
    return { ok: false, error: "Min and Max must be whole numbers." };
  }
  if (min > max) {
    return { ok: false, error: "Minimum cannot be greater than maximum." };
  }
  if (!Number.isInteger(count) || count < 1 || count > 200) {
    return { ok: false, error: "Quantity must be between 1 and 200." };
  }

  const span = max - min + 1;
  if (unique && count > span) {
    return {
      ok: false,
      error: `Cannot pick ${count} unique numbers from a range of ${span}.`,
    };
  }

  const results: number[] = [];
  if (unique) {
    const picked = new Set<number>();
    while (picked.size < count) {
      picked.add(min + secureRandomInt(span));
    }
    results.push(...picked);
  } else {
    for (let i = 0; i < count; i++) {
      results.push(min + secureRandomInt(span));
    }
  }

  if (sort) {
    results.sort((a, b) => a - b);
  }

  return { ok: true, numbers: results };
}

export function pickRandomNames(
  rawList: string,
  winnerCount = 1
): { ok: true; winners: string[]; poolSize: number } | { ok: false; error: string } {
  const names = rawList
    .split(/[\r\n,]+/)
    .map((n) => n.trim())
    .filter(Boolean);

  if (names.length === 0) {
    return { ok: false, error: "Enter at least one name or item." };
  }
  if (!Number.isInteger(winnerCount) || winnerCount < 1) {
    return { ok: false, error: "Winner count must be at least 1." };
  }
  if (winnerCount > names.length) {
    return {
      ok: false,
      error: `Only ${names.length} entries available to pick from.`,
    };
  }

  const pool = [...names];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = secureRandomInt(i + 1);
    const tmp = pool[i];
    pool[i] = pool[j];
    pool[j] = tmp;
  }

  return { ok: true, winners: pool.slice(0, winnerCount), poolSize: names.length };
}

export function rollDice(
  count: number,
  sides: number
): { ok: true; rolls: number[]; total: number } | { ok: false; error: string } {
  if (!Number.isInteger(count) || count < 1 || count > 20) {
    return { ok: false, error: "Number of dice must be between 1 and 20." };
  }
  if (!Number.isInteger(sides) || sides < 2 || sides > 1000) {
    return { ok: false, error: "Dice sides must be between 2 and 1,000." };
  }

  const rolls: number[] = [];
  let total = 0;
  for (let i = 0; i < count; i++) {
    const val = 1 + secureRandomInt(sides);
    rolls.push(val);
    total += val;
  }
  return { ok: true, rolls, total };
}

export function flipCoins(
  count: number
): { heads: number; tails: number; results: Array<"Heads" | "Tails"> } {
  const safeCount = Math.max(1, Math.min(100, Math.round(count)));
  const results: Array<"Heads" | "Tails"> = [];
  let heads = 0;
  let tails = 0;
  for (let i = 0; i < safeCount; i++) {
    if (secureRandomInt(2) === 0) {
      results.push("Heads");
      heads++;
    } else {
      results.push("Tails");
      tails++;
    }
  }
  return { heads, tails, results };
}

export interface ColorConversions {
  hex: string;
  rgb: { r: number; g: number; b: number };
  hsl: { h: number; s: number; l: number };
  cmyk: { c: number; m: number; y: number; k: number };
  contrastVsWhite: number;
  contrastVsDark: number;
}

function relativeLuminance(r: number, g: number, b: number): number {
  const [rs, gs, bs] = [r, g, b].map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

export function rgbToColorResult(r: number, g: number, b: number): ColorConversions {
  const clampByte = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  const rb = clampByte(r);
  const gb = clampByte(g);
  const bb = clampByte(b);

  const hex =
    "#" +
    [rb, gb, bb]
      .map((v) => v.toString(16).padStart(2, "0"))
      .join("")
      .toUpperCase();

  const rn = rb / 255;
  const gn = gb / 255;
  const bn = bb / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case rn:
        h = (gn - bn) / d + (gn < bn ? 6 : 0);
        break;
      case gn:
        h = (bn - rn) / d + 2;
        break;
      case bn:
        h = (rn - gn) / d + 4;
        break;
    }
    h /= 6;
  }

  const k = 1 - max;
  const c = k === 1 ? 0 : (1 - rn - k) / (1 - k);
  const m = k === 1 ? 0 : (1 - gn - k) / (1 - k);
  const y = k === 1 ? 0 : (1 - bn - k) / (1 - k);

  const lum = relativeLuminance(rb, gb, bb);
  const whiteLum = 1;
  const darkLum = relativeLuminance(30, 27, 58); // #1E1B3A

  const contrastVsWhite = cleanFloat(
    (Math.max(lum, whiteLum) + 0.05) / (Math.min(lum, whiteLum) + 0.05),
    3
  );
  const contrastVsDark = cleanFloat(
    (Math.max(lum, darkLum) + 0.05) / (Math.min(lum, darkLum) + 0.05),
    3
  );

  return {
    hex,
    rgb: { r: rb, g: gb, b: bb },
    hsl: {
      h: Math.round(h * 360),
      s: Math.round(s * 100),
      l: Math.round(l * 100),
    },
    cmyk: {
      c: Math.round(c * 100),
      m: Math.round(m * 100),
      y: Math.round(y * 100),
      k: Math.round(k * 100),
    },
    contrastVsWhite,
    contrastVsDark,
  };
}

export function parseHexColor(
  rawHex: string
): { ok: true; color: ColorConversions } | { ok: false; error: string } {
  const cleaned = rawHex.trim().replace(/^#/, "");
  if (!/^([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(cleaned)) {
    return { ok: false, error: "Enter a 3- or 6-digit hex color (e.g. #7C5CFC)." };
  }
  const full =
    cleaned.length === 3
      ? cleaned
          .split("")
          .map((ch) => ch + ch)
          .join("")
      : cleaned;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  return { ok: true, color: rgbToColorResult(r, g, b) };
}

export function generateUuidV4List(
  count = 1,
  options: { uppercase?: boolean; hyphens?: boolean } = {}
): string[] {
  const safeCount = Math.max(1, Math.min(50, Math.round(count)));
  const { uppercase = false, hyphens = true } = options;
  const out: string[] = [];

  for (let i = 0; i < safeCount; i++) {
    let uuid: string;
    if (typeof globalThis.crypto?.randomUUID === "function") {
      uuid = globalThis.crypto.randomUUID();
    } else {
      const bytes = new Uint8Array(16);
      if (typeof globalThis.crypto?.getRandomValues === "function") {
        globalThis.crypto.getRandomValues(bytes);
      } else {
        for (let j = 0; j < 16; j++) bytes[j] = Math.floor(Math.random() * 256);
      }
      bytes[6] = (bytes[6] & 0x0f) | 0x40;
      bytes[8] = (bytes[8] & 0x3f) | 0x80;
      const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
      uuid = `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
    }

    if (!hyphens) uuid = uuid.replace(/-/g, "");
    if (uppercase) uuid = uuid.toUpperCase();
    out.push(uuid);
  }

  return out;
}
