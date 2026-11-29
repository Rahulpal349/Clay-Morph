"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Moon, Sun } from "lucide-react";
import { useClay } from "@/components/providers/ClayProvider";
import { FavoriteButton } from "@/components/ui/FavoriteButton";

export function ToolBackButton() {
  const router = useRouter();

  const handleBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push("/");
    }
  };

  return (
    <button
      type="button"
      onClick={handleBack}
      aria-label="Go back"
      className="clay-circle-btn flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center text-[#1E1B3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C5CFC] dark:text-white"
    >
      <ArrowLeft className="h-5 w-5" aria-hidden="true" />
    </button>
  );
}

export function ToolRightActions({
  slug,
  toolName,
}: {
  slug: string;
  toolName: string;
}) {
  const { recordRecentTool, theme, toggleTheme } = useClay();

  useEffect(() => {
    recordRecentTool(slug);
  }, [slug, recordRecentTool]);

  return (
    <div className="flex shrink-0 items-center gap-2">
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={
          theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
        }
        className="clay-circle-btn flex h-11 w-11 cursor-pointer items-center justify-center text-[#5D5878] md:hidden dark:text-[#FDE047]"
      >
        {theme === "dark" ? (
          <Sun className="h-5 w-5" aria-hidden="true" />
        ) : (
          <Moon className="h-5 w-5" aria-hidden="true" />
        )}
      </button>
      <FavoriteButton slug={slug} toolName={toolName} />
    </div>
  );
}
