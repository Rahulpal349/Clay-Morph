"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ChevronDown,
  HelpCircle,
  Info,
  Moon,
  Sparkles,
  Sun,
} from "lucide-react";
import { CATEGORY_MAP } from "@/config/categories.config";
import type { ToolMetadata } from "@/config/tools.config";
import { getRelatedTools } from "@/config/tools.config";
import { useClay } from "@/components/providers/ClayProvider";
import { FavoriteButton } from "@/components/ui/FavoriteButton";
import { ToolCard } from "@/components/ui/ToolCard";
import { AdSlot } from "@/components/layout/AdSlot";

interface ToolLayoutProps {
  tool: ToolMetadata;
  children: React.ReactNode;
}

/**
 * Standardized Tool Page Shell matching the ClayTools design language:
 * - Header with Back button, Tool name, Category pill, Theme toggle & Favorite heart button
 * - Main interactive workspace slot (Input Card + Result Card)
 * - Clean ad-ready layout slots (header, sidebar, below-result)
 * - About / How it works / Formula / FAQs section
 * - Related tools row at the bottom
 */
export function ToolLayout({ tool, children }: ToolLayoutProps) {
  const router = useRouter();
  const { recordRecentTool, theme, toggleTheme } = useClay();
  const category = CATEGORY_MAP[tool.category];
  const relatedTools = getRelatedTools(tool, 3);

  useEffect(() => {
    recordRecentTool(tool.slug);
  }, [tool.slug, recordRecentTool]);

  const handleBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push("/");
    }
  };

  return (
    <div className="mx-auto max-w-[1240px] px-4 pt-5 pb-12 sm:px-6 sm:pt-8">
      {/* Header Ad Slot */}
      <div className="mb-5">
        <AdSlot position="header" />
      </div>

      {/* Tool Page Header: Back button, Tool Name, Favorite heart button */}
      <header className="mb-6 flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={handleBack}
            aria-label="Go back"
            className="clay-circle-btn flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center text-[#1E1B3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C5CFC] dark:text-white"
          >
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <Link
                href={`/category/${category.slug}`}
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-extrabold transition-transform hover:scale-105 ${category.badgeBg} ${category.badgeText}`}
              >
                <span aria-hidden="true">{category.emoji}</span>
                <span>{category.name}</span>
              </Link>
              <span className="hidden rounded-full bg-white/80 px-2.5 py-0.5 text-[11px] font-bold text-[#7A7596] sm:inline-flex dark:bg-[#262244] dark:text-[#A9A2CC]">
                Instant • In-browser
              </span>
            </div>

            <h1 className="mt-1 truncate text-2xl font-black tracking-tight text-[#1E1B3A] sm:text-3xl dark:text-white">
              {tool.name}
            </h1>
          </div>
        </div>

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
          <FavoriteButton slug={tool.slug} toolName={tool.name} />
        </div>
      </header>

      {/* Main Tool Grid: Interactive Workspace + Clean Sidebar */}
      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        <div className="space-y-6 lg:col-span-8 xl:col-span-9">
          {children}

          {/* Below-Result Ad Slot */}
          <AdSlot position="below-result" />
        </div>

        {/* Clean Sidebar for Quick Summary & Reserved Ad Slot */}
        <aside className="space-y-5 lg:col-span-4 xl:col-span-3">
          <div className="clay-card p-5">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-2xl shadow-[inset_0_2px_4px_rgba(255,255,255,0.85)] ${category.tileGradient}`}
              >
                {tool.icon}
              </span>
              <div>
                <h2 className="text-sm font-extrabold text-[#1E1B3A] dark:text-white">
                  Private & Instant
                </h2>
                <p className="text-xs font-semibold text-[#746E94] dark:text-[#A9A2CC]">
                  100% browser execution
                </p>
              </div>
            </div>
            <p className="mt-3 text-xs leading-relaxed font-semibold text-[#666183] dark:text-[#B4AED6]">
              {tool.description}
            </p>
          </div>

          <AdSlot position="sidebar" />
        </aside>
      </div>

      {/* About / How It Works / Formula / FAQs */}
      <section
        aria-label="About and formula"
        className="mt-10 grid gap-6 lg:grid-cols-2"
      >
        <div className="clay-card p-6 sm:p-7">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#ECE8FF] text-[#6D4AF6] dark:bg-[#2E2759] dark:text-[#C4B5FD]">
              <Info className="h-4 w-4" aria-hidden="true" />
            </span>
            <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
              About & How It Works
            </h2>
          </div>

          <ul className="mt-4 space-y-3">
            {tool.howItWorks.map((step, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#ECE8FF] text-xs font-extrabold text-[#6246EA] dark:bg-[#2E2759] dark:text-[#C4B5FD]">
                  {idx + 1}
                </span>
                <p className="text-sm leading-relaxed font-semibold text-[#565173] dark:text-[#C5BFE3]">
                  {step}
                </p>
              </li>
            ))}
          </ul>

          {tool.formula && (
            <div className="mt-6 rounded-2xl border border-[#7C5CFC]/15 bg-[#F6F4FF] p-4 dark:border-[#A78BFA]/20 dark:bg-[#1B1736]">
              <div className="flex items-center gap-1.5 text-xs font-extrabold tracking-wider text-[#6246EA] uppercase dark:text-[#C4B5FD]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Formula — {tool.formula.title}</span>
              </div>
              <p className="mt-2 font-mono text-xs leading-relaxed font-bold text-[#1E1B3A] sm:text-sm dark:text-white">
                {tool.formula.expression}
              </p>
              {tool.formula.notes && (
                <p className="mt-2 text-xs leading-relaxed font-semibold text-[#6F6B8A] dark:text-[#A9A2CC]">
                  {tool.formula.notes}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Interactive FAQs */}
        <div className="clay-card p-6 sm:p-7">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFE8F0] text-[#DB2777] dark:bg-[#462134] dark:text-[#F9A8D4]">
              <HelpCircle className="h-4 w-4" aria-hidden="true" />
            </span>
            <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-4 space-y-2.5">
            {tool.faqs.map((faq, idx) => (
              <details
                key={idx}
                className="group rounded-2xl border border-[#7C5CFC]/10 bg-[#FAF9FF] p-4 transition-colors open:bg-white open:shadow-[0_8px_20px_-10px_rgba(74,58,160,0.14)] dark:border-[#A78BFA]/15 dark:bg-[#1B1736] dark:open:bg-[#252048]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-extrabold text-[#1E1B3A] dark:text-white [&::-webkit-details-marker]:hidden">
                  <span>{faq.question}</span>
                  <ChevronDown
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-[#7C5CFC] transition-transform duration-200 group-open:rotate-180"
                  />
                </summary>
                <p className="mt-2.5 text-sm leading-relaxed font-semibold text-[#5E597B] dark:text-[#BEB8DE]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Related Tools Row */}
      {relatedTools.length > 0 && (
        <section aria-label="Related tools" className="mt-10">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-black text-[#1E1B3A] dark:text-white">
              Related Tools
            </h2>
            <Link
              href="/search"
              className="text-sm font-extrabold text-[#6D4AF6] hover:underline dark:text-[#C4B5FD]"
            >
              See all
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {relatedTools.map((rel) => (
              <ToolCard key={rel.slug} tool={rel} compact />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
