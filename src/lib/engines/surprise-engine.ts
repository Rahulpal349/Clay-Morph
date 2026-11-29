/**
 * Reusable SurpriseEngine powering surprise events, non-repeating result messages,
 * Easter eggs, unlockable badges, daily challenges, and optional silent-by-default sound cues.
 */

import {
  GAMES_CONFIG,
  SHARED_EASTER_EGG_BADGES,
  type BadgeConfig,
  type CelebrationStyle,
  type GameConfig,
  type ScoreTierConfig,
  type SurpriseEventConfig,
} from "@/config/games.config";
import {
  cryptoRandomInt,
  getLocalDateKey,
  pickSeededItem,
} from "@/lib/engines/random";

const SURPRISE_PREF_KEY = "claytools:surprises_enabled";
const SOUND_PREF_KEY = "claytools:surprise_sound_enabled";
const BADGES_KEY = "claytools:unlocked_badges";
const LAST_MSG_PREFIX = "claytools:last_msg:";
const LAST_CELEB_KEY = "claytools:last_celebration";
const BIRTHDAY_KEY = "claytools:user_birthday";
const STREAK_KEY = "claytools:play_streak_count";

const CELEBRATIONS: CelebrationStyle[] = ["confetti", "fireworks", "stars", "sparkle-wave"];

export function getSurprisesEnabled(): boolean {
  if (typeof window === "undefined") return true;
  try {
    return window.localStorage.getItem(SURPRISE_PREF_KEY) !== "0";
  } catch {
    return true;
  }
}

export function setSurprisesEnabled(enabled: boolean) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(SURPRISE_PREF_KEY, enabled ? "1" : "0");
  } catch {
    // Ignore storage errors
  }
}

/**
 * Sound is strictly OFF by default per fairness & non-annoyance rules.
 */
export function getSoundEnabled(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(SOUND_PREF_KEY) === "1";
  } catch {
    return false;
  }
}

export function setSoundEnabled(enabled: boolean) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(SOUND_PREF_KEY, enabled ? "1" : "0");
  } catch {
    // Ignore storage errors
  }
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Selects a result message from the tier's 15+ pool ensuring zero immediate repeat across rounds.
 */
export function drawNonRepeatingResultMessage(
  gameId: GameConfig["id"],
  tier: ScoreTierConfig
): string {
  const pool = tier.messages;
  if (pool.length === 0) return "";
  if (pool.length === 1) return pool[0];

  const key = `${LAST_MSG_PREFIX}${gameId}:${tier.id}`;
  let prevIdx = -1;
  if (typeof window !== "undefined") {
    try {
      const saved = window.localStorage.getItem(key);
      if (saved !== null) prevIdx = Number(saved);
    } catch {
      // Ignore
    }
  }

  let nextIdx = cryptoRandomInt(0, pool.length - 1);
  if (nextIdx === prevIdx) {
    nextIdx = (nextIdx + 1 + cryptoRandomInt(0, pool.length - 2)) % pool.length;
  }

  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(key, String(nextIdx));
    } catch {
      // Ignore
    }
  }
  return pool[nextIdx];
}

export function pickNextCelebration(): CelebrationStyle {
  if (prefersReducedMotion()) return "sparkle-wave";
  let prev: string | null = null;
  if (typeof window !== "undefined") {
    try {
      prev = window.localStorage.getItem(LAST_CELEB_KEY);
    } catch {
      // Ignore
    }
  }
  const candidates = CELEBRATIONS.filter((c) => c !== prev);
  const picked = candidates[cryptoRandomInt(0, candidates.length - 1)] ?? "confetti";
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(LAST_CELEB_KEY, picked);
    } catch {
      // Ignore
    }
  }
  return picked;
}

/**
 * Rolls random surprise twist / rare event (~1 in 20 rare + configurable mid-play twists).
 * Returns null immediately when user disabled surprises.
 */
export function rollSurpriseEvent(
  gameId: GameConfig["id"],
  surprisesOn = getSurprisesEnabled()
): SurpriseEventConfig | null {
  if (!surprisesOn) return null;
  const events = GAMES_CONFIG[gameId].surpriseEvents;
  if (events.length === 0) return null;

  const roll = cryptoRandomInt(1, 100);
  let cumulative = 0;
  // Prioritize rare events cleanly first (~5% rare chance)
  const ordered = [...events].sort((a, b) => a.chancePercent - b.chancePercent);
  for (const ev of ordered) {
    cumulative += ev.chancePercent;
    if (roll <= cumulative) {
      return ev;
    }
  }
  return null;
}

