/**
 * Pure engines for Pickers, Decision Makers, and Creative Generators.
 */

export function generateSecretSantaPairs(
  rawNames: string[]
): { ok: true; pairs: Array<{ giver: string; receiver: string }> } | { ok: false; error: string } {
  const names = Array.from(new Set(rawNames.map((n) => n.trim()).filter(Boolean)));
  if (names.length < 3) {
    return { ok: false, error: "Enter at least 3 unique participants for Secret Santa." };
  }

  // Fisher-Yates cyclic shuffle guarantees a single cycle -> zero self-assignments
  const shuffled = [...names];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  const pairs = shuffled.map((giver, idx) => ({
    giver,
    receiver: shuffled[(idx + 1) % shuffled.length],
  }));

  return { ok: true, pairs };
}

export function splitIntoRandomTeams(
  rawNames: string[],
  teamCount: number
): { ok: true; teams: string[][] } | { ok: false; error: string } {
  const names = rawNames.map((n) => n.trim()).filter(Boolean);
  if (names.length < 2) {
    return { ok: false, error: "Add at least 2 players to split into teams." };
  }
  const safeTeams = Math.max(2, Math.min(names.length, teamCount));
  const pool = [...names];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }

  const teams: string[][] = Array.from({ length: safeTeams }, () => []);
  pool.forEach((name, idx) => {
    teams[idx % safeTeams].push(name);
  });

  return { ok: true, teams };
}

export interface FancyStyle {
  id: string;
  label: string;
  transform: (text: string) => string;
}

function mapCodePointRanges(
  text: string,
  upperStart: number,
  lowerStart: number,
  digitStart?: number,
  exceptions: Record<string, string> = {}
): string {
  return Array.from(text)
    .map((ch) => {
      if (exceptions[ch]) return exceptions[ch];
      const code = ch.charCodeAt(0);
      if (code >= 65 && code <= 90) return String.fromCodePoint(upperStart + (code - 65));
      if (code >= 97 && code <= 122) return String.fromCodePoint(lowerStart + (code - 97));
      if (digitStart !== undefined && code >= 48 && code <= 57) {
        return String.fromCodePoint(digitStart + (code - 48));
      }
      return ch;
    })
    .join("");
}

const SMALL_CAPS_MAP: Record<string, string> = {
  a: "ᴀ", b: "ʙ", c: "ᴄ", d: "ᴅ", e: "ᴇ", f: "ғ", g: "ɢ", h: "ʜ", i: "ɪ",
  j: "ᴊ", k: "ᴋ", l: "ʟ", m: "ᴍ", n: "ɴ", o: "ᴏ", p: "ᴘ", q: "ǫ", r: "ʀ",
  s: "s", t: "ᴛ", u: "ᴜ", v: "ᴠ", w: "ᴡ", x: "x", y: "ʏ", z: "ᴢ",
};

const UPSIDE_DOWN_MAP: Record<string, string> = {
  a: "ɐ", b: "q", c: "ɔ", d: "p", e: "ǝ", f: "ɟ", g: "ƃ", h: "ɥ", i: "ᴉ",
  j: "ɾ", k: "ʞ", l: "l", m: "ɯ", n: "u", o: "o", p: "d", q: "b", r: "ɹ",
  s: "s", t: "ʇ", u: "n", v: "ʌ", w: "ʍ", x: "x", y: "ʎ", z: "z",
  A: "∀", B: "𐐒", C: "Ɔ", D: "ᗡ", E: "Ǝ", F: "Ⅎ", G: "פ", H: "H", I: "I",
  J: "ſ", K: "ʞ", L: "˥", M: "W", N: "N", O: "O", P: "Ԁ", Q: "Ό", R: "ᴚ",
  S: "S", T: "┴", U: "∩", V: "Λ", W: "M", X: "X", Y: "⅄", Z: "Z",
  "!": "¡", "?": "¿", ".": "˙", ",": "'",
};

