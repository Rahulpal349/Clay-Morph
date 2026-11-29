/**
 * Pure deterministic & playful engines for Personality & Predictions tools.
 */

export function hashString(input: string): number {
  let h = 2166136261;
  const normalized = input.trim().toLowerCase();
  for (let i = 0; i < normalized.length; i++) {
    h ^= normalized.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export interface NameMeaningProfile {
  originVibe: string;
  coreTrait: string;
  element: string;
  rulingNumber: number;
  strengths: string[];
  summary: string;
}

const ORIGINS = [
  "Solar & Luminous",
  "Classic Literary",
  "Oceanic & Flowing",
  "Earth-Rooted Heritage",
  "Celestial & Dreamy",
  "Bold Warrior Spirit",
  "Meadow & Lyric",
  "Modern Minimalist",
];

const TRAITS = [
  "Quietly Magnetic",
  "Fearlessly Curious",
  "Warmly Diplomatic",
  "Sharply Inventive",
  "Steadfastly Loyal",
  "Artistically Expressive",
  "Strategically Calm",
  "Effortlessly Playful",
];

const ELEMENTS = ["Fire 🔥", "Water 🌊", "Air 🌬️", "Earth 🌿", "Aether ✨"];

const STRENGTH_POOL = [
  "Creative problem solving",
  "Reading a room quickly",
  "Calming tense moments",
  "Spotting hidden patterns",
  "Turning ideas into plans",
  "Inspiring quiet confidence",
  "Memorable storytelling",
  "Adapting under pressure",
];

export function analyzeNameMeaning(name: string): NameMeaningProfile {
  const clean = name.trim();
  const h = hashString(clean);
  const vowels = (clean.match(/[aeiou]/gi) ?? []).length;
  const rulingNumber = ((h % 9) + 1);
  const originVibe = ORIGINS[h % ORIGINS.length];
  const coreTrait = TRAITS[(h >>> 4) % TRAITS.length];
  const element = ELEMENTS[(h >>> 8) % ELEMENTS.length];

  const strengths = [
    STRENGTH_POOL[h % STRENGTH_POOL.length],
    STRENGTH_POOL[(h + 3) % STRENGTH_POOL.length],
    STRENGTH_POOL[(h + 5) % STRENGTH_POOL.length],
  ];

  const vowelBalance =
    vowels >= clean.length / 2
      ? "melodic vowel cadence"
      : "crisp consonant structure";

  return {
    originVibe,
    coreTrait,
    element,
    rulingNumber,
    strengths,
    summary: `With its ${vowelBalance}, "${clean}" carries a ${originVibe.toLowerCase()} aura — blending ${coreTrait.toLowerCase()} energy with the element of ${element}.`,
  };
}

export function generateLuckyNumbers(
  seedText: string,
  count: number,
  maxNum: number
): number[] {
  const safeMax = Math.max(count, Math.min(999, maxNum));
  let h = hashString(seedText || String(Date.now()));
  const set = new Set<number>();
  let step = 1;
  while (set.size < count && step < 500) {
    h = hashString(`${h}-${seedText}-${step++}`);
    set.add((h % safeMax) + 1);
  }
  return Array.from(set).sort((a, b) => a - b);
}

export interface LuckyColorInfo {
  name: string;
  hex: string;
  meaning: string;
  pairing: string;
}

const LUCKY_COLORS: LuckyColorInfo[] = [
  { name: "Electric Lavender", hex: "#7C5CFC", meaning: "Spark creativity & bold intuition", pairing: "Soft Cream" },
  { name: "Mint Horizon", hex: "#10B981", meaning: "Fresh momentum & clear focus", pairing: "Crisp White" },
  { name: "Sunset Apricot", hex: "#F97316", meaning: "Social warmth & spontaneous joy", pairing: "Warm Sand" },
  { name: "Celestial Blue", hex: "#0EA5E9", meaning: "Calm clarity in conversations", pairing: "Slate Silver" },
  { name: "Rose Quartz", hex: "#EC4899", meaning: "Kindness, charm & emotional ease", pairing: "Soft Lilac" },
  { name: "Sunbeam Gold", hex: "#F59E0B", meaning: "Confidence & bright breakthroughs", pairing: "Deep Plum" },
  { name: "Emerald Jade", hex: "#059669", meaning: "Steady growth & grounded patience", pairing: "Ivory Mist" },
  { name: "Coral Ember", hex: "#F43F5E", meaning: "Brave action & passionate craft", pairing: "Midnight Navy" },
];

export function getLuckyColorForSeed(seed: string, dateIso: string): LuckyColorInfo {
  const h = hashString(`${seed.trim().toLowerCase()}-${dateIso}`);
  return LUCKY_COLORS[h % LUCKY_COLORS.length];
}

export interface ZodiacSign {
  id: string;
  name: string;
  symbol: string;
  dates: string;
  element: "Fire" | "Earth" | "Air" | "Water";
}

export const ZODIAC_SIGNS: ZodiacSign[] = [
  { id: "aries", name: "Aries", symbol: "♈", dates: "Mar 21 – Apr 19", element: "Fire" },
  { id: "taurus", name: "Taurus", symbol: "♉", dates: "Apr 20 – May 20", element: "Earth" },
  { id: "gemini", name: "Gemini", symbol: "♊", dates: "May 21 – Jun 20", element: "Air" },
  { id: "cancer", name: "Cancer", symbol: "♋", dates: "Jun 21 – Jul 22", element: "Water" },
  { id: "leo", name: "Leo", symbol: "♌", dates: "Jul 23 – Aug 22", element: "Fire" },
  { id: "virgo", name: "Virgo", symbol: "♍", dates: "Aug 23 – Sep 22", element: "Earth" },
  { id: "libra", name: "Libra", symbol: "♎", dates: "Sep 23 – Oct 22", element: "Air" },
  { id: "scorpio", name: "Scorpio", symbol: "♏", dates: "Oct 23 – Nov 21", element: "Water" },
  { id: "sagittarius", name: "Sagittarius", symbol: "♐", dates: "Nov 22 – Dec 21", element: "Fire" },
  { id: "capricorn", name: "Capricorn", symbol: "♑", dates: "Dec 22 – Jan 19", element: "Earth" },
  { id: "aquarius", name: "Aquarius", symbol: "♒", dates: "Jan 20 – Feb 18", element: "Air" },
  { id: "pisces", name: "Pisces", symbol: "♓", dates: "Feb 19 – Mar 20", element: "Water" },
];

const HOROSCOPE_OPENERS = [
  "A small unexpected message opens an easy new path before evening.",
  "Your practical instincts beat overthinking today — trust the first clear draft.",
  "Energy flows best when you tackle one lingering detail you kept postponing.",
  "Someone nearby notices your consistency more than you realize.",
  "Midday brings a sudden spark of clarity for a creative or financial choice.",
  "Slow down just enough to enjoy the progress you have already built.",
];

const HOROSCOPE_ADVICE = [
  "Say yes to a brief walk or fresh change of scenery.",
  "Keep your plans simple and leave breathing room after 4 PM.",
  "Share credit openly — it multiplies momentum around you.",
  "Protect an hour of uninterrupted focus for something you truly care about.",
];

export function getDailyHoroscope(signId: string, dateIso: string) {
  const sign = ZODIAC_SIGNS.find((s) => s.id === signId) ?? ZODIAC_SIGNS[0];
  const h = hashString(`${sign.id}-${dateIso}`);
  const mood = ["Radiant", "Focused", "Reflective", "Adventurous", "Playful"][h % 5];
  const score = 72 + (h % 27);
  return {
    sign,
    mood,
    luckyHour: `${(h % 11) + 1}:00 ${(h & 1) === 0 ? "AM" : "PM"}`,
    score,
    reading: `${HOROSCOPE_OPENERS[h % HOROSCOPE_OPENERS.length]} ${HOROSCOPE_ADVICE[(h >>> 3) % HOROSCOPE_ADVICE.length]}`,
  };
}

export function calculateCompatibility(first: string, second: string, mode: "names" | "zodiac") {
  const a = first.trim();
  const b = second.trim();
  const pair = [a.toLowerCase(), b.toLowerCase()].sort().join("::");
  const h = hashString(`${mode}-${pair}`);
  const score = 52 + (h % 48); // Uplifting 52%–99%
  const chemistry = 55 + ((h >>> 4) % 45);
  const communication = 50 + ((h >>> 8) % 50);
  const humor = 58 + ((h >>> 12) % 42);

  let tier = "Warm Companions";
  if (score >= 90) tier = "Cosmic Match ✨";
  else if (score >= 80) tier = "Dynamic Duo 💫";
  else if (score >= 70) tier = "Easy Harmony 🌿";

  return { score, chemistry, communication, humor, tier };
}

export function rateNameScore(name: string) {
  const clean = name.trim();
  const h = hashString(clean);
  const score = 64 + (h % 36); // 64..99
  const memorability = 60 + ((h >>> 3) % 40);
  const rhythm = 62 + ((h >>> 6) % 38);
  const uniqueness = 58 + ((h >>> 9) % 42);

  const badge =
    score >= 92
      ? "S-Tier Iconic Name 👑"
      : score >= 82
        ? "Top-Chart Charisma 🌟"
        : score >= 72
          ? "Timeless & Approachable ✨"
          : "Rare Indie Energy 🎵";

  return { score, memorability, rhythm, uniqueness, badge };
}

export const FORTUNE_COOKIES = [
  "Your next bold experiment will teach you twice what careful hesitation ever could.",
  "A casual conversation this week hides an idea worth writing down.",
  "Clarity arrives not when you know every step, only when you take the first.",
  "Something you built months ago is about to pay back your patience.",
  "The kindness you gave casually is remembered longer than you think.",
  "A small daily habit is quietly compounding into your biggest advantage.",
  "Expect a pleasant surprise inside a routine Tuesday.",
  "Good luck favors minds prepared with curiosity and a sense of humor.",
  "Your best chapter doesn't look like anyone else's — keep writing yours.",
  "Two tiny fixes today will save you hours next month.",
];

export const MAGIC_8_ANSWERS: Array<{ text: string; tone: "yes" | "maybe" | "no" }> = [
  { text: "It is decidedly so.", tone: "yes" },
  { text: "Without a doubt.", tone: "yes" },
  { text: "Yes, definitely.", tone: "yes" },
  { text: "Signs point to yes.", tone: "yes" },
  { text: "Most likely.", tone: "yes" },
  { text: "Ask again later.", tone: "maybe" },
  { text: "Better not tell you now.", tone: "maybe" },
  { text: "Concentrate and ask again.", tone: "maybe" },
  { text: "My sources say no.", tone: "no" },
  { text: "Outlook not so good.", tone: "no" },
  { text: "Very doubtful.", tone: "no" },
  { text: "Don't count on it.", tone: "no" },
];
