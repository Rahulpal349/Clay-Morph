import Link from "next/link";
import { Mail, ShieldCheck, Sparkles, UserCheck, Zap } from "lucide-react";
import { CATEGORIES } from "@/config/categories.config";
import { SITE_CONFIG } from "@/config/site.config";
import { TOOLS_REGISTRY } from "@/config/tools.config";
import { buildPageMetadata } from "@/lib/seo";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";

export const metadata = buildPageMetadata({
  title: "About ClayTools",
  description: `Learn about ClayTools, created by ${SITE_CONFIG.creator} — a fast, accurate, privacy-first suite of ${TOOLS_REGISTRY.length} browser-based calculators, converters, and utility tools.`,
  path: "/about",
  keywords: [
    "about claytools",
    "rahul pal",
    "free online calculators",
    "privacy-first tools",
  ],
});

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 pt-6 pb-10 sm:px-6 sm:pt-8">
      <div className="inline-flex items-center gap-1.5 rounded-full bg-[#ECE8FF] px-3 py-1 text-xs font-extrabold text-[#5537DF] dark:bg-[#2E2759] dark:text-[#C4B5FD]">
        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
        <span>About ClayTools</span>
      </div>

      <h1 className="mt-2 text-2xl font-black tracking-tight text-[#1E1B3A] sm:text-4xl dark:text-white">
        Precision utility tools built for speed, clarity, and everyday trust.
      </h1>

      <p className="mt-3 text-base leading-relaxed font-semibold text-[#5C577A] dark:text-[#BEB8DE]">
        {SITE_CONFIG.name} is an independent web suite of{" "}
        <strong className="font-extrabold text-[#1E1B3A] dark:text-white">
          {TOOLS_REGISTRY.length} specialized calculators, unit converters, text
          helpers, generators, and time utilities
        </strong>{" "}
        across {CATEGORIES.length} categories — created and maintained by{" "}
        <strong className="font-extrabold text-[#1E1B3A] dark:text-white">
          {SITE_CONFIG.creator}
        </strong>
        . Every tool is engineered so you get verified answers in milliseconds
        without sign-up gates, intrusive popups, or unnecessary server delays.
      </p>

      {/* Core Pillars */}
      <div className="mt-7 grid gap-4 sm:grid-cols-3">
        {[
          {
            icon: Zap,
            title: "Verified Accuracy",
            body: "Calculations use floating-point precision guards, leap-year calendar logic, and transparent formulas with live updates as you type.",
            tint: "bg-[#ECE8FF] text-[#5537DF] dark:bg-[#2E2759] dark:text-[#C4B5FD]",
          },
          {
            icon: ShieldCheck,
            title: "Privacy by Design",
            body: "All tool computations run directly inside your browser. Inputs stay strictly on your device — never uploaded, stored, or profiled.",
            tint: "bg-[#E4F8EC] text-[#15803D] dark:bg-[#1D3E2E] dark:text-[#86EFAC]",
          },
          {
            icon: Sparkles,
            title: "Accessible Everywhere",
            body: "Thoughtfully designed for phones, tablets, and desktops with comfortable typography, keyboard support, and light/dark themes.",
            tint: "bg-[#FFE8F0] text-[#BE185D] dark:bg-[#462134] dark:text-[#F9A8D4]",
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <ClayCard key={item.title} padding="md">
              <span
                className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${item.tint}`}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h2 className="mt-3 text-base font-black text-[#1E1B3A] dark:text-white">
                {item.title}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed font-semibold text-[#5E597B] dark:text-[#B4AED6]">
                {item.body}
              </p>
            </ClayCard>
          );
        })}
      </div>

      {/* Creator & Craftsmanship Card */}
      <ClayCard className="mt-6 space-y-4">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#E5F3FF] text-[#0369A1] dark:bg-[#1E3752] dark:text-[#7DD3FC]">
            <UserCheck className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
              Created &amp; Maintained by {SITE_CONFIG.creator}
            </h2>
            <p className="text-xs font-extrabold tracking-wide text-[#5E597B] uppercase dark:text-[#B4AED6]">
              Independent Developer &amp; Product Builder
            </p>
          </div>
        </div>

        <p className="text-sm leading-relaxed font-semibold text-[#5C577A] dark:text-[#BEB8DE]">
          {SITE_CONFIG.name} was built with a single focus: replace slow,
          cluttered utility websites with one clean, dependable workspace anyone
          can rely on for finance, health, math, engineering, content, and
          everyday conversions.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <a
            href={`mailto:${SITE_CONFIG.contactEmail}`}
            className="inline-flex min-h-10 items-center gap-2 rounded-full bg-[#ECE8FF] px-4 py-2 text-xs font-extrabold text-[#5537DF] transition-colors hover:bg-[#E1DBFF] dark:bg-[#2E2759] dark:text-[#C4B5FD]"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{SITE_CONFIG.contactEmail}</span>
          </a>
          <Link
            href="/privacy"
            className="text-xs font-extrabold text-[#593CE0] hover:underline dark:text-[#C4B5FD]"
          >
            Read our Privacy Policy →
          </Link>
        </div>
      </ClayCard>

      {/* Bottom CTA */}
      <ClayCard className="mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
            Have a tool suggestion or feedback?
          </h2>
          <p className="mt-1 text-sm font-semibold text-[#5E597B] dark:text-[#B4AED6]">
            Browse all {TOOLS_REGISTRY.length} utilities or reach out directly to{" "}
            {SITE_CONFIG.creator}.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Link href="/contact">
            <ClayButton variant="secondary">Contact Us</ClayButton>
          </Link>
          <Link href="/search">
            <ClayButton withArrow>Explore Tools</ClayButton>
          </Link>
        </div>
      </ClayCard>
    </div>
  );
}
