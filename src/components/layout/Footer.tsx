import Link from "next/link";
import { Sparkles } from "lucide-react";
import { CATEGORIES } from "@/config/categories.config";
import { SITE_CONFIG } from "@/config/site.config";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-[#7C5CFC]/10 bg-white/60 pb-[calc(6rem+env(safe-area-inset-bottom))] backdrop-blur-md md:pb-10 dark:border-[#A78BFA]/12 dark:bg-[#17142C]/70">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-1">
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

          <div>
            <h2 className="text-xs font-extrabold tracking-wider text-[#5F5A7A] uppercase dark:text-[#B9B3DA]">
              Categories
            </h2>
            <ul className="mt-3 space-y-2 text-sm font-semibold">
              {CATEGORIES.map((category) => (
                <li key={category.id}>
                  <Link
                    href={`/category/${category.slug}`}
                    className="text-[#4F4A6D] transition-colors hover:text-[#593CE0] dark:text-[#C5BFE3] dark:hover:text-[#C4B5FD]"
                  >
                    {category.emoji} {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-extrabold tracking-wider text-[#5F5A7A] uppercase dark:text-[#B9B3DA]">
              Explore
            </h2>
            <ul className="mt-3 space-y-2 text-sm font-semibold">
              <li>
                <Link
                  href="/search"
                  className="text-[#4F4A6D] transition-colors hover:text-[#593CE0] dark:text-[#C5BFE3] dark:hover:text-[#C4B5FD]"
                >
                  All Tools &amp; Search
                </Link>
              </li>
              <li>
                <Link
                  href="/favorites"
                  className="text-[#4F4A6D] transition-colors hover:text-[#593CE0] dark:text-[#C5BFE3] dark:hover:text-[#C4B5FD]"
                >
                  Saved Favorites
                </Link>
              </li>
              <li>
                <Link
                  href="/settings"
                  className="text-[#4F4A6D] transition-colors hover:text-[#593CE0] dark:text-[#C5BFE3] dark:hover:text-[#C4B5FD]"
                >
                  Preferences &amp; Theme
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-extrabold tracking-wider text-[#5F5A7A] uppercase dark:text-[#B9B3DA]">
              Info
            </h2>
            <ul className="mt-3 space-y-2 text-sm font-semibold">
              <li>
                <Link
                  href="/about"
                  className="text-[#4F4A6D] transition-colors hover:text-[#593CE0] dark:text-[#C5BFE3] dark:hover:text-[#C4B5FD]"
                >
                  About ClayTools
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-[#4F4A6D] transition-colors hover:text-[#593CE0] dark:text-[#C5BFE3] dark:hover:text-[#C4B5FD]"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-[#4F4A6D] transition-colors hover:text-[#593CE0] dark:text-[#C5BFE3] dark:hover:text-[#C4B5FD]"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-[#7C5CFC]/10 pt-6 text-xs font-semibold text-[#5E597B] sm:flex-row sm:items-center dark:border-[#A78BFA]/12 dark:text-[#ACA6D1]">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.name}. Built for speed, clarity, and privacy.</p>
          <p>100% client-side calculations • Zero personal data collected</p>
        </div>
      </div>
    </footer>
  );
}
