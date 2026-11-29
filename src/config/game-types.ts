/**
 * Shared TypeScript types for central declarative game configs and SurpriseEngine.
 */

export type GameId =
  | "reaction-time-test"
  | "color-blind-test"
  | "spin-the-wheel"
  | "eye-sharpness-test"
  | "astigmatism-test"
  | "blind-spot-test"
  | "sequence-memory-test"
  | "number-memory-test"
  | "chimp-test"
  | "stroop-test"
  | "mental-math-test"
  | "time-perception-test"
  | "optical-illusion-test";

export type CelebrationStyle = "confetti" | "fireworks" | "stars" | "sparkle-wave";

export interface ScoreTierConfig {
  id: string;
  label: string;
  minScore: number;
  maxScore: number;
  companionEmoji: string;
  companionName: string;
  funFact: string;
  /** Minimum 15 distinct non-repeating messages per tier */
  messages: string[];
}

export interface SurpriseEventConfig {
  id: string;
  title: string;
  notice: string;
  emoji: string;
  rarity: "common" | "uncommon" | "rare";
  chancePercent: number;
}

export interface BadgeConfig {
  id: string;
  title: string;
  description: string;
  emoji: string;
  secret?: boolean;
}

export interface GameConfig {
  id: GameId;
  name: string;
  isHealthRelated: boolean;
  isFunPrediction?: boolean;
  disclaimer: string;
  privacyNote: string;
  rules: string[];
  practiceDescription: string;
  howWeCalculateScore: {
    formula: string;
    details: string[];
  };
  scoreUnit: string;
  higherIsBetter: boolean;
  dailyChallenges: string[];
  surpriseEvents: SurpriseEventConfig[];
  scoreTiers: ScoreTierConfig[];
  badges: BadgeConfig[];
}