/**
 * Deterministic daily mini-challenge shared by all users on the same calendar date.
 */
export function getDailyChallenge(gameId: GameConfig["id"], now = new Date()): {
  dateKey: string;
  challenge: string;
} {
  const dateKey = getLocalDateKey(now);
  const list = GAMES_CONFIG[gameId].dailyChallenges;
  return {
    dateKey,
    challenge: pickSeededItem(list, `${gameId}:${dateKey}`),
  };
}

export function getUnlockedBadges(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(BADGES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function unlockBadges(
  gameId: GameConfig["id"],
  badgeIds: string[]
): { allUnlocked: BadgeConfig[]; newlyUnlocked: BadgeConfig[] } {
  const existing = new Set(getUnlockedBadges());
  const catalog = new Map<string, BadgeConfig>();
  SHARED_EASTER_EGG_BADGES.forEach((b) => catalog.set(b.id, b));
  GAMES_CONFIG[gameId].badges.forEach((b) => catalog.set(b.id, b));

  const newlyUnlocked: BadgeConfig[] = [];
  for (const id of badgeIds) {
    if (!existing.has(id) && catalog.has(id)) {
      existing.add(id);
      newlyUnlocked.push(catalog.get(id)!);
    }
  }

  if (typeof window !== "undefined" && newlyUnlocked.length > 0) {
    try {
      window.localStorage.setItem(BADGES_KEY, JSON.stringify(Array.from(existing)));
    } catch {
      // Ignore
    }
  }

  const allUnlocked = Array.from(existing)
    .map((id) => catalog.get(id))
    .filter((b): b is BadgeConfig => Boolean(b));

  return { allUnlocked, newlyUnlocked };
}

/**
 * Checks special seasonal/date & time-of-day Easter eggs:
 * - Night Owl (00:00–04:59)
 * - Diwali / Holi / New Year seasonal dates
 * - User's saved local birthday MM-DD
 */
export function checkContextualEasterEggs(now = new Date()): {
  badgeIds: string[];
  greeting: string | null;
} {
  const badgeIds: string[] = [];
  let greeting: string | null = null;

  const hour = now.getHours();
  if (hour >= 0 && hour < 5) {
    badgeIds.push("night-owl");
    greeting = "🦉 Night Owl mode spotted! Playing after midnight unlocked a hidden badge.";
  }

  const month = now.getMonth() + 1;
  const day = now.getDate();
  const mmdd = `${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

  // New Year & major festive dates (inclusive approximations / calendar anchors)
  const specialDates: Record<string, string> = {
    "01-01": "🎆 Happy New Year! Festive Sparkles unlocked today!",
    "11-01": "🪔 Festive Lights Sparkle Bonus unlocked!",
    "10-20": "🪔 Diwali Joy Sparkle Bonus unlocked!",
    "11-08": "🪔 Diwali Glow Bonus unlocked today!",
    "03-04": "🎨 Happy Holi Celebration Splash unlocked!",
    "03-23": "🎨 Happy Holi Celebration Splash unlocked!",
  };

  if (specialDates[mmdd]) {
    badgeIds.push("festive-sparkle");
    greeting = specialDates[mmdd];
  }

  if (typeof window !== "undefined") {
    try {
      const savedBday = window.localStorage.getItem(BIRTHDAY_KEY);
      if (savedBday && savedBday === mmdd) {
        badgeIds.push("festive-sparkle");
        greeting = "🎂 Happy Birthday! Your birthday sparkle reward is active today!";
      }
    } catch {
      // Ignore
    }
  }

  return { badgeIds, greeting };
}

export function incrementSessionStreak(): number {
  if (typeof window === "undefined") return 1;
  try {
    const cur = Number(window.localStorage.getItem(STREAK_KEY) ?? "0") || 0;
    const next = cur + 1;
    window.localStorage.setItem(STREAK_KEY, String(next));
    return next;
  } catch {
    return 1;
  }
}

/**
 * Gentle synthesized Web Audio chime — executes strictly when sound is explicitly turned ON.
 */
export function playOptionalChime(freq = 660, durationSec = 0.14) {
  if (!getSoundEnabled() || typeof window === "undefined") return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.06, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + durationSec);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + durationSec);
  } catch {
    // Ignore blocked audio contexts
  }
}

