"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import {
  ThemeMode,
  UnitSystemPreference,
  clearFavorites,
  clearRecentTools,
  getStoredFavorites,
  getStoredRecentTools,
  getStoredTheme,
  getStoredUnitSystem,
  pushRecentTool,
  setStoredFavorites,
  setStoredTheme,
  setStoredUnitSystem,
} from "@/lib/storage";

interface ClayContextValue {
  hydrated: boolean;
  theme: ThemeMode;
  toggleTheme: () => void;
  setTheme: (theme: ThemeMode) => void;
  unitSystem: UnitSystemPreference;
  setUnitSystem: (system: UnitSystemPreference) => void;
  favorites: string[];
  isFavorite: (slug: string) => boolean;
  toggleFavorite: (slug: string) => void;
  clearAllFavorites: () => void;
  recentTools: string[];
  recordRecentTool: (slug: string) => void;
  clearAllRecentTools: () => void;
}

const ClayContext = createContext<ClayContextValue | null>(null);

const emptySubscribe = () => () => {};

export function ClayProvider({ children }: { children: React.ReactNode }) {
  const hydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  // Lazy client state overrides; falls back to localStorage once hydrated
  const [themeOverride, setThemeOverride] = useState<ThemeMode | null>(null);
  const [unitSystemOverride, setUnitSystemOverride] =
    useState<UnitSystemPreference | null>(null);
  const [favoritesOverride, setFavoritesOverride] = useState<string[] | null>(
    null
  );
  const [recentOverride, setRecentOverride] = useState<string[] | null>(null);

  const theme: ThemeMode = hydrated
    ? (themeOverride ?? getStoredTheme())
    : "light";
  const unitSystem: UnitSystemPreference = hydrated
    ? (unitSystemOverride ?? getStoredUnitSystem())
    : "metric";
  const favorites: string[] = useMemo(
    () => (hydrated ? (favoritesOverride ?? getStoredFavorites()) : []),
    [hydrated, favoritesOverride]
  );
  const recentTools: string[] = useMemo(
    () => (hydrated ? (recentOverride ?? getStoredRecentTools()) : []),
    [hydrated, recentOverride]
  );

  // Synchronize external DOM root class whenever theme changes
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  const setTheme = useCallback((nextTheme: ThemeMode) => {
    setThemeOverride(nextTheme);
    setStoredTheme(nextTheme);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === "light" ? "dark" : "light");
  }, [theme, setTheme]);

  const setUnitSystem = useCallback((system: UnitSystemPreference) => {
    setUnitSystemOverride(system);
    setStoredUnitSystem(system);
  }, []);

  const isFavorite = useCallback(
    (slug: string) => favorites.includes(slug),
    [favorites]
  );

  const toggleFavorite = useCallback(
    (slug: string) => {
      const base = favoritesOverride ?? getStoredFavorites();
      const next = base.includes(slug)
        ? base.filter((item) => item !== slug)
        : [slug, ...base];
      setFavoritesOverride(next);
      setStoredFavorites(next);
    },
    [favoritesOverride]
  );

  const clearAllFavorites = useCallback(() => {
    setFavoritesOverride([]);
    clearFavorites();
  }, []);

  const recordRecentTool = useCallback((slug: string) => {
    const next = pushRecentTool(slug);
    setRecentOverride(next);
  }, []);

  const clearAllRecentTools = useCallback(() => {
    setRecentOverride([]);
    clearRecentTools();
  }, []);

  return (
    <ClayContext.Provider
      value={{
        hydrated,
        theme,
        toggleTheme,
        setTheme,
        unitSystem,
        setUnitSystem,
        favorites,
        isFavorite,
        toggleFavorite,
        clearAllFavorites,
        recentTools,
        recordRecentTool,
        clearAllRecentTools,
      }}
    >
      {children}
    </ClayContext.Provider>
  );
}

export function useClay() {
  const ctx = useContext(ClayContext);
  if (!ctx) {
    throw new Error("useClay must be used inside a ClayProvider");
  }
  return ctx;
}
