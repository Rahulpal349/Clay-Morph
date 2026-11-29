/**
 * Category taxonomy & pastel claymorphic color tokens.
 * Each category maps to a tile color, gradient, shadow tint, and route `/category/[slug]`.
 */
export type CategoryId =
  | "math"
  | "finance"
  | "health"
  | "date-time"
  | "converters"
  | "text-tools"
  | "generators"
  | "helpers"
  | "games"
  | "personality"
  | "pickers"
  | "trackers";

export type AccentTheme =
  | "lavender"
  | "orange"
  | "pink"
  | "yellow"
  | "green"
  | "blue"
  | "lilac"
  | "teal";

export interface CategoryDefinition {
  id: CategoryId;
  slug: CategoryId;
  name: string;
  shortName: string;
  description: string;
  emoji: string;
  theme: AccentTheme;
  /** Tailwind / CSS visual token keys used by CategoryTile and ToolCard */
  tileGradient: string;
  badgeBg: string;
  badgeText: string;
  ringColor: string;
  glowShadow: string;
}

export const CATEGORIES: CategoryDefinition[] = [
  {
    id: "math",
    slug: "math",
    name: "Math",
    shortName: "Math",
    description:
      "Basic, scientific, percentage, fraction, ratio, root, and statistical calculators.",
    emoji: "🧮",
    theme: "lavender",
    tileGradient:
      "from-[#ECE8FF] via-[#E5DFFF] to-[#D6CCFF] dark:from-[#2D2654] dark:via-[#27214A] dark:to-[#211B40]",
    badgeBg: "bg-[#EFEBFF] dark:bg-[#2F2859]",
    badgeText: "text-[#6246EA] dark:text-[#BDB2FF]",
    ringColor: "ring-[#7C5CFC]/25",
    glowShadow: "shadow-[0_12px_24px_-10px_rgba(124,92,252,0.35)]",
  },
  {
    id: "converters",
    slug: "converters",
    name: "Converters",
    shortName: "Converters",
    description:
      "Accurate unit converters for length, weight, temperature, volume, speed, data, currency, time zones, and more.",
    emoji: "📏",
    theme: "green",
    tileGradient:
      "from-[#E6FAEE] via-[#D8F6E5] to-[#C2EED6] dark:from-[#1B3A2C] dark:via-[#173226] dark:to-[#132920]",
    badgeBg: "bg-[#E4F8EC] dark:bg-[#1D3E2E]",
    badgeText: "text-[#15803D] dark:text-[#86EFAC]",
    ringColor: "ring-[#22C55E]/25",
    glowShadow: "shadow-[0_12px_24px_-10px_rgba(34,197,94,0.3)]",
  },
  {
    id: "finance",
    slug: "finance",
    name: "Finance",
    shortName: "Finance",
    description:
      "Smart money calculators for GST, loan EMIs, simple & compound interest, SIP returns, and salary conversions.",
    emoji: "🪙",
    theme: "orange",
    tileGradient:
      "from-[#FFF1E4] via-[#FFE6CE] to-[#FFD5B0] dark:from-[#442A1B] dark:via-[#3A2316] dark:to-[#311D12]",
    badgeBg: "bg-[#FFEDE0] dark:bg-[#472B1C]",
    badgeText: "text-[#C2410C] dark:text-[#FDBA74]",
    ringColor: "ring-[#F97316]/25",
    glowShadow: "shadow-[0_12px_24px_-10px_rgba(249,115,22,0.3)]",
  },
  {
    id: "date-time",
    slug: "date-time",
    name: "Time & Dates",
    shortName: "Time & Dates",
    description:
      "Age calculators, date differences, countdown timers, stopwatches, Pomodoro timers, and world clocks.",
    emoji: "⏱️",
    theme: "yellow",
    tileGradient:
      "from-[#FFF8DF] via-[#FFF1C4] to-[#FFE7A3] dark:from-[#41351B] dark:via-[#382D16] dark:to-[#2F2512]",
    badgeBg: "bg-[#FFF5D6] dark:bg-[#45381B]",
    badgeText: "text-[#B45309] dark:text-[#FDE047]",
    ringColor: "ring-[#F59E0B]/25",
    glowShadow: "shadow-[0_12px_24px_-10px_rgba(245,158,11,0.3)]",
  },
  {
    id: "text-tools",
    slug: "text-tools",
    name: "Text Tools",
    shortName: "Text Tools",
    description:
      "Word and character counters, case converters, slug generators, duplicate removers, and Lorem Ipsum.",
    emoji: "✍️",
    theme: "blue",
    tileGradient:
      "from-[#E8F4FF] via-[#DAEDFF] to-[#C5E3FF] dark:from-[#1C334B] dark:via-[#172B40] dark:to-[#132436]",
    badgeBg: "bg-[#E6F2FF] dark:bg-[#1E3752]",
    badgeText: "text-[#0369A1] dark:text-[#7DD3FC]",
    ringColor: "ring-[#0EA5E9]/25",
    glowShadow: "shadow-[0_12px_24px_-10px_rgba(14,165,233,0.3)]",
  },
  {
    id: "generators",
    slug: "generators",
    name: "Generators",
    shortName: "Generators",
    description:
      "Crypto-secure passwords, QR codes, UUIDs, color pickers, random numbers, name pickers, dice, and coin flips.",
    emoji: "✨",
    theme: "lilac",
    tileGradient:
      "from-[#F6EAFF] via-[#EEDBFF] to-[#E3C7FF] dark:from-[#37204D] dark:via-[#2E1B41] dark:to-[#261636]",
    badgeBg: "bg-[#F4E8FF] dark:bg-[#3A2252]",
    badgeText: "text-[#7E22CE] dark:text-[#D8B4FE]",
    ringColor: "ring-[#A855F7]/25",
    glowShadow: "shadow-[0_12px_24px_-10px_rgba(168,85,247,0.3)]",
  },
  {
    id: "health",
    slug: "health",
    name: "Health",
    shortName: "Health",
    description:
      "Body Mass Index (BMI), daily calorie & TDEE calculators, and non-diagnostic Vision & Eye awareness tests.",
    emoji: "💗",
    theme: "pink",
    tileGradient:
      "from-[#FFEBF2] via-[#FFE0EC] to-[#FFCEE0] dark:from-[#432234] dark:via-[#3B1D2D] dark:to-[#321826]",
    badgeBg: "bg-[#FFE8F0] dark:bg-[#472437]",
    badgeText: "text-[#DB2777] dark:text-[#F9A8D4]",
    ringColor: "ring-[#EC4899]/25",
    glowShadow: "shadow-[0_12px_24px_-10px_rgba(236,72,153,0.3)]",
  },
  {
    id: "helpers",
    slug: "helpers",
    name: "Everyday Helpers",
    shortName: "Helpers",
    description:
      "Practical everyday calculators for tips, discounts, road-trip fuel costs, and unit price comparisons.",
    emoji: "🧩",
    theme: "teal",
    tileGradient:
      "from-[#E3FAF6] via-[#D2F5EE] to-[#BBECE2] dark:from-[#163834] dark:via-[#122F2B] dark:to-[#0F2623]",
    badgeBg: "bg-[#E0F8F3] dark:bg-[#193D38]",
    badgeText: "text-[#0F766E] dark:text-[#5EEAD4]",
    ringColor: "ring-[#14B8A6]/25",
    glowShadow: "shadow-[0_12px_24px_-10px_rgba(20,184,166,0.3)]",
  },
  {
    id: "games",
    slug: "games",
    name: "Quick Games",
    shortName: "Games",
    description:
      "Fast animated browser games including Snake, 2048, Memory Match, Tic Tac Toe, Hangman, Simon Says, and reaction challenges.",
    emoji: "🎮",
    theme: "lavender",
    tileGradient:
      "from-[#EFEAFF] via-[#E1D8FF] to-[#CEBFFF] dark:from-[#30245E] dark:via-[#281E50] dark:to-[#211742]",
    badgeBg: "bg-[#ECE8FF] dark:bg-[#2F2859]",
    badgeText: "text-[#5537DF] dark:text-[#C4B5FD]",
    ringColor: "ring-[#7C5CFC]/25",
    glowShadow: "shadow-[0_12px_24px_-10px_rgba(124,92,252,0.35)]",
  },
  {
    id: "personality",
    slug: "personality",
    name: "Personality & Fun",
    shortName: "Predictions",
    description:
      "Magic 8 Ball, Fortune Cookie, Daily Horoscope, Name Meaning Finder, Spirit Animal quiz, and compatibility checkers.",
    emoji: "🔮",
    theme: "lilac",
    tileGradient:
      "from-[#F7E8FF] via-[#EED6FF] to-[#E0BCFF] dark:from-[#3A204E] dark:via-[#301A42] dark:to-[#271436]",
    badgeBg: "bg-[#F4E8FF] dark:bg-[#3A2252]",
    badgeText: "text-[#6D28D9] dark:text-[#D8B4FE]",
    ringColor: "ring-[#A855F7]/25",
    glowShadow: "shadow-[0_12px_24px_-10px_rgba(168,85,247,0.32)]",
  },
  {
    id: "pickers",
    slug: "pickers",
    name: "Pickers & Spin",
    shortName: "Decision",
    description:
      "Spin the Wheel, Truth or Dare, Would You Rather, Dinner Picker, Team Splitter, Secret Santa, and Movie Picker.",
    emoji: "🎡",
    theme: "orange",
    tileGradient:
      "from-[#FFF0E0] via-[#FFE2C6] to-[#FFCE9E] dark:from-[#472A18] dark:via-[#3D2314] dark:to-[#331C10]",
    badgeBg: "bg-[#FFEDE0] dark:bg-[#472B1C]",
    badgeText: "text-[#C2410C] dark:text-[#FDBA74]",
    ringColor: "ring-[#F97316]/25",
    glowShadow: "shadow-[0_12px_24px_-10px_rgba(249,115,22,0.3)]",
  },
  {
    id: "trackers",
    slug: "trackers",
    name: "Trackers & Habits",
    shortName: "Trackers",
    description:
      "Private local trackers for daily water intake, habit streaks, moods, daily challenges, bucket lists, and gratitude journaling.",
    emoji: "✅",
    theme: "green",
    tileGradient:
      "from-[#E6FAEE] via-[#D4F5E2] to-[#BCECD0] dark:from-[#1A3B2B] dark:via-[#163225] dark:to-[#12291E]",
    badgeBg: "bg-[#E4F8EC] dark:bg-[#1D3E2E]",
    badgeText: "text-[#15803D] dark:text-[#86EFAC]",
    ringColor: "ring-[#22C55E]/25",
    glowShadow: "shadow-[0_12px_24px_-10px_rgba(34,197,94,0.3)]",
  },
];

export const CATEGORY_MAP: Record<CategoryId, CategoryDefinition> =
  CATEGORIES.reduce(
    (acc, category) => {
      acc[category.id] = category;
      return acc;
    },
    {} as Record<CategoryId, CategoryDefinition>
  );

export function getCategoryBySlug(slug: string): CategoryDefinition | undefined {
  return CATEGORIES.find((category) => category.slug === slug);
}
