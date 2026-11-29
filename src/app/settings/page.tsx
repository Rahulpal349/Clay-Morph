import { buildPageMetadata } from "@/lib/seo";
import { SettingsClient } from "@/components/pages/SettingsClient";

export const metadata = buildPageMetadata({
  title: "Preferences & Settings",
  description:
    "Customize your ClayTools appearance theme, default measurement unit system, and locally stored browser data.",
  path: "/settings",
  noIndex: true,
});

export default function SettingsPage() {
  return <SettingsClient />;
}
