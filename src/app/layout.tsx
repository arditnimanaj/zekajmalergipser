import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileCallBar } from "@/components/MobileCallBar";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { site } from "@/data/site";
import { businessJsonLd, JsonLd, websiteJsonLd } from "@/lib/seo";

// Archivo (variable: weight + width), Latin subset only, preloaded by Next
// and given a size-matched fallback so text doesn't jump when it loads.
const archivo = localFont({
  src: "../../node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2",
  variable: "--font-archivo",
  weight: "100 900",
  style: "normal",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Zekaj Maler & Gipser | Malerbetrieb in Neckartenzlingen",
    template: "%s | Zekaj Maler & Gipser",
  },
  description:
    "Malerarbeiten, Lackierarbeiten, Gipserarbeiten, Fassadenarbeiten, Trockenbau und Bodenverlegung aus Neckartenzlingen. Über 15 Jahre Erfahrung.",
  applicationName: site.name,
  authors: [{ name: site.owner }],
  formatDetection: { telephone: true, email: true, address: true },
  openGraph: {
    type: "website",
    locale: "de_DE",
    siteName: site.name,
    images: [{ url: "/og/home.jpg", width: 1200, height: 630, type: "image/jpeg" }],
  },
  twitter: { card: "summary_large_image" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export const viewport: Viewport = {
  themeColor: "#f1f1ed",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de" className={archivo.variable}>
      <body className="min-h-dvh flex flex-col antialiased pb-[calc(3.25rem+env(safe-area-inset-bottom))] md:pb-0" suppressHydrationWarning>
        <a
          href="#inhalt"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-graphit focus:text-kalk focus:px-4 focus:py-2"
        >
          Zum Inhalt springen
        </a>
        <MotionProvider>
          <Header />
          <main id="inhalt" className="flex-1">
            {children}
          </main>
          <Footer />
          <MobileCallBar />
        </MotionProvider>
        <JsonLd data={websiteJsonLd} />
        <JsonLd data={businessJsonLd} />
      </body>
    </html>
  );
}
