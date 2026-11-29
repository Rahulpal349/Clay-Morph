"use client";

import Link from "next/link";
import { Heart, Sparkles } from "lucide-react";
import { getToolBySlug, getPopularTools } from "@/config/tools.config";
import { useClay } from "@/components/providers/ClayProvider";
import { ClayButton } from "@/components/ui/ClayButton";
import { ToolCard } from "@/components/ui/ToolCard";

export function FavoritesClient() {
  const { favorites, hydrated, clearAllFavorites } = useClay();

  const favoriteTools = favorites
    .map((slug) => getToolBySlug(slug))
    .filter((tool): tool is NonNullable<typeof tool> => Boolean(tool));

  const suggestedTools = getPopularTools();

  return (
    <div className="mx-auto max-w-6xl px-4 pt-6 pb-12 sm:px-6 sm:pt-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FFE8F0] px-3 py-1 text-xs font-extrabold text-[#BE185D] dark:bg-[#462134] dark:text-[#F9A8D4]">
            <Heart className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            <span>Saved locally in your browser</span>
          </div>
          <h1 className="mt-2 text-2xl font-black tracking-tight text-[#1E1B3A] sm:text-3xl dark:text-white">
            Your Favorite Tools
          </h1>
          <p className="mt-1 text-sm font-semibold text-[#5E597B] dark:text-[#B4AED6]">
            Tap the heart icon on any tool to pin it here for one-tap access.
          </p>
        </div>

        {hydrated && favoriteTools.length > 0 && (
          <ClayButton variant="soft" size="sm" onClick={clearAllFavorites}>
            Clear Favorites
          </ClayButton>
        )}
      </div>

      {!hydrated ? (
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="clay-card h-24 animate-pulse p-5" />
          ))}
        </div>
      ) : favoriteTools.length > 0 ? (
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {favoriteTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      ) : (
        <div className="clay-card mt-8 p-6 text-center sm:p-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-[#FFE8F0] text-[#DB2777] shadow-[inset_0_2px_6px_rgba(255,255,255,0.85)] dark:bg-[#462134] dark:text-[#F9A8D4]">
            <Heart className="h-8 w-8" aria-hidden="true" />
          </div>
          <h2 className="mt-4 text-xl font-black text-[#1E1B3A] dark:text-white">
            No favorites saved yet
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm font-semibold text-[#5E597B] dark:text-[#B4AED6]">
            Heart any calculator or converter while using it and it will stay
            pinned here automatically.
          </p>
          <div className="mt-5 flex justify-center">
            <Link href="/search">
              <ClayButton withArrow>Explore Tools</ClayButton>
            </Link>
          </div>

          <div className="mt-10 text-left">
            <div className="mb-3 flex items-center gap-2 text-xs font-extrabold tracking-wider text-[#615B80] uppercase dark:text-[#B4AED6]">
              <Sparkles className="h-3.5 w-3.5 text-[#7C5CFC]" aria-hidden="true" />
              <span>Popular tools to get started</span>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {suggestedTools.map((tool) => (
                <ToolCard key={tool.slug} tool={tool} compact />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
