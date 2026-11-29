import Link from "next/link";
import { Shield } from "lucide-react";
import { SITE_CONFIG } from "@/config/site.config";
import { buildPageMetadata } from "@/lib/seo";
import { ClayCard } from "@/components/ui/ClayCard";

export const metadata = buildPageMetadata({
  title: "Privacy Policy",
  description: `Read the ClayTools Privacy Policy by ${SITE_CONFIG.creator}: 100% browser-side calculations, zero personal tracking, and transparent local preference storage.`,
  path: "/privacy",
  keywords: [
    "claytools privacy policy",
    "browser-side privacy",
    "zero tracking tools",
  ],
});

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 pt-6 pb-10 sm:px-6 sm:pt-8">
      <div className="inline-flex items-center gap-1.5 rounded-full bg-[#E4F8EC] px-3 py-1 text-xs font-extrabold text-[#15803D] dark:bg-[#1D3E2E] dark:text-[#86EFAC]">
        <Shield className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Privacy-First Architecture</span>
      </div>

      <h1 className="mt-2 text-2xl font-black tracking-tight text-[#1E1B3A] sm:text-4xl dark:text-white">
        Privacy Policy
      </h1>
      <p className="mt-2 text-sm font-bold text-[#5E597B] dark:text-[#B4AED6]">
        Effective Date: November 29, 2026 • Operated &amp; Maintained by{" "}
        {SITE_CONFIG.creator}
      </p>

      <ClayCard className="mt-6 space-y-6">
        <section>
          <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
            1. Overview &amp; Commitment
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed font-semibold text-[#5C577A] dark:text-[#BEB8DE]">
            {SITE_CONFIG.name} (created by {SITE_CONFIG.creator}) is built on a
            strict privacy-first principle: online calculators and utility tools
            should never require personal data, user accounts, or behavioral
            surveillance. This policy explains clearly what happens (and what
            never happens) when you use {SITE_CONFIG.name}.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
            2. Client-Side Calculation Processing
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed font-semibold text-[#5C577A] dark:text-[#BEB8DE]">
            Every calculator, converter, text utility, password/UUID generator,
            timer, and QR code generator executes entirely inside your own web
            browser. Numbers, financial inputs, health measurements, dates, text
            snippets, and search queries are processed locally on your device
            and are never transmitted to or stored on any {SITE_CONFIG.name}{" "}
            backend server.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
            3. Local Browser Storage
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed font-semibold text-[#5C577A] dark:text-[#BEB8DE]">
            To preserve your preferences across visits without accounts or
            tracking databases, {SITE_CONFIG.name} stores optional convenience
            settings exclusively in your browser&apos;s{" "}
            <code className="rounded bg-[#F3F0FF] px-1.5 py-0.5 text-xs font-bold text-[#5537DF] dark:bg-[#2E2759] dark:text-[#C4B5FD]">
              localStorage
            </code>
            : chosen light/dark theme, favorite tools, recently opened tools,
            preferred unit system (metric or imperial), and converter unit pair
            selections. This data stays solely on your device and can be viewed
            or cleared at any time on the{" "}
            <Link
              href="/settings"
              className="font-extrabold text-[#593CE0] hover:underline dark:text-[#C4B5FD]"
            >
              Preferences &amp; Settings
            </Link>{" "}
            page.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
            4. Currency Converter &amp; Offline Fallback
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed font-semibold text-[#5C577A] dark:text-[#BEB8DE]">
            With the exception of the Currency Converter tool, tools require zero
            external data requests after loading. When you open the Currency
            Converter, your browser may request public reference exchange rates
            to refresh daily rates locally in{" "}
            <code className="rounded bg-[#F3F0FF] px-1.5 py-0.5 text-xs font-bold text-[#5537DF] dark:bg-[#2E2759] dark:text-[#C4B5FD]">
              localStorage
            </code>{" "}
            (falling back automatically to bundled offline reference rates when
            unavailable). No personal details, API keys, or amounts you enter
            are transmitted in those rate lookups.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
            5. Cookies, Analytics &amp; Sponsor Containers
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed font-semibold text-[#5C577A] dark:text-[#BEB8DE]">
            {SITE_CONFIG.name} does not use advertising cookies, cross-site
            trackers, or personal analytics profiling. Clean layout containers
            are reserved for optional future sponsorship; if an external
            sponsor integration is ever introduced, this policy will be updated
            transparently prior to activation.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-black text-[#1E1B3A] dark:text-white">
            6. Policy Updates &amp; Contact Information
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed font-semibold text-[#5C577A] dark:text-[#BEB8DE]">
            For privacy questions, compliance inquiries, or feedback regarding{" "}
            {SITE_CONFIG.name}, please contact creator{" "}
            <strong className="font-extrabold text-[#1E1B3A] dark:text-white">
              {SITE_CONFIG.creator}
            </strong>{" "}
            directly at{" "}
            <a
              href={`mailto:${SITE_CONFIG.contactEmail}`}
              className="font-extrabold text-[#593CE0] hover:underline dark:text-[#C4B5FD]"
            >
              {SITE_CONFIG.contactEmail}
            </a>{" "}
            or via the{" "}
            <Link
              href="/contact"
              className="font-extrabold text-[#593CE0] hover:underline dark:text-[#C4B5FD]"
            >
              Contact Us
            </Link>{" "}
            page.
          </p>
        </section>
      </ClayCard>
    </div>
  );
}
