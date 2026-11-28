export interface TextAnalysisResult {
  words: number;
  charactersWithSpaces: number;
  charactersWithoutSpaces: number;
  utf8Bytes: number;
  sentences: number;
  paragraphs: number;
  lines: number;
  readingTimeMinutes: number;
  speakingTimeMinutes: number;
  topKeywords: Array<{ word: string; count: number }>;
}

const STOP_WORDS = new Set([
  "the", "a", "an", "and", "or", "but", "in", "on", "at", "to", "for",
  "of", "with", "is", "are", "was", "were", "be", "been", "it", "this",
  "that", "as", "by", "from", "not", "you", "your", "i", "we", "they",
]);

export function analyzeText(text: string): TextAnalysisResult {
  const charactersWithSpaces = text.length;
  const charactersWithoutSpaces = text.replace(/\s/g, "").length;
  const utf8Bytes = new TextEncoder().encode(text).length;

  const trimmed = text.trim();
  const wordTokens = trimmed ? trimmed.split(/\s+/).filter(Boolean) : [];
  const words = wordTokens.length;

  const lines = text === "" ? 0 : text.split(/\r\n|\r|\n/).length;
  const paragraphs = trimmed
    ? trimmed.split(/\n\s*\n/).filter((p) => p.trim().length > 0).length
    : 0;
  const sentences = trimmed
    ? trimmed.split(/[.!?]+(?:\s|$)/).filter((s) => s.trim().length > 0).length
    : 0;

  const readingTimeMinutes = words === 0 ? 0 : Math.max(1, Math.ceil(words / 200));
  const speakingTimeMinutes = words === 0 ? 0 : Math.max(1, Math.ceil(words / 130));

  const counts = new Map<string, number>();
  for (const token of wordTokens) {
    const clean = token.toLowerCase().replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "");
    if (clean.length >= 2 && !STOP_WORDS.has(clean)) {
      counts.set(clean, (counts.get(clean) ?? 0) + 1);
    }
  }

  const topKeywords = Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([word, count]) => ({ word, count }));

  return {
    words,
    charactersWithSpaces,
    charactersWithoutSpaces,
    utf8Bytes,
    sentences,
    paragraphs,
    lines,
    readingTimeMinutes,
    speakingTimeMinutes,
    topKeywords,
  };
}

export type TextCaseMode =
  | "upper"
  | "lower"
  | "title"
  | "sentence"
  | "camel"
  | "pascal"
  | "snake"
  | "kebab";

const MINOR_TITLE_WORDS = new Set([
  "a", "an", "and", "as", "at", "but", "by", "for", "if", "in",
  "nor", "of", "on", "or", "per", "the", "to", "up", "via",
]);

function splitWordsForIdentifiers(text: string): string[] {
  return text
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/[_-]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}

export function convertTextCase(text: string, mode: TextCaseMode): string {
  switch (mode) {
    case "upper":
      return text.toUpperCase();
    case "lower":
      return text.toLowerCase();
    case "title": {
      const words = text.toLowerCase().split(/(\s+)/);
      const nonSpaceIndices = words
        .map((part, i) => (/\s+/.test(part) || !part ? -1 : i))
        .filter((i) => i !== -1);
      const firstIdx = nonSpaceIndices[0];
      const lastIdx = nonSpaceIndices[nonSpaceIndices.length - 1];
      return words
        .map((part, idx) => {
          if (/\s+/.test(part) || !part) return part;
          if (idx !== firstIdx && idx !== lastIdx && MINOR_TITLE_WORDS.has(part)) {
            return part;
          }
          return part.charAt(0).toUpperCase() + part.slice(1);
        })
        .join("");
    }
    case "sentence": {
      return text
        .toLowerCase()
        .replace(/(^\s*[a-z]|[.!?]\s+[a-z])/g, (m) => m.toUpperCase());
    }
    case "camel": {
      const parts = splitWordsForIdentifiers(text);
      return parts
        .map((w, i) =>
          i === 0
            ? w.toLowerCase()
            : w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()
        )
        .join("");
    }
    case "pascal": {
      const parts = splitWordsForIdentifiers(text);
      return parts
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
        .join("");
    }
    case "snake":
      return splitWordsForIdentifiers(text)
        .map((w) => w.toLowerCase())
        .join("_");
    case "kebab":
      return splitWordsForIdentifiers(text)
        .map((w) => w.toLowerCase())
        .join("-");
  }
}

export type ReverseTextMode = "characters" | "words" | "each-word" | "lines";

