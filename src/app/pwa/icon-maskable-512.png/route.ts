import { createClayIconResponse } from "@/lib/pwa-icon";

export const dynamic = "force-static";

export function GET() {
  return createClayIconResponse({ size: 512, maskable: true });
}
