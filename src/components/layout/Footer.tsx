import Link from "next/link";
import { Sparkles } from "lucide-react";
import { SITE_CONFIG } from "@/config/site.config";
import { FooterCategoriesList } from "@/components/layout/FooterCategoriesList";

export function Footer() {
  return (
    <footer className="mt-10 border-t border-[#7C5CFC]/10 bg-white/60 pb-[calc(4.75rem+env(safe-area-inset-bottom))] backdrop-blur-md md:pb-0 dark:border-[#A78BFA]/12 dark:bg-[#17142C]/70">
      <div className="mx-auto max-w-6xl px-4 pt-8 pb-5 sm:px-6 sm:pt-10 sm:pb-6">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#8C6EFF] to-[#6341EC] text-white shadow-[0_6px_14px_-4px_rgba(124,92,252,0.55)]">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-lg font-extrabold text-[#1E1B3A] dark:text-white">
                {SITE_CONFIG.name}
              </span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-[#5E597B] dark:text-[#B4AED6]">
              {SITE_CONFIG.tagline} Every calculation runs privately in your
              browser — no accounts, no server round-trips.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 sm:gap-8 lg:col-span-9">
            <div className="min-w-0">
              <h2 className="text-xs font-extrabold tracking-wider text-[#5F5A7A] uppercase dark:text-[#B9B3DA]">
                Categories
              </h2>
              <FooterCategoriesList />
            </div>

            <div className="min-w-0">
              <h2 className="text-xs font-extrabold tracking-wider text-[#5F5A7A] uppercase dark:text-[#B9B3DA]">
                Explore
              </h2>
              <ul className="mt-3 space-y-2 text-xs font-semibold sm:text-sm">
                <li>
                  <Link
                    href="/search"
                    className="inline-block py-0.5 text-[#4F4A6D] transition-colors hover:text-[#593CE0] dark:text-[#C5BFE3] dark:hover:text-[#C4B5FD]"
                  >
                    All Tools &amp; Search
                  </Link>
                </li>
                <li>
                  <Link
                    href="/favorites"
                    className="inline-block py-0.5 text-[#4F4A6D] transition-colors hover:text-[#593CE0] dark:text-[#C5BFE3] dark:hover:text-[#C4B5FD]"
                  >
                    Saved Favorites
                  </Link>
                </li>
                <li>
                  <Link
                    href="/settings"
                    className="inline-block py-0.5 text-[#4F4A6D] transition-colors hover:text-[#593CE0] dark:text-[#C5BFE3] dark:hover:text-[#C4B5FD]"
                  >
                    Preferences &amp; Theme
                  </Link>
                </li>
              </ul>
            </div>

            <div className="min-w-0">
              <h2 className="text-xs font-extrabold tracking-wider text-[#5F5A7A] uppercase dark:text-[#B9B3DA]">
                Info
              </h2>
              <ul className="mt-3 space-y-2 text-xs font-semibold sm:text-sm">
                <li>
                  <Link
                    href="/about"
                    className="inline-block py-0.5 text-[#4F4A6D] transition-colors hover:text-[#593CE0] dark:text-[#C5BFE3] dark:hover:text-[#C4B5FD]"
                  >
                    About ClayTools
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy"
                    className="inline-block py-0.5 text-[#4F4A6D] transition-colors hover:text-[#593CE0] dark:text-[#C5BFE3] dark:hover:text-[#C4B5FD]"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="inline-block py-0.5 text-[#4F4A6D] transition-colors hover:text-[#593CE0] dark:text-[#C5BFE3] dark:hover:text-[#C4B5FD]"
                  >
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-2 border-t border-[#7C5CFC]/10 pt-5 text-xs font-semibold text-[#5E597B] sm:flex-row sm:items-center dark:border-[#A78BFA]/12 dark:text-[#ACA6D1]">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.name} • Created by{" "}
            {SITE_CONFIG.creator}.
          </p>
          <p>100% client-side calculations • Zero personal data collected</p>
        </div>
      </div>
    </footer>
  );
}
