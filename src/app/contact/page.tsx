import { SITE_CONFIG } from "@/config/site.config";
import { buildPageMetadata } from "@/lib/seo";
import { ContactClient } from "@/components/pages/ContactClient";

export const metadata = buildPageMetadata({
  title: "Contact Us",
  description: `Contact ${SITE_CONFIG.name} creator ${SITE_CONFIG.creator} at ${SITE_CONFIG.contactEmail} for feedback, bug reports, tool requests, or partnerships.`,
  path: "/contact",
  keywords: ["contact claytools", "rahul pal", "tool request", "feedback"],
});

export default function ContactPage() {
  return <ContactClient />;
}
