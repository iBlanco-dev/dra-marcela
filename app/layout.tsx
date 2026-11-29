import type { Metadata, Viewport } from "next";
import { Jost, Playfair_Display } from "next/font/google";
import { RevealObserver } from "@/components/motion/RevealObserver";
import { SITE_URL, site } from "@/lib/site";
import "./globals.css";

// Redesign v3 (identidade Relive): Playfair Display nos títulos (romano + itálico) e Jost no texto.
const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});
const jost = Jost({ variable: "--font-jost", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: site.defaultTitle, template: "%s" },
  description: site.defaultDescription,
  applicationName: site.name,
  authors: [{ name: site.name }],
  creator: site.name,
  publisher: site.name,
  formatDetection: { telephone: false },
  verification: { google: site.googleSiteVerification },
  openGraph: {
    siteName: site.name,
    locale: site.locale,
    type: "website",
    // Fallback para páginas sem buildMetadata (ex.: 404).
    images: [{ url: site.defaultOgImage, width: 1200, height: 630, alt: site.name }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: site.themeColor,
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={site.lang} className={`${playfair.variable} ${jost.variable}`} suppressHydrationWarning>
      <head>
        {/* Marca que há JS antes do 1º paint: só então as animações de revelação escondem conteúdo. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        {children}
        <RevealObserver />
      </body>
    </html>
  );
}
