import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site.config";

export interface PageSeoParams {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  noIndex?: boolean;
}

/**
 * Generates consistent Next.js Metadata with Open Graph and canonical tags.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  noIndex = false,
}: PageSeoParams): Metadata {
  const fullTitle = title.includes(SITE_CONFIG.name)
    ? title
    : `${title} — ${SITE_CONFIG.name}`;
  const canonicalUrl = `${SITE_CONFIG.url}${path}`;

  return {
    title: fullTitle,
    description,
    keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: noIndex ? { index: false, follow: true } : undefined,
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: SITE_CONFIG.name,
      type: "website",
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}

export interface WebAppSchemaInput {
  name: string;
  description: string;
  path: string;
  categoryName: string;
  faqs?: Array<{ question: string; answer: string }>;
}

/**
 * Produces JSON-LD structured data for a tool page (WebApplication + optional FAQPage).
 */
export function buildToolJsonLd(input: WebAppSchemaInput): Record<string, unknown>[] {
  const schemas: Record<string, unknown>[] = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: input.name,
      description: input.description,
      url: `${SITE_CONFIG.url}${input.path}`,
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "Any",
      browserRequirements: "Requires JavaScript",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      isAccessibleForFree: true,
      publisher: {
        "@type": "Organization",
        name: SITE_CONFIG.name,
        url: SITE_CONFIG.url,
      },
    },
  ];

  if (input.faqs && input.faqs.length > 0) {
    schemas.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: input.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    });
  }

  return schemas;
}
