import Link from "next/link";
import { ShieldCheck, Sparkles, Zap } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { ClayButton } from "@/components/ui/ClayButton";
import { ClayCard } from "@/components/ui/ClayCard";

export const metadata = buildPageMetadata({
  title: "About ClayTools",
  description:
    "Learn how ClayTools delivers fast, accurate, privacy-first calculators and converters directly in your browser.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 pt-6 pb-12 sm:px-6 sm:pt-8">
      <div className="inline-flex items-center gap-1.5 rounded-full bg-[#ECE8FF] px-3 py-1 text-xs font-extrabold text-[#6246EA] dark:bg-[#2E2759] dark:text-[#C4B5FD]">
        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Our Mission</span>
      </div>

      <h1 className="mt-2 text-3xl font-black tracking-tight text-[#1E1B3A] sm:text-4xl dark:text-white">
        Small, friendly tools that respect your time.
      </h1>

      <p className="mt-3 text-base leading-relaxed font-semibold text-[#5C577A] dark:text-[#BEB8DE]">
        ClayTools was designed around a simple idea: everyday calculators and
        unit converters shouldn&apos;t bury a straightforward answer under cluttered
        popups, slow page reloads, or sign-up walls.
      </p>

      <div className="mt-7 grid gap-4 sm:grid-cols-3">
        {[
          {
            icon: Zap,
            title: "Instant Browser Math",
            body: "Results update live as you type using verified mathematical formulas and floating-point precision guards.",
            tint: "bg-[#ECE8FF] text-[#6246EA] dark:bg-[#2E2759] dark:text-[#C4B5FD]",
          },
          {
            icon: ShieldCheck,
            title: "Private by Architecture",
            body: "All calculations execute locally on your device. Favorites, theme, and recent tools never leave localStorage.",
            tint: "bg-[#E4F8EC] text-[#15803D] dark:bg-[#1D3E2E] dark:text-[#86EFAC]",
          },
          {
            icon: Sparkles,
            title: "Tactile & Accessible",
            body: "Crafted with clear typography, keyboard navigation, dark mode, and comfortable contrast for every screen.",
            tint: "bg-[#FFE8F0] text-[#DB2777] dark:bg-[#462134] dark:text-[#F9A8D4]",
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
              <p className="mt-1.5 text-sm leading-relaxed font-semibold text-[#666183] dark:text-[#B4AED6]">
                {item.body}
              </p>
            </ClayCard>
          );
        })}
      </div>

      <ClayCard className="mt-7 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
            Ready to try a tool?
          </h2>
          <p className="mt-1 text-sm font-semibold text-[#5E597B] dark:text-[#B4AED6]">
            Browse all active calculators and converters or save your favorites.
          </p>
        </div>
        <Link href="/search">
          <ClayButton withArrow>Explore Tools</ClayButton>
        </Link>
      </ClayCard>
    </div>
  );
}
