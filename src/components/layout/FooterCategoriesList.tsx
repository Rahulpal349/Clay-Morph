"use client";

import { useState } from "react";
import Link from "next/link";
import { CATEGORIES } from "@/config/categories.config";

export function FooterCategoriesList() {
  const [expanded, setExpanded] = useState(false);

  const visibleLimit = 3;
  const hasMore = CATEGORIES.length > visibleLimit;

  return (
    <ul className="mt-3 space-y-2 text-xs font-semibold sm:text-sm">
      {CATEGORIES.map((category, index) => (
        <li
          key={category.id}
          className={!expanded && index >= visibleLimit ? "hidden" : undefined}
        >
          <Link
            href={`/category/${category.slug}`}
            className="inline-block py-0.5 text-[#4F4A6D] transition-colors hover:text-[#593CE0] dark:text-[#C5BFE3] dark:hover:text-[#C4B5FD]"
          >
            {category.emoji} {category.name}
          </Link>
        </li>
      ))}

      {hasMore && (
        <li>
          <button
            type="button"
            aria-expanded={expanded}
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-block cursor-pointer py-0.5 font-extrabold text-[#593CE0] transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C5CFC] dark:text-[#C4B5FD]"
          >
            {expanded ? "Show less" : "more..."}
          </button>
        </li>
      )}
    </ul>
  );
}
