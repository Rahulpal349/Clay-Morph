"use client";

import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Search, X } from "lucide-react";
import { CATEGORY_MAP } from "@/config/categories.config";
import { searchTools } from "@/lib/search";

interface SearchBarProps {
  initialQuery?: string;
  placeholder?: string;
  onQueryChange?: (q: string) => void;
  showDropdown?: boolean;
  autoFocus?: boolean;
}

export function SearchBar({
  initialQuery = "",
  placeholder = "What do you want to calculate today?",
  onQueryChange,
  showDropdown = true,
  autoFocus = false,
}: SearchBarProps) {
  const router = useRouter();
  const listboxId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [query, setQuery] = useState(initialQuery);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  // Global "/" shortcut focuses the search input when not already typing inside an input/textarea
  useEffect(() => {
    const handleGlobalKey = (e: KeyboardEvent) => {
      if (e.key !== "/" || e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }
      e.preventDefault();
      inputRef.current?.focus();
    };

    window.addEventListener("keydown", handleGlobalKey);
    return () => window.removeEventListener("keydown", handleGlobalKey);
  }, []);

  // Close instant dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const matches = useMemo(() => {
    if (!query.trim()) return [];
    return searchTools(query).slice(0, 6);
  }, [query]);

  const handleChange = (next: string) => {
    setQuery(next);
    setActiveIndex(-1);
    setOpen(Boolean(next.trim()));
    onQueryChange?.(next);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (showDropdown && activeIndex >= 0 && matches[activeIndex]) {
      setOpen(false);
      router.push(`/tools/${matches[activeIndex].tool.slug}`);
      return;
    }
    if (showDropdown && matches.length === 1) {
      setOpen(false);
      router.push(`/tools/${matches[0].tool.slug}`);
      return;
    }
    if (!onQueryChange) {
      setOpen(false);
      router.push(
        query.trim()
          ? `/search?q=${encodeURIComponent(query.trim())}`
          : "/search"
      );
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!showDropdown || !open || matches.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % matches.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev <= 0 ? matches.length - 1 : prev - 1));
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  const dropdownOpen = showDropdown && open && query.trim().length > 0;

  return (
    <div ref={containerRef} className="relative w-full">
      <form onSubmit={handleSubmit} role="search" aria-label="Search tools">
        <div className="clay-card flex items-center gap-2.5 rounded-[22px] p-2 pl-4 focus-within:ring-4 focus-within:ring-[#7C5CFC]/18">
          <Search
            className="h-5 w-5 shrink-0 text-[#7C5CFC]"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="search"
            role={showDropdown ? "combobox" : "searchbox"}
            aria-autocomplete={showDropdown ? "list" : undefined}
            aria-controls={showDropdown ? listboxId : undefined}
            aria-expanded={showDropdown ? dropdownOpen : undefined}
            value={query}
            autoFocus={autoFocus}
            onChange={(e) => handleChange(e.target.value)}
            onFocus={() => {
              if (query.trim()) setOpen(true);
            }}
            onKeyDown={handleKeyDown}
            placeholder={placeholder}
            aria-label={placeholder}
            className="min-w-0 w-full bg-transparent py-2 text-base font-bold text-[#1E1B3A] placeholder:font-semibold placeholder:text-[#6B658B] focus:outline-none dark:text-white dark:placeholder:text-[#9690BC] [&::-webkit-search-cancel-button]:hidden"
          />

          {query && (
            <button
              type="button"
              onClick={() => {
                handleChange("");
                inputRef.current?.focus();
              }}
              aria-label="Clear search"
              className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#6B658B] hover:bg-[#F2EEFF] hover:text-[#1E1B3A] dark:text-[#B4AED6] dark:hover:bg-[#2C2654] dark:hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}

          <button
            type="submit"
            aria-label="Search"
            className="clay-cta flex h-11 shrink-0 cursor-pointer items-center gap-1.5 px-4 text-xs font-extrabold sm:px-5 sm:text-sm"
          >
            <span className="hidden sm:inline">Find Tool</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </form>

      {dropdownOpen && (
        <div
          id={listboxId}
          role="listbox"
          aria-label="Search suggestions"
          className="clay-card animate-clay-reveal absolute right-0 left-0 z-50 mt-2.5 overflow-hidden p-2 shadow-[0_24px_48px_-12px_rgba(68,55,135,0.28)]"
        >
          {matches.length > 0 ? (
            <ul className="space-y-1">
              {matches.map(({ tool }, index) => {
                const cat = CATEGORY_MAP[tool.category];
                const isActive = index === activeIndex;
                return (
                  <li key={tool.slug} role="option" aria-selected={isActive}>
                    <Link
                      href={`/tools/${tool.slug}`}
                      onClick={() => setOpen(false)}
                      className={`flex items-center gap-3 rounded-2xl px-3 py-2.5 transition-colors ${
                        isActive
                          ? "bg-[#ECE8FF] dark:bg-[#2F2859]"
                          : "hover:bg-[#F6F4FF] dark:hover:bg-[#28234C]"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-xl ${cat.tileGradient}`}
                      >
                        {tool.icon}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="truncate text-sm font-extrabold text-[#1E1B3A] dark:text-white">
                            {tool.name}
                          </span>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${cat.badgeBg} ${cat.badgeText}`}
                          >
                            {cat.name}
                          </span>
                        </div>
                        <p className="truncate text-xs font-semibold text-[#6F6B8A] dark:text-[#A69FC9]">
                          {tool.shortDescription}
                        </p>
                      </div>
                      <ArrowRight
                        className="h-4 w-4 shrink-0 text-[#7C5CFC]"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                );
              })}
              <li className="border-t border-[#7C5CFC]/10 pt-1 dark:border-[#A78BFA]/10">
                <Link
                  href={`/search?q=${encodeURIComponent(query.trim())}`}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-extrabold text-[#6B48F5] hover:bg-[#F3F0FF] dark:text-[#C4B5FD] dark:hover:bg-[#2B2552]"
                >
                  <span>View all matches for &ldquo;{query.trim()}&rdquo;</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          ) : (
            <div className="px-4 py-5 text-center">
              <p className="text-sm font-bold text-[#4F4A6D] dark:text-[#C5BFE3]">
                No tools matched &ldquo;{query.trim()}&rdquo; yet.
              </p>
              <Link
                href="/search"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex items-center gap-1 text-xs font-extrabold text-[#7C5CFC] hover:underline"
              >
                Browse all available tools
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
