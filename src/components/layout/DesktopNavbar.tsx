"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Moon, Settings, Sparkles, Sun } from "lucide-react";
import { useClay } from "@/components/providers/ClayProvider";
import { SITE_CONFIG } from "@/config/site.config";

export function DesktopNavbar() {
  const pathname = usePathname();
  const { theme, toggleTheme, favorites, hydrated } = useClay();

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/search", label: "Explore" },
    { href: "/favorites", label: "Favorites", count: hydrated ? favorites.length : 0 },
    { href: "/about", label: "About" },
  ];

  return (
    <header className="sticky top-0 z-40 hidden border-b border-[#7C5CFC]/10 bg-white/80 backdrop-blur-xl md:block dark:border-[#A78BFA]/12 dark:bg-[#17142C]/85">
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-4 px-6">
        <Link
          href="/"
          className="group flex items-center gap-3 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7C5CFC]"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[#8C6EFF] to-[#6341EC] text-white shadow-[0_8px_18px_-6px_rgba(124,92,252,0.6),inset_0_2px_4px_rgba(255,255,255,0.35)] transition-transform duration-200 group-hover:scale-105">
            <Sparkles className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="text-lg font-extrabold tracking-tight text-[#1E1B3A] dark:text-white">
            {SITE_CONFIG.name}
          </span>
        </Link>

        <nav aria-label="Main navigation" className="flex items-center gap-1.5">
          {navItems.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C5CFC] ${active
                  ? "bg-[#ECE8FF] text-[#593CE0] shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] dark:bg-[#2C2654] dark:text-[#C4B5FD]"
                  : "text-[#4F4A6D] hover:bg-[#F3F0FF] hover:text-[#1E1B3A] dark:text-[#B9B3DA] dark:hover:bg-[#252046] dark:hover:text-white"
                  }`}
              >
                {item.href === "/favorites" && (
                  <Heart
                    className={`h-4 w-4 ${active ? "fill-current" : ""}`}
                    aria-hidden="true"
                  />
                )}
                <span>{item.label}</span>
                {item.count !== undefined && item.count > 0 && (
                  <span className="rounded-full bg-[#7C5CFC] px-1.5 py-0.5 text-[11px] leading-none font-extrabold text-white">
                    {item.count}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            title={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            className="clay-circle-btn flex h-10 w-10 cursor-pointer items-center justify-center text-[#5D5878] hover:text-[#7C5CFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C5CFC] dark:text-[#FDE047]"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <Link
            href="/settings"
            aria-label="Settings and preferences"
            title="Settings and preferences"
            className={`clay-circle-btn flex h-10 w-10 items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C5CFC] ${pathname === "/settings"
              ? "text-[#7C5CFC] ring-2 ring-[#7C5CFC]/30"
              : "text-[#5D5878] hover:text-[#1E1B3A] dark:text-[#CFC9EE]"
              }`}
          >
            <Settings className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </header>
  );
}
