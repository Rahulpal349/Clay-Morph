import Link from "next/link";
import { Shield } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";
import { ClayCard } from "@/components/ui/ClayCard";

export const metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "How ClayTools protects your privacy: 100% browser-based calculations and local-only preferences.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 pt-6 pb-12 sm:px-6 sm:pt-8">
      <div className="inline-flex items-center gap-1.5 rounded-full bg-[#E4F8EC] px-3 py-1 text-xs font-extrabold text-[#15803D] dark:bg-[#1D3E2E] dark:text-[#86EFAC]">
        <Shield className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Zero Data Collection</span>
      </div>

      <h1 className="mt-2 text-3xl font-black tracking-tight text-[#1E1B3A] sm:text-4xl dark:text-white">
        Privacy Policy
      </h1>
      <p className="mt-2 text-sm font-bold text-[#5E597B] dark:text-[#B4AED6]">
        Effective Date: November 2026
      </p>

      <ClayCard className="mt-6 space-y-6">
        <section>
          <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
            1. Browser-Only Calculations
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed font-semibold text-[#5C577A] dark:text-[#BEB8DE]">
            Every calculator, converter, and helper on ClayTools runs entirely in
            your web browser using client-side JavaScript. Numbers, dates,
            heights, weights, and search queries you type are never sent to or
            logged by any ClayTools backend server.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
            2. Local Storage Preferences
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed font-semibold text-[#5C577A] dark:text-[#BEB8DE]">
            To make returning visits seamless, ClayTools uses your browser&apos;s{" "}
            <code className="rounded bg-[#F3F0FF] px-1.5 py-0.5 text-xs font-bold text-[#6246EA] dark:bg-[#2E2759] dark:text-[#C4B5FD]">
              localStorage
            </code>{" "}
            solely to remember your chosen theme (light or dark), favorite
            tools, recently visited tools, default unit system (metric or
            imperial), and last-selected unit pairs. You can clear all saved
            data anytime from the{" "}
            <Link
              href="/settings"
              className="font-extrabold text-[#593CE0] hover:underline dark:text-[#C4B5FD]"
            >
              Settings
            </Link>{" "}
            page.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
            3. Third-Party Services &amp; Future Sponsor Slots
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed font-semibold text-[#5C577A] dark:text-[#BEB8DE]">
            ClayTools does not run third-party advertising trackers in v1. If
            live exchange-rate feeds or optional ad networks are enabled in
            future releases, those requests will be clearly disclosed here.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
            4. Questions
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed font-semibold text-[#5C577A] dark:text-[#BEB8DE]">
            If you have any questions about privacy on ClayTools, please reach
            out via our{" "}
            <Link
              href="/contact"
              className="font-extrabold text-[#593CE0] hover:underline dark:text-[#C4B5FD]"
            >
              Contact page
            </Link>
            .
          </p>
        </section>
      </ClayCard>
    </div>
  );
}
