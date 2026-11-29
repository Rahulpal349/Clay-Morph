import { buildPageMetadata } from "@/lib/seo";
import { FavoritesClient } from "@/components/pages/FavoritesClient";

export const metadata = buildPageMetadata({
  title: "Favorite Tools",
  description:
    "Quickly access your saved favorite calculators, unit converters, and utility tools on ClayTools.",
  path: "/favorites",
  noIndex: true,
});

export default function FavoritesPage() {
  return <FavoritesClient />;
}
