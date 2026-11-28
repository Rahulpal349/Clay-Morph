"use client";

import Link from "next/link";
import {
  ArrowRight,
  Heart,
  History,
  Info,
  Mail,
  Moon,
  Ruler,
  Shield,
  Sun,
  Trash2,
} from "lucide-react";
import { clearAllToolPreferences } from "@/lib/storage";
import { useClay } from "@/components/providers/ClayProvider";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";

export default function SettingsPage() {
  const {
    theme,
    setTheme,
    unitSystem,
    setUnitSystem,
    favorites,
    recentTools,
    clearAllFavorites,
    clearAllRecentTools,
  } = useClay();

  return (
    <div className="mx-auto max-w-4xl px-4 pt-6 pb-12 sm:px-6 sm:pt-8">
      <h1 className="text-2xl font-black tracking-tight text-[#1E1B3A] sm:text-3xl dark:text-white">
        Profile &amp; Preferences
      </h1>
      <p className="mt-1 text-sm font-semibold text-[#6F6B8A] dark:text-[#A9A2CC]">
        Customize your theme, default unit system, and locally stored tool data.
      </p>

      <div className="mt-6 grid gap-6">
        {/* Theme Selector */}
        <ClayCard>
          <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
            Appearance
          </h2>
          <p className="mt-1 text-sm font-semibold text-[#6F6B8A] dark:text-[#A9A2CC]">
            ClayTools starts in soft lavender light mode and remembers your
            preference across visits.
          </p>

          <div className="mt-4 grid grid-cols-2 gap-3 sm:max-w-md">
            <button
              type="button"
              onClick={() => setTheme("light")}
              className={`flex cursor-pointer items-center gap-3 rounded-2xl p-4 text-left transition-all ${
                theme === "light"
                  ? "bg-[#ECE8FF] ring-2 ring-[#7C5CFC] dark:bg-[#2E2759]"
                  : "bg-[#F8F6FF] hover:bg-[#F1ECFF] dark:bg-[#1B1735]"
              }`}
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#F59E0B] shadow-sm">
                <Sun className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-extrabold text-[#1E1B3A] dark:text-white">
                  Light Mode
                </p>
                <p className="text-xs font-semibold text-[#746E94] dark:text-[#A9A2CC]">
                  Soft lavender
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setTheme("dark")}
              className={`flex cursor-pointer items-center gap-3 rounded-2xl p-4 text-left transition-all ${
                theme === "dark"
                  ? "bg-[#ECE8FF] ring-2 ring-[#7C5CFC] dark:bg-[#2E2759]"
                  : "bg-[#F8F6FF] hover:bg-[#F1ECFF] dark:bg-[#1B1735]"
              }`}
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#211D3E] text-[#FDE047] shadow-sm">
                <Moon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-extrabold text-[#1E1B3A] dark:text-white">
                  Dark Mode
                </p>
                <p className="text-xs font-semibold text-[#746E94] dark:text-[#A9A2CC]">
                  Deep plum
                </p>
              </div>
            </button>
          </div>
        </ClayCard>

        {/* Unit System Preference */}
        <ClayCard>
          <div className="flex items-center gap-2.5">
            <Ruler className="h-5 w-5 text-[#7C5CFC]" aria-hidden="true" />
            <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
              Default Unit System
            </h2>
          </div>
          <p className="mt-1 text-sm font-semibold text-[#6F6B8A] dark:text-[#A9A2CC]">
            Used as the starting preset for health and measurement tools like
            the BMI Calculator.
          </p>

          <div className="mt-4 flex flex-wrap gap-3">
            {(
              [
                { id: "metric", label: "Metric (cm, kg, m)" },
                { id: "imperial", label: "Imperial (ft, in, lbs)" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setUnitSystem(opt.id)}
                className={`cursor-pointer rounded-full px-5 py-2.5 text-sm font-extrabold transition-all ${
                  unitSystem === opt.id
                    ? "bg-[#7C5CFC] text-white shadow-[0_8px_18px_-6px_rgba(124,92,252,0.55)]"
                    : "bg-[#F4F1FF] text-[#5B5579] hover:bg-[#EAE4FF] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </ClayCard>

        {/* Local Data Management */}
        <ClayCard>
          <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
            Local Browser Data
          </h2>
          <p className="mt-1 text-sm font-semibold text-[#6F6B8A] dark:text-[#A9A2CC]">
            Stored exclusively in your device&apos;s localStorage.
          </p>

          <div className="mt-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#F8F6FF] p-4 dark:bg-[#1B1735]">
              <div className="flex items-center gap-3">
                <History className="h-5 w-5 text-[#7C5CFC]" aria-hidden="true" />
                <div>
                  <p className="text-sm font-extrabold text-[#1E1B3A] dark:text-white">
                    Recently Used Tools
                  </p>
                  <p className="text-xs font-semibold text-[#746E94] dark:text-[#A9A2CC]">
                    {recentTools.length} saved in history
                  </p>
                </div>
              </div>
              <ClayButton
                variant="soft"
                size="sm"
                onClick={clearAllRecentTools}
                disabled={recentTools.length === 0}
              >
                Clear History
              </ClayButton>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#F8F6FF] p-4 dark:bg-[#1B1735]">
              <div className="flex items-center gap-3">
                <Heart className="h-5 w-5 text-[#EC4899]" aria-hidden="true" />
                <div>
                  <p className="text-sm font-extrabold text-[#1E1B3A] dark:text-white">
                    Favorite Tools
                  </p>
                  <p className="text-xs font-semibold text-[#746E94] dark:text-[#A9A2CC]">
                    {favorites.length} pinned favorites
                  </p>
                </div>
              </div>
              <ClayButton
                variant="danger"
                size="sm"
                onClick={clearAllFavorites}
                disabled={favorites.length === 0}
              >
                Clear Favorites
              </ClayButton>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#F8F6FF] p-4 dark:bg-[#1B1735]">
              <div className="flex items-center gap-3">
                <Trash2 className="h-5 w-5 text-[#F97316]" aria-hidden="true" />
                <div>
                  <p className="text-sm font-extrabold text-[#1E1B3A] dark:text-white">
                    Saved Tool Unit Presets
                  </p>
                  <p className="text-xs font-semibold text-[#746E94] dark:text-[#A9A2CC]">
                    Resets remembered converter unit pairs
                  </p>
                </div>
              </div>
              <ClayButton
                variant="soft"
                size="sm"
                onClick={() => clearAllToolPreferences()}
              >
                Reset Unit Memory
              </ClayButton>
            </div>
          </div>
        </ClayCard>

        {/* Info Links */}
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            { href: "/about", title: "About ClayTools", icon: Info },
            { href: "/privacy", title: "Privacy Policy", icon: Shield },
            { href: "/contact", title: "Contact Us", icon: Mail },
          ].map((link) => {
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                className="clay-card clay-card-interactive flex items-center justify-between p-4"
              >
                <span className="flex items-center gap-2.5 text-sm font-extrabold text-[#1E1B3A] dark:text-white">
                  <Icon className="h-4 w-4 text-[#7C5CFC]" aria-hidden="true" />
                  <span>{link.title}</span>
                </span>
                <ArrowRight className="h-4 w-4 text-[#7C5CFC]" aria-hidden="true" />
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
