import Link from "next/link";
import { ArrowRight, Flame, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { CATEGORIES } from "@/config/categories.config";
import {
  TOOLS_REGISTRY,
  getPopularTools,
  getToolsByCategory,
} from "@/config/tools.config";
import { buildPageMetadata } from "@/lib/seo";
import { CategoryTile } from "@/components/ui/CategoryTile";
import { SearchBar } from "@/components/ui/SearchBar";
import { ToolCard } from "@/components/ui/ToolCard";
import { AdSlot } from "@/components/layout/AdSlot";
import { RecentToolsRow } from "@/components/home/RecentToolsRow";
import { MobileThemeButton } from "@/components/home/MobileThemeButton";

export const metadata = buildPageMetadata({
  title: "ClayTools — Free, Fast Everyday Calculators & Converters",
  description:
    "Small, fast, free calculators, unit converters, and everyday utility tools running 100% in your browser with soft tactile design.",
  path: "/",
  keywords: [
    "online calculators",
    "unit converters",
    "age calculator",
    "length converter",
    "bmi calculator",
    "free utility tools",
  ],
});

export default function HomePage() {
  const popularTools = getPopularTools();
  const totalTools = TOOLS_REGISTRY.length;

  return (
    <div className="mx-auto max-w-6xl px-4 pt-5 pb-12 sm:px-6 sm:pt-8">
      {/* Greeting Hero */}
      <section aria-label="Welcome and search">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div
              aria-hidden="true"
              className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FFE7F1] via-[#F2E9FF] to-[#E1F3FF] text-2xl shadow-[0_10px_20px_-8px_rgba(124,92,252,0.35),inset_0_2px_4px_rgba(255,255,255,0.9)] dark:from-[#362348] dark:to-[#222B4C]"
            >
              ✨
            </div>
            <div>
              <p className="text-sm font-extrabold text-[#6F6B8A] dark:text-[#B3ACD6]">
                Welcome to ClayTools 👋
              </p>
              <h1 className="text-xl leading-tight font-black tracking-tight text-[#1E1B3A] sm:text-3xl lg:text-4xl dark:text-white">
                What do you want to calculate today?
              </h1>
            </div>
          </div>

          <MobileThemeButton />
        </div>

        <div className="mt-5">
          <SearchBar placeholder="What do you want to calculate today?" />
        </div>

        {/* Tactile Purple Gradient Spotlight Banner */}
        <div className="clay-banner relative mt-6 overflow-hidden p-5 text-white sm:p-7">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-12 -right-12 h-44 w-44 rounded-full bg-white/15 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-6 bottom-2 hidden text-6xl opacity-25 sm:block"
          >
            🧮
          </div>

          <div className="relative flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-extrabold backdrop-blur-xs">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{totalTools} Free Everyday Tools</span>
              </div>

              <h2 className="mt-3 text-xl font-black tracking-tight sm:text-2xl">
                Soft, instant &amp; private by default.
              </h2>

              <p className="mt-1.5 text-sm leading-relaxed font-semibold text-white/90">
                Every calculator and converter runs directly inside your browser
                with zero sign-up, instant live results, and saved favorites.
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-3 text-xs font-extrabold text-white/95">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1">
                  <Zap className="h-3.5 w-3.5 text-[#FDE047]" aria-hidden="true" />
                  Live as you type
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#86EFAC]" aria-hidden="true" />
                  Zero server tracking
                </span>
              </div>
            </div>

            <div className="shrink-0">
              <Link
                href="/tools/age-calculator"
                className="inline-flex h-12 items-center gap-3 rounded-full bg-white px-5 text-sm font-black text-[#6341EC] shadow-[0_12px_24px_-8px_rgba(20,10,60,0.45)] transition-transform hover:-translate-y-0.5 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Try Age Calculator</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#ECE8FF] text-[#6341EC]">
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Explore by Category Grid */}
      <section aria-label="Explore by category" className="mt-9">
        <div className="mb-4 flex items-center justify-between gap-2">
          <h2 className="text-xl font-black tracking-tight text-[#1E1B3A] dark:text-white">
            Explore by Category
          </h2>
          <Link
            href="/search"
            className="text-sm font-extrabold text-[#593CE0] hover:underline dark:text-[#C4B5FD]"
          >
            See all
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
          {CATEGORIES.map((category) => (
            <CategoryTile
              key={category.id}
              category={category}
              toolCount={getToolsByCategory(category.id).length}
            />
          ))}
        </div>
      </section>

      {/* Header / Home Reserved Sponsor Slot */}
      <div className="mt-8">
        <AdSlot position="header" />
      </div>

      {/* Popular Tools Row */}
      <section aria-label="Popular tools" className="mt-9">
        <div className="mb-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Flame className="h-5 w-5 text-[#F97316]" aria-hidden="true" />
            <h2 className="text-xl font-black tracking-tight text-[#1E1B3A] dark:text-white">
              Popular Tools
            </h2>
          </div>
          <Link
            href="/search"
            className="text-sm font-extrabold text-[#593CE0] hover:underline dark:text-[#C4B5FD]"
          >
            See all
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {popularTools.slice(0, 9).map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>

      {/* Recently Used Row (localStorage-backed) */}
      <RecentToolsRow />
    </div>
  );
}
