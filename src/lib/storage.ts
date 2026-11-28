/**
 * Browser-safe localStorage helpers for favorites, recent tools, theme, and last-used tool preferences.
 * Gracefully degrades during SSR or restricted private browsing modes.
 */

export type ThemeMode = "light" | "dark";
export type UnitSystemPreference = "metric" | "imperial";

const STORAGE_KEYS = {
  favorites: "claytools:favorites",
  recent: "claytools:recent",
  theme: "claytools:theme",
  unitSystem: "claytools:unit-system",
  toolPrefs: "claytools:tool-prefs",
} as const;

const MAX_RECENT_TOOLS = 8;

function isBrowser(): boolean {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function readJson<T>(key: string, fallback: T): T {
  if (!isBrowser()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private mode restrictions
  }
}

export function getStoredFavorites(): string[] {
  const list = readJson<unknown>(STORAGE_KEYS.favorites, []);
  return Array.isArray(list) ? list.filter((x): x is string => typeof x === "string") : [];
}

export function setStoredFavorites(slugs: string[]): void {
  writeJson(STORAGE_KEYS.favorites, Array.from(new Set(slugs)));
}

export function getStoredRecentTools(): string[] {
  const list = readJson<unknown>(STORAGE_KEYS.recent, []);
  return Array.isArray(list) ? list.filter((x): x is string => typeof x === "string") : [];
}

export function pushRecentTool(slug: string): string[] {
  const current = getStoredRecentTools().filter((item) => item !== slug);
  const next = [slug, ...current].slice(0, MAX_RECENT_TOOLS);
  writeJson(STORAGE_KEYS.recent, next);
  return next;
}

export function clearRecentTools(): void {
  writeJson(STORAGE_KEYS.recent, []);
}

export function clearFavorites(): void {
  writeJson(STORAGE_KEYS.favorites, []);
}

export function getStoredTheme(): ThemeMode {
  if (!isBrowser()) return "light";
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.theme);
    return raw === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

export function setStoredTheme(theme: ThemeMode): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(STORAGE_KEYS.theme, theme);
  } catch {
    // Ignore
  }
}

export function getStoredUnitSystem(): UnitSystemPreference {
  if (!isBrowser()) return "metric";
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.unitSystem);
    return raw === "imperial" ? "imperial" : "metric";
  } catch {
    return "metric";
  }
}

export function setStoredUnitSystem(system: UnitSystemPreference): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(STORAGE_KEYS.unitSystem, system);
  } catch {
    // Ignore
  }
}

export function getToolPreference<T>(toolSlug: string, fallback: T): T {
  const allPrefs = readJson<Record<string, unknown>>(STORAGE_KEYS.toolPrefs, {});
  const entry = allPrefs[toolSlug];
  return entry !== undefined ? (entry as T) : fallback;
}

export function setToolPreference<T>(toolSlug: string, value: T): void {
  const allPrefs = readJson<Record<string, unknown>>(STORAGE_KEYS.toolPrefs, {});
  allPrefs[toolSlug] = value;
  writeJson(STORAGE_KEYS.toolPrefs, allPrefs);
}

export function clearAllToolPreferences(): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.removeItem(STORAGE_KEYS.toolPrefs);
  } catch {
    // Ignore
  }
}
