"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CATEGORY_MAP } from "@/config/categories.config";
import type { ToolMetadata } from "@/config/tools.config";
import { FavoriteButton } from "@/components/ui/FavoriteButton";

interface ToolCardProps {
  tool: ToolMetadata;
  showFavoriteButton?: boolean;
  compact?: boolean;
}

export function ToolCard({
  tool,
  showFavoriteButton = true,
  compact = false,
}: ToolCardProps) {
  const category = CATEGORY_MAP[tool.category];

  return (
    <div className="clay-card clay-card-interactive group relative flex items-center gap-3.5 p-4 sm:gap-4 sm:p-5">
      <Link
        href={`/tools/${tool.slug}`}
        className="flex min-w-0 flex-1 items-center gap-3.5 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7C5CFC] sm:gap-4"
      >
        {/* Squircle clay icon tile */}
        <span
          aria-hidden="true"
          className={`flex shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br shadow-[0_8px_16px_-6px_rgba(68,55,135,0.18),inset_0_2px_4px_rgba(255,255,255,0.85)] transition-transform duration-200 group-hover:scale-105 ${
            compact ? "h-12 w-12 text-2xl" : "h-14 w-14 text-3xl"
          } ${category.tileGradient}`}
        >
          {tool.icon}
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="truncate text-base font-extrabold text-[#1E1B3A] sm:text-[17px] dark:text-white">
              {tool.name}
            </h3>
            <span
              className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${category.badgeBg} ${category.badgeText}`}
            >
              {category.name}
            </span>
          </div>

          <p className="mt-1 line-clamp-2 text-xs leading-relaxed font-semibold text-[#6F6B8A] sm:text-sm dark:text-[#A9A2CC]">
            {tool.shortDescription}
          </p>
        </div>

        <span
          aria-hidden="true"
          className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F2EEFF] text-[#6B48F5] transition-all group-hover:bg-[#7C5CFC] group-hover:text-white sm:flex dark:bg-[#2E2759] dark:text-[#C4B5FD] dark:group-hover:bg-[#7C5CFC] dark:group-hover:text-white"
        >
          <ArrowRight className="h-4 w-4" />
        </span>
      </Link>

      {showFavoriteButton && (
        <div className="relative z-10 shrink-0">
          <FavoriteButton slug={tool.slug} toolName={tool.name} size="sm" />
        </div>
      )}
    </div>
  );
}
