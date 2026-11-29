import { buildPageMetadata } from "@/lib/seo";
import { ContactClient } from "@/components/pages/ContactClient";

export const metadata = buildPageMetadata({
  title: "Contact ClayTools",
  description:
    "Share feedback, report a calculation edge case, or suggest a new calculator or converter for ClayTools.",
  path: "/contact",
  keywords: ["contact claytools", "tool request", "feedback"],
});

export default function ContactPage() {
  return <ContactClient />;
}
