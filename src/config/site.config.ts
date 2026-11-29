/**
 * Central site-wide configuration for ClayTools.
 * Controls branding, SEO defaults, contact info, and configurable ad slot visibility.
 */
export const SITE_CONFIG = {
  name: "ClayTools",
  creator: "Rahul Pal",
  tagline: "Soft, fast, free everyday tools — all in your browser.",
  description:
    "ClayTools is a collection of fast, free, privacy-first online calculators, unit converters, and everyday utility tools with zero sign-up and zero tracking.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://claytools.app",
  contactEmail: "therahulpal@zohomail.in",
  /**
   * Toggle reserved ad layout slots via environment variable or default flag.
   * Disabled by default for now; set NEXT_PUBLIC_SHOW_AD_SLOTS="true" to display reserved sponsor containers.
   */
  showAdSlots: process.env.NEXT_PUBLIC_SHOW_AD_SLOTS === "true",
} as const;
