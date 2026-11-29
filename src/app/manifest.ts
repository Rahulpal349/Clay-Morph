import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/site.config";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: `${SITE_CONFIG.name} — Free Calculators & Converters`,
    short_name: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "any",
    background_color: "#F5F3FF",
    theme_color: "#7C5CFC",
    categories: ["utilities", "productivity", "education", "finance"],
    icons: [
      {
        src: "/icon",
        sizes: "64x64",
        type: "image/png",
      },
      {
        src: "/pwa/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/pwa/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/pwa/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    shortcuts: [
      {
        name: "Explore All Tools",
        short_name: "Explore",
        url: "/search",
        icons: [
          { src: "/pwa/icon-192.png", sizes: "192x192", type: "image/png" },
        ],
      },
      {
        name: "Favorite Tools",
        short_name: "Favorites",
        url: "/favorites",
        icons: [
          { src: "/pwa/icon-192.png", sizes: "192x192", type: "image/png" },
        ],
      },
      {
        name: "Basic Calculator",
        short_name: "Calculator",
        url: "/tools/basic-calculator",
        icons: [
          { src: "/pwa/icon-192.png", sizes: "192x192", type: "image/png" },
        ],
      },
    ],
  };
}
