/**
 * Pure engines for Mini Utilities with a Fun Twist:
 * Morse Code, Binary UTF-8, Pig Latin, Emoji Translator, and ASCII Block Banners.
 */

const MORSE_MAP: Record<string, string> = {
  A: ".-", B: "-...", C: "-.-.", D: "-..", E: ".", F: "..-.", G: "--.", H: "....",
  I: "..", J: ".---", K: "-.-", L: ".-..", M: "--", N: "-.", O: "---", P: ".--.",
  Q: "--.-", R: ".-.", S: "...", T: "-", U: "..-", V: "...-", W: ".--", X: "-..-",
  Y: "-.--", Z: "--..", "0": "-----", "1": ".----", "2": "..---", "3": "...--",
  "4": "....-", "5": ".....", "6": "-....", "7": "--...", "8": "---..", "9": "----.",
  ".": ".-.-.-", ",": "--..--", "?": "..--..", "!": "-.-.--", "/": "-..-.", "-": "-....-",
};

const MORSE_REVERSE: Record<string, string> = Object.fromEntries(
  Object.entries(MORSE_MAP).map(([k, v]) => [v, k])
);

export function textToMorse(text: string): string {
  return text
    .toUpperCase()
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) =>
      Array.from(word)
        .map((c) => MORSE_MAP[c] ?? "")
        .filter(Boolean)
        .join(" ")
    )
    .join(" / ");
}

export function morseToText(morse: string): string {
  return morse
    .trim()
    .split(/\s*\/\s*|\s{3,}/)
    .map((word) =>
      word
        .trim()
        .split(/\s+/)
        .map((sym) => MORSE_REVERSE[sym] ?? "?")
        .join("")
    )
    .join(" ");
}

export function textToBinary(text: string): string {
  const bytes = new TextEncoder().encode(text);
  return Array.from(bytes)
    .map((b) => b.toString(2).padStart(8, "0"))
    .join(" ");
}

export function binaryToText(
  binary: string
): { ok: true; text: string } | { ok: false; error: string } {
  const cleaned = binary.trim().replace(/\s+/g, " ");
  if (!cleaned) return { ok: true, text: "" };
  const chunks = cleaned.includes(" ")
    ? cleaned.split(" ")
    : cleaned.match(/.{1,8}/g) ?? [];
  const bytes: number[] = [];
  for (const chunk of chunks) {
    if (!/^[01]{1,8}$/.test(chunk)) {
      return {
        ok: false,
        error: `Invalid binary byte "${chunk}". Use 8-bit 0s and 1s separated by spaces.`,
      };
    }
    bytes.push(parseInt(chunk, 2));
  }
  return { ok: true, text: new TextDecoder().decode(new Uint8Array(bytes)) };
}

export function toPigLatin(text: string): string {
  return text.replace(/[A-Za-z]+/g, (word) => {
    const isCapitalized = word[0] === word[0].toUpperCase() && word[0] !== word[0].toLowerCase();
    const isAllCaps = word.length > 1 && word === word.toUpperCase();
    const lower = word.toLowerCase();
    let transformed = "";

    if (/^[aeiou]/.test(lower)) {
      transformed = `${lower}yay`;
    } else {
      const m = lower.match(/^([^aeiou]+)(.*)$/);
      if (m && m[2]) {
        transformed = `${m[2]}${m[1]}ay`;
      } else {
        transformed = `${lower}ay`;
      }
    }

    if (isAllCaps) return transformed.toUpperCase();
    if (isCapitalized) return transformed[0].toUpperCase() + transformed.slice(1);
    return transformed;
  });
}

const EMOJI_WORDS: Record<string, string> = {
  love: "❤️", heart: "💖", happy: "😊", joy: "🎉", sad: "😢", fire: "🔥", cool: "😎",
  star: "⭐", stars: "🌟", sun: "☀️", moon: "🌙", rain: "🌧️", snow: "❄️", cake: "🎂",
  pizza: "🍕", burger: "🍔", coffee: "☕", tea: "🍵", music: "🎵", guitar: "🎸",
  cat: "🐱", dog: "🐶", rocket: "🚀", space: "🌌", money: "💸", time: "⏰", book: "📚",
  idea: "💡", laugh: "😂", party: "🥳", win: "🏆", trophy: "🏆", earth: "🌍", ocean: "🌊",
  flower: "🌸", tree: "🌳", work: "💼", code: "💻", game: "🎮", dice: "🎲", coin: "🪙",
  magic: "✨", sparkle: "✨", sleep: "😴", water: "💧", run: "🏃", car: "🚗", plane: "✈️",
  food: "🍽️", apple: "🍎", banana: "🍌", gift: "🎁", fast: "⚡", strong: "💪", home: "🏠",
};

