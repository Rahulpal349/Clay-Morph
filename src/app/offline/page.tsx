import { buildPageMetadata } from "@/lib/seo";
import { OfflineClient } from "@/components/pages/OfflineClient";

export const metadata = buildPageMetadata({
  title: "Offline Mode",
  description:
    "ClayTools offline fallback view for cached browser calculators and utilities.",
  path: "/offline",
  noIndex: true,
});

export default function OfflinePage() {
  return <OfflineClient />;
}