export const FANCY_TEXT_STYLES: FancyStyle[] = [
  {
    id: "bold-script",
    label: "Bold Script (𝓯𝓪𝓷𝓬𝔂)",
    transform: (t) => mapCodePointRanges(t, 0x1d4d0, 0x1d4ea),
  },
  {
    id: "math-script",
    label: "Italic Script (𝒻𝒶𝓃𝒸𝓎)",
    transform: (t) =>
      mapCodePointRanges(t, 0x1d49c, 0x1d4b6, undefined, {
        B: "ℬ", E: "ℰ", F: "ℱ", H: "ℋ", I: "ℐ", L: "ℒ", M: "ℳ", R: "ℛ",
        e: "ℯ", g: "ℊ", o: "ℴ",
      }),
  },
  {
    id: "bold-sans",
    label: "Bold Sans (𝗳𝗮𝗻𝗰𝘆)",
    transform: (t) => mapCodePointRanges(t, 0x1d5d4, 0x1d5ee, 0x1d7ec),
  },
  {
    id: "double-struck",
    label: "Double Struck (𝕗𝕒𝕟𝕔𝕪)",
    transform: (t) =>
      mapCodePointRanges(t, 0x1d538, 0x1d552, 0x1d7d8, {
        C: "ℂ", H: "ℍ", N: "ℕ", P: "ℙ", Q: "ℚ", R: "ℝ", Z: "ℤ",
      }),
  },
  {
    id: "fraktur",
    label: "Gothic Fraktur (𝔣𝔞𝔫𝔠𝔶)",
    transform: (t) =>
      mapCodePointRanges(t, 0x1d504, 0x1d51e, undefined, {
        C: "ℭ", H: "ℌ", I: "ℑ", R: "ℜ", Z: "ℨ",
      }),
  },
  {
    id: "monospace",
    label: "Typewriter Mono (𝚏𝚊𝚗𝚌𝚢)",
    transform: (t) => mapCodePointRanges(t, 0x1d670, 0x1d68a, 0x1d7f6),
  },
  {
    id: "circled",
    label: "Bubble Circles (ⓕⓐⓝⓒⓨ)",
    transform: (t) =>
      mapCodePointRanges(t, 0x24b6, 0x24d0, 0x2460, { "0": "⓪" }),
  },
  {
    id: "small-caps",
    label: "Small Caps (ғᴀɴᴄʏ)",
    transform: (t) =>
      Array.from(t)
        .map((c) => SMALL_CAPS_MAP[c.toLowerCase()] ?? c)
        .join(""),
  },
  {
    id: "vaporwave",
    label: "Vaporwave Fullwidth (ｆａｎｃｙ)",
    transform: (t) =>
      Array.from(t)
        .map((ch) => {
          const c = ch.charCodeAt(0);
          if (ch === " ") return "　";
          if (c >= 33 && c <= 126) return String.fromCharCode(c + 0xfee0);
          return ch;
        })
        .join(""),
  },
  {
    id: "upside-down",
    label: "Upside Down (ʎɔuɐɟ)",
    transform: (t) =>
      Array.from(t)
        .reverse()
        .map((c) => UPSIDE_DOWN_MAP[c] ?? c)
        .join(""),
  },
];

export function generateColorPalette(baseHue?: number): string[] {
  const h = baseHue !== undefined ? ((baseHue % 360) + 360) % 360 : Math.floor(Math.random() * 360);
  const hslToHex = (hue: number, sat: number, light: number) => {
    const s = sat / 100;
    const l = light / 100;
    const a = s * Math.min(l, 1 - l);
    const f = (n: number) => {
      const k = (n + hue / 30) % 12;
      const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
      return Math.round(255 * color)
        .toString(16)
        .padStart(2, "0")
        .toUpperCase();
    };
    return `#${f(0)}${f(8)}${f(4)}`;
  };
  return [
    hslToHex(h, 82, 66),
    hslToHex((h + 28) % 360, 78, 72),
    hslToHex((h + 180) % 360, 74, 62),
    hslToHex((h + 210) % 360, 72, 74),
    hslToHex((h + 330) % 360, 68, 46),
  ];
}