export function translateToEmoji(text: string, mode: "append" | "replace"): string {
  return text.replace(/\b([A-Za-z]+)\b/g, (word) => {
    const emoji = EMOJI_WORDS[word.toLowerCase()];
    if (!emoji) return word;
    return mode === "replace" ? emoji : `${word} ${emoji}`;
  });
}

const BLOCK_FONT: Record<string, [string, string, string, string, string]> = {
  A: [" ███ ", "█   █", "█████", "█   █", "█   █"],
  B: ["████ ", "█   █", "████ ", "█   █", "████ "],
  C: [" ████", "█    ", "█    ", "█    ", " ████"],
  D: ["████ ", "█   █", "█   █", "█   █", "████ "],
  E: ["█████", "█    ", "████ ", "█    ", "█████"],
  F: ["█████", "█    ", "████ ", "█    ", "█    "],
  G: [" ████", "█    ", "█  ██", "█   █", " ████"],
  H: ["█   █", "█   █", "█████", "█   █", "█   █"],
  I: ["█████", "  █  ", "  █  ", "  █  ", "█████"],
  J: ["█████", "    █", "    █", "█   █", " ███ "],
  K: ["█   █", "█  █ ", "███  ", "█  █ ", "█   █"],
  L: ["█    ", "█    ", "█    ", "█    ", "█████"],
  M: ["█   █", "██ ██", "█ █ █", "█   █", "█   █"],
  N: ["█   █", "██  █", "█ █ █", "█  ██", "█   █"],
  O: [" ███ ", "█   █", "█   █", "█   █", " ███ "],
  P: ["████ ", "█   █", "████ ", "█    ", "█    "],
  Q: [" ███ ", "█   █", "█ █ █", "█  ██", " ████"],
  R: ["████ ", "█   █", "████ ", "█  █ ", "█   █"],
  S: [" ████", "█    ", " ███ ", "    █", "████ "],
  T: ["█████", "  █  ", "  █  ", "  █  ", "  █  "],
  U: ["█   █", "█   █", "█   █", "█   █", " ███ "],
  V: ["█   █", "█   █", "█   █", " █ █ ", "  █  "],
  W: ["█   █", "█   █", "█ █ █", "██ ██", "█   █"],
  X: ["█   █", " █ █ ", "  █  ", " █ █ ", "█   █"],
  Y: ["█   █", " █ █ ", "  █  ", "  █  ", "  █  "],
  Z: ["█████", "   █ ", "  █  ", " █   ", "█████"],
  "0": [" ███ ", "█  ██", "█ █ █", "██  █", " ███ "],
  "1": ["  █  ", " ██  ", "  █  ", "  █  ", "█████"],
  "2": ["████ ", "    █", " ███ ", "█    ", "█████"],
  "3": ["████ ", "    █", " ███ ", "    █", "████ "],
  "4": ["█   █", "█   █", "█████", "    █", "    █"],
  "5": ["█████", "█    ", "████ ", "    █", "████ "],
  "6": [" ███ ", "█    ", "████ ", "█   █", " ███ "],
  "7": ["█████", "    █", "   █ ", "  █  ", "  █  "],
  "8": [" ███ ", "█   █", " ███ ", "█   █", " ███ "],
  "9": [" ███ ", "█   █", " ████", "    █", " ███ "],
  "!": ["  █  ", "  █  ", "  █  ", "     ", "  █  "],
  "?": [" ███ ", "    █", "  ██ ", "     ", "  █  "],
  "-": ["     ", "     ", "█████", "     ", "     "],
  " ": ["   ", "   ", "   ", "   ", "   "],
};

export function renderAsciiBanner(text: string, char = "█"): string {
  const clean = text.toUpperCase().slice(0, 14);
  if (!clean.trim()) return "";
  const rows = ["", "", "", "", ""];
  for (const ch of clean) {
    const glyph = BLOCK_FONT[ch] ?? BLOCK_FONT[" "];
    for (let r = 0; r < 5; r++) {
      rows[r] += `${glyph[r].replace(/█/g, char)} `;
    }
  }
  return rows.map((r) => r.trimEnd()).join("\n");
}
