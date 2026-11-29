"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CATEGORIES, CategoryId } from "@/config/categories.config";
import { TOOLS_REGISTRY } from "@/config/tools.config";
import { searchTools } from "@/lib/search";
import { SearchBar } from "@/components/ui/SearchBar";
import { ToolCard } from "@/components/ui/ToolCard";

function SearchCatalogContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | "all">(
    "all"
  );

  const filteredTools = useMemo(() => {
    const pool =
      selectedCategory === "all"
        ? TOOLS_REGISTRY
        : TOOLS_REGISTRY.filter((t) => t.category === selectedCategory);
    return searchTools(query, pool).map((m) => m.tool);
  }, [query, selectedCategory]);

  return (
    <div className="mx-auto max-w-6xl px-4 pt-6 pb-12 sm:px-6 sm:pt-8">
      <h1 className="text-2xl font-black tracking-tight text-[#1E1B3A] sm:text-3xl dark:text-white">
        Explore All ClayTools
      </h1>
      <p className="mt-1 text-sm font-semibold text-[#5E597B] dark:text-[#B4AED6]">
        Type a tool name, unit, or keyword — matches update instantly in your
        browser.
      </p>

      <div className="mt-5">
        <SearchBar
          initialQuery={query}
          onQueryChange={setQuery}
          showDropdown={false}
          autoFocus
        />
      </div>

      {/* Category Filter Pills */}
      <div
        role="group"
        aria-label="Filter by category"
        className="mt-5 flex flex-wrap gap-2"
      >
        <button
          type="button"
          onClick={() => setSelectedCategory("all")}
          className={`cursor-pointer rounded-full px-4 py-2 text-xs font-extrabold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C5CFC] ${
            selectedCategory === "all"
              ? "bg-[#6D4AF6] text-white shadow-[0_8px_16px_-6px_rgba(124,92,252,0.55)]"
              : "bg-white/95 text-[#4F4A6D] ring-1 ring-[#7C5CFC]/14 hover:bg-white dark:bg-[#242044] dark:text-[#C5BFE3]"
          }`}
        >
          All ({TOOLS_REGISTRY.length})
        </button>
        {CATEGORIES.map((category) => {
          const count = TOOLS_REGISTRY.filter(
            (t) => t.category === category.id
          ).length;
          const active = selectedCategory === category.id;
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => setSelectedCategory(category.id)}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C5CFC] ${
                active
                  ? "bg-[#6D4AF6] text-white shadow-[0_8px_16px_-6px_rgba(124,92,252,0.55)]"
                  : "bg-white/95 text-[#4F4A6D] ring-1 ring-[#7C5CFC]/14 hover:bg-white dark:bg-[#242044] dark:text-[#C5BFE3]"
              }`}
            >
              <span aria-hidden="true">{category.emoji}</span>
              <span>
                {category.shortName} ({count})
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-7">
        {filteredTools.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        ) : (
          <div className="clay-card p-8 text-center">
            <p className="text-lg font-black text-[#1E1B3A] dark:text-white">
              No matching tools found
            </p>
            <p className="mt-1.5 text-sm font-semibold text-[#5E597B] dark:text-[#B4AED6]">
              Try clearing your filter or searching for &ldquo;age&rdquo;,
              &ldquo;length&rdquo;, or &ldquo;bmi&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setSelectedCategory("all");
              }}
              className="clay-cta mt-4 inline-flex h-10 cursor-pointer items-center px-5 text-xs font-extrabold"
            >
              Reset Search &amp; Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function SearchClient() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 pt-8 pb-12 sm:px-6">
          <div className="clay-card h-16 animate-pulse" />
        </div>
      }
    >
      <SearchCatalogContent />
    </Suspense>
  );
}
