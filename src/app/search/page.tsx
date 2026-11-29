import { buildPageMetadata } from "@/lib/seo";
import { TOOLS_REGISTRY } from "@/config/tools.config";
import { SearchClient } from "@/components/pages/SearchClient";

export const metadata = buildPageMetadata({
  title: `Explore All ${TOOLS_REGISTRY.length} Free Tools`,
  description:
    "Search and filter every ClayTools calculator, converter, text helper, generator, and timer instantaneously in your browser.",
  path: "/search",
  keywords: [
    "search calculators",
    "online converters list",
    "free utility tools",
    "claytools directory",
  ],
});

export default function SearchPage() {
  return <SearchClient />;
}
