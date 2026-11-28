"use client";

import { Moon, Sun } from "lucide-react";
import { useClay } from "@/components/providers/ClayProvider";

export function MobileThemeButton() {
  const { theme, toggleTheme } = useClay();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
      }
      className="clay-circle-btn flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center text-[#5D5878] md:hidden dark:text-[#FDE047]"
    >
      {theme === "dark" ? (
        <Sun className="h-5 w-5" aria-hidden="true" />
      ) : (
        <Moon className="h-5 w-5" aria-hidden="true" />
      )}
    </button>
  );
}
