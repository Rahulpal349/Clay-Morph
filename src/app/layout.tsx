import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SITE_CONFIG } from "@/config/site.config";
import { ClayProvider } from "@/components/providers/ClayProvider";
import { PwaProvider } from "@/components/pwa/PwaProvider";
import { DesktopNavbar } from "@/components/layout/DesktopNavbar";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { Footer } from "@/components/layout/Footer";

const nunito = localFont({
  src: "../../node_modules/@fontsource-variable/nunito/files/nunito-latin-wght-normal.woff2",
  weight: "200 1000",
  variable: "--font-nunito",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  applicationName: SITE_CONFIG.name,
  title: {
    default: `${SITE_CONFIG.name} — Free, Fast Everyday Calculators & Converters`,
    template: `%s`,
  },
  description: SITE_CONFIG.description,
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: SITE_CONFIG.name,
  },
  formatDetection: {
    telephone: false,
  },
  openGraph: {
    title: `${SITE_CONFIG.name} — Free, Fast Everyday Calculators & Converters`,
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F5F3FF" },
    { media: "(prefers-color-scheme: dark)", color: "#131124" },
  ],
};

// Synchronizes saved theme before paint to prevent light/dark flash on reload
const THEME_INIT_SCRIPT = `
  try {
    if (localStorage.getItem('claytools:theme') === 'dark') {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {}
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={nunito.variable}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="antialiased selection:bg-[#7C5CFC]/20 selection:text-[#4F32D6]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-[#7C5CFC] focus:px-4 focus:py-2 focus:text-sm focus:font-extrabold focus:text-white focus:shadow-lg focus:outline-2 focus:outline-offset-2 focus:outline-white"
        >
          Skip to main content
        </a>
        <ClayProvider>
          <PwaProvider>
            <div className="relative flex min-h-screen flex-col">
              <DesktopNavbar />
              <main id="main-content" className="flex-1">
                {children}
              </main>
              <Footer />
              <MobileBottomNav />
            </div>
          </PwaProvider>
        </ClayProvider>
      </body>
    </html>
  );
}
