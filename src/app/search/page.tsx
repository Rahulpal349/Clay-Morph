"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Compass } from "lucide-react";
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
      <div className="inline-flex items-center gap-1.5 rounded-full bg-[#ECE8FF] px-3 py-1 text-xs font-extrabold text-[#6246EA] dark:bg-[#2E2759] dark:text-[#C4B5FD]">
        <Compass className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Instant Fuzzy Search</span>
      </div>

      <h1 className="mt-2 text-2xl font-black tracking-tight text-[#1E1B3A] sm:text-3xl dark:text-white">
        Explore All ClayTools
      </h1>
      <p className="mt-1 text-sm font-semibold text-[#6F6B8A] dark:text-[#A9A2CC]">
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
          className={`cursor-pointer rounded-full px-4 py-2 text-xs font-extrabold transition-all ${
            selectedCategory === "all"
              ? "bg-[#7C5CFC] text-white shadow-[0_8px_16px_-6px_rgba(124,92,252,0.55)]"
              : "bg-white/90 text-[#5B5579] ring-1 ring-[#7C5CFC]/12 hover:bg-white dark:bg-[#242044] dark:text-[#C5BFE3]"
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
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold transition-all ${
                active
                  ? "bg-[#7C5CFC] text-white shadow-[0_8px_16px_-6px_rgba(124,92,252,0.55)]"
                  : "bg-white/90 text-[#5B5579] ring-1 ring-[#7C5CFC]/12 hover:bg-white dark:bg-[#242044] dark:text-[#C5BFE3]"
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
            <p className="mt-1.5 text-sm font-semibold text-[#6F6B8A] dark:text-[#A9A2CC]">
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

export default function SearchPage() {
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
