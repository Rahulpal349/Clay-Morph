import Link from "next/link";
import type { CategoryDefinition } from "@/config/categories.config";

interface CategoryTileProps {
  category: CategoryDefinition;
  toolCount: number;
}

export function CategoryTile({ category, toolCount }: CategoryTileProps) {
  return (
    <Link
      href={`/category/${category.slug}`}
      className={`clay-tile group relative flex flex-col items-center justify-center bg-gradient-to-br p-4 text-center focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#7C5CFC] sm:p-5 ${category.tileGradient} ${category.glowShadow}`}
    >
      {/* Tactile glossy clay badge holding the category icon */}
      <span
        aria-hidden="true"
        className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/75 text-3xl shadow-[0_6px_14px_-4px_rgba(45,35,95,0.14),inset_0_2px_4px_rgba(255,255,255,0.95)] transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-3 dark:bg-white/12 dark:shadow-[0_6px_14px_-4px_rgba(0,0,0,0.4),inset_0_1px_2px_rgba(255,255,255,0.18)]"
      >
        {category.emoji}
      </span>

      <span className="mt-3 text-sm font-extrabold tracking-tight text-[#1E1B3A] sm:text-base dark:text-white">
        {category.shortName}
      </span>

      <span className="mt-1 rounded-full bg-white/65 px-2.5 py-0.5 text-[11px] font-bold text-[#5C577A] dark:bg-black/20 dark:text-[#D5D0F0]">
        {toolCount > 0
          ? `${toolCount} ${toolCount === 1 ? "tool" : "tools"}`
          : "Queued next"}
      </span>
    </Link>
  );
}