export function reverseText(text: string, mode: ReverseTextMode): string {
  switch (mode) {
    case "characters":
      // Spread preserves Unicode surrogate pairs (emojis/accents) cleanly
      return Array.from(text).reverse().join("");
    case "words":
      return text.split(/(\s+)/).reverse().join("");
    case "each-word":
      return text
        .split(/(\s+)/)
        .map((part) =>
          /\s+/.test(part) ? part : Array.from(part).reverse().join("")
        )
        .join("");
    case "lines":
      return text.split(/\r?\n/).reverse().join("\n");
  }
}

export function removeDuplicateLines(
  text: string,
  options: {
    caseSensitive?: boolean;
    trimLines?: boolean;
    removeEmpty?: boolean;
    sortAlphabetically?: boolean;
  } = {}
): {
  cleaned: string;
  originalCount: number;
  uniqueCount: number;
  removedCount: number;
} {
  const {
    caseSensitive = true,
    trimLines = true,
    removeEmpty = true,
    sortAlphabetically = false,
  } = options;

  if (!text) {
    return { cleaned: "", originalCount: 0, uniqueCount: 0, removedCount: 0 };
  }

  const rawLines = text.split(/\r?\n/);
  const seen = new Set<string>();
  const kept: string[] = [];

  for (const raw of rawLines) {
    const line = trimLines ? raw.trim() : raw;
    if (removeEmpty && line === "") continue;
    const key = caseSensitive ? line : line.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      kept.push(line);
    }
  }

  if (sortAlphabetically) {
    kept.sort((a, b) => a.localeCompare(b));
  }

  return {
    cleaned: kept.join("\n"),
    originalCount: rawLines.length,
    uniqueCount: kept.length,
    removedCount: Math.max(0, rawLines.length - kept.length),
  };
}

const LOREM_SENTENCES = [
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
  "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
  "Curabitur pretium tincidunt lacus, nulla gravida orci a odio.",
  "Nullam varius, turpis et commodo pharetra, est eros bibendum elit, nec luctus magna felis sollicitudin mauris.",
  "Integer in mauris eu nibh euismod gravida.",
  "Phasellus fermentum in, dolor pellentesque facilisis.",
  "Praesent dapibus, neque id cursus faucibus, tortor neque egestas augue, eu vulputate magna eros eu erat.",
  "Aliquam erat volutpat, nam dui mi, tincidunt quis, accumsan porttitor, facilisis luctus, metus.",
  "Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas.",
];

export function generateLoremIpsum(
  count: number,
  unit: "paragraphs" | "sentences" | "words",
  startWithClassic = true
): string {
  const safeCount = Math.max(1, Math.min(50, Math.round(count)));

  if (unit === "words") {
    const pool = LOREM_SENTENCES.join(" ")
      .replace(/[.,]/g, "")
      .toLowerCase()
      .split(/\s+/);
    const out: string[] = [];
    for (let i = 0; i < safeCount; i++) {
      const idx = startWithClassic ? i % pool.length : (i + 7) % pool.length;
      out.push(pool[idx]);
    }
    const text = out.join(" ");
    return text.charAt(0).toUpperCase() + text.slice(1) + ".";
  }

  if (unit === "sentences") {
    const out: string[] = [];
    for (let i = 0; i < safeCount; i++) {
      const idx = startWithClassic
        ? i % LOREM_SENTENCES.length
        : (i + 2) % LOREM_SENTENCES.length;
      out.push(LOREM_SENTENCES[idx]);
    }
    return out.join(" ");
  }

  const paragraphs: string[] = [];
  for (let p = 0; p < safeCount; p++) {
    const sentencesPerPara = 4;
    const chunk: string[] = [];
    for (let s = 0; s < sentencesPerPara; s++) {
      const idx =
        p === 0 && s === 0 && startWithClassic
          ? 0
          : (p * 3 + s + (startWithClassic ? 0 : 2)) % LOREM_SENTENCES.length;
      chunk.push(LOREM_SENTENCES[idx]);
    }
    paragraphs.push(chunk.join(" "));
  }
  return paragraphs.join("\n\n");
}

export function textToSlug(
  text: string,
  options: { separator?: "-" | "_"; lowercase?: boolean; maxLength?: number } = {}
): string {
  const { separator = "-", lowercase = true, maxLength = 0 } = options;

  let slug = text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9\s_-]+/g, " ")
    .trim()
    .replace(/[\s_-]+/g, separator);

  if (lowercase) {
    slug = slug.toLowerCase();
  }

  const escapedSep = separator === "-" ? "\\-" : "_";
  slug = slug.replace(new RegExp(`^${escapedSep}+|${escapedSep}+$`, "g"), "");

  if (maxLength > 0 && slug.length > maxLength) {
    slug = slug
      .slice(0, maxLength)
      .replace(new RegExp(`${escapedSep}+$`, "g"), "");
  }

  return slug;
}
