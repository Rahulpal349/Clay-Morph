"use client";

import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Download,
  Heart,
  History,
  Info,
  Mail,
  Moon,
  Ruler,
  Shield,
  Smartphone,
  Sun,
  Trash2,
} from "lucide-react";
import { clearAllToolPreferences } from "@/lib/storage";
import { useClay } from "@/components/providers/ClayProvider";
import { usePwa } from "@/components/pwa/PwaProvider";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";

export function SettingsClient() {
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
  const { canInstall, isInstalled, isIos, swReady, isOnline, promptInstall } =
    usePwa();

  return (
    <div className="mx-auto max-w-4xl px-4 pt-6 pb-12 sm:px-6 sm:pt-8">
      <h1 className="text-2xl font-black tracking-tight text-[#1E1B3A] sm:text-3xl dark:text-white">
        Profile &amp; Preferences
      </h1>
      <p className="mt-1 text-sm font-semibold text-[#5E597B] dark:text-[#B4AED6]">
        Customize your theme, default unit system, and locally stored tool data.
      </p>

      <div className="mt-6 grid gap-6">
        {/* Installable Web App (PWA) Card */}
        <ClayCard>
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#ECE8FF] text-[#5537DF] dark:bg-[#2E2759] dark:text-[#C4B5FD]">
                <Smartphone className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
                    ClayTools Web App (PWA)
                  </h2>
                  <span className="rounded-full bg-[#E4F8EC] px-2.5 py-0.5 text-[11px] font-extrabold text-[#15803D] dark:bg-[#1D3E2E] dark:text-[#86EFAC]">
                    {swReady ? "Offline Ready" : isOnline ? "Online" : "Offline"}
                  </span>
                </div>
                <p className="mt-1 text-sm font-semibold text-[#5E597B] dark:text-[#B4AED6]">
                  {isInstalled
                    ? "ClayTools is running in standalone app mode on your device."
                    : canInstall
                      ? "Install ClayTools onto your home screen or desktop for fast offline access."
                      : isIos
                        ? "In Safari on iPhone or iPad, tap the Share button and choose Add to Home Screen."
                        : "Use your browser menu (Install ClayTools / Add to Home screen) to launch ClayTools like a native app."}
                </p>
              </div>
            </div>

            {isInstalled ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E4F8EC] px-4 py-2 text-xs font-extrabold text-[#15803D] dark:bg-[#1D3E2E] dark:text-[#86EFAC]">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>Installed</span>
              </span>
            ) : canInstall ? (
              <ClayButton size="sm" onClick={() => void promptInstall()}>
                <span className="inline-flex items-center gap-1.5">
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Install App</span>
                </span>
              </ClayButton>
            ) : null}
          </div>
        </ClayCard>

        {/* Theme Selector */}
        <ClayCard>
          <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
            Appearance
          </h2>
          <p className="mt-1 text-sm font-semibold text-[#5E597B] dark:text-[#B4AED6]">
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
                <p className="text-xs font-semibold text-[#615B80] dark:text-[#B4AED6]">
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
                <p className="text-xs font-semibold text-[#615B80] dark:text-[#B4AED6]">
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
          <p className="mt-1 text-sm font-semibold text-[#5E597B] dark:text-[#B4AED6]">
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
                    ? "bg-[#6D4AF6] text-white shadow-[0_8px_18px_-6px_rgba(124,92,252,0.55)]"
                    : "bg-[#F4F1FF] text-[#4F4A6D] hover:bg-[#EAE4FF] dark:bg-[#2A244D] dark:text-[#C5BFE3]"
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
          <p className="mt-1 text-sm font-semibold text-[#5E597B] dark:text-[#B4AED6]">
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
                  <p className="text-xs font-semibold text-[#615B80] dark:text-[#B4AED6]">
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
                  <p className="text-xs font-semibold text-[#615B80] dark:text-[#B4AED6]">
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
                  <p className="text-xs font-semibold text-[#615B80] dark:text-[#B4AED6]">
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
