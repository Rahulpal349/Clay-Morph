/**
 * Central site-wide configuration for ClayTools.
 * Controls branding, SEO defaults, contact info, and configurable ad slot visibility.
 */
export const SITE_CONFIG = {
  name: "ClayTools",
  tagline: "Soft, fast, free everyday tools — all in your browser.",
  description:
    "ClayTools is a collection of fast, free, privacy-first online calculators, unit converters, and everyday utility tools with zero sign-up and zero tracking.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://claytools.app",
  contactEmail: "hello@claytools.app",
  /**
   * Toggle reserved ad layout slots via environment variable or default flag.
   * When true, renders subtle low-contrast reserved containers in header, sidebar, and below-result positions.
   */
  showAdSlots: process.env.NEXT_PUBLIC_SHOW_AD_SLOTS !== "false",
} as const;
