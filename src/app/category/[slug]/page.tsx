import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Sparkles } from "lucide-react";
import { CATEGORIES, getCategoryBySlug } from "@/config/categories.config";
import { SITE_CONFIG } from "@/config/site.config";
import { getPopularTools, getToolsByCategory } from "@/config/tools.config";
import { buildPageMetadata } from "@/lib/seo";
import { ToolCard } from "@/components/ui/ToolCard";
import { AdSlot } from "@/components/layout/AdSlot";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return CATEGORIES.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) {
    return buildPageMetadata({
      title: "Category Not Found",
      description: "Browse free online calculators and converters on ClayTools.",
      path: `/category/${slug}`,
    });
  }

  return buildPageMetadata({
    title: `${category.name} Tools`,
    description: category.description,
    path: `/category/${category.slug}`,
    keywords: [category.name.toLowerCase(), "claytools", "free online tools"],
  });
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const tools = getToolsByCategory(category.id);
  const sampleLiveTools = getPopularTools();

  return (
    <div className="mx-auto max-w-6xl px-4 pt-5 pb-12 sm:px-6 sm:pt-8">
      <div className="mb-6 flex items-center gap-3">
        <Link
          href="/"
          aria-label="Back to home"
          className="clay-circle-btn flex h-11 w-11 shrink-0 items-center justify-center text-[#1E1B3A] dark:text-white"
        >
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
        </Link>
        <span className="text-xs font-extrabold tracking-wider text-[#5E597B] uppercase dark:text-[#B4AED6]">
          Category
        </span>
      </div>

      {/* Category Banner */}
      <section
        className={`clay-card relative overflow-hidden bg-gradient-to-br p-6 sm:p-8 ${category.tileGradient}`}
      >
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <span
            aria-hidden="true"
            className="flex h-16 w-16 shrink-0 items-center justify-center rounded-3xl bg-white/80 text-4xl shadow-[0_10px_20px_-8px_rgba(45,35,95,0.2),inset_0_2px_4px_rgba(255,255,255,0.95)] dark:bg-white/15"
          >
            {category.emoji}
          </span>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-black tracking-tight text-[#1E1B3A] sm:text-3xl dark:text-white">
                {category.name}
              </h1>
              <span className="rounded-full bg-white/75 px-3 py-1 text-xs font-extrabold text-[#4F4A6D] dark:bg-black/25 dark:text-white">
                {tools.length} {tools.length === 1 ? "tool" : "tools"}
              </span>
            </div>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed font-bold text-[#4C476B] dark:text-[#E5E0FA]">
              {category.description}
            </p>
          </div>
        </div>
      </section>

      {SITE_CONFIG.showAdSlots && (
        <div className="mt-6">
          <AdSlot position="header" />
        </div>
      )}

      <section aria-label={`${category.name} tools list`} className="mt-8">
        {tools.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {tools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        ) : (
          <div className="clay-card p-6 sm:p-8">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#ECE8FF] px-3 py-1 text-xs font-extrabold text-[#5537DF] dark:bg-[#2E2759] dark:text-[#C4B5FD]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Coming Soon</span>
            </div>
            <h2 className="mt-3 text-xl font-black text-[#1E1B3A] dark:text-white">
              No tools in {category.name} yet
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed font-semibold text-[#5E597B] dark:text-[#B4AED6]">
              Explore our most popular calculators and converters below while we
              prepare new tools for this category.
            </p>

            <h3 className="mt-6 mb-3 text-sm font-extrabold tracking-wider text-[#5F5A7A] uppercase dark:text-[#B4AED6]">
              Popular Tools
            </h3>
            <div className="grid gap-4 md:grid-cols-3">
              {sampleLiveTools.map((tool) => (
                <ToolCard key={tool.slug} tool={tool} compact />
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
