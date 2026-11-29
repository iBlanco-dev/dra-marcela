import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist, Instrument_Serif } from "next/font/google";
import { RevealObserver } from "@/components/motion/RevealObserver";
import { SITE_URL, site } from "@/lib/site";
import "./globals.css";

// Redesign v2: Bricolage Grotesque (títulos), Geist (texto), Instrument Serif (itálicos de acento).
// Todas variáveis/leves e com subset latin (inclui acentos do pt-BR).
const display = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"], display: "swap" });
const body = Geist({ variable: "--font-body", subsets: ["latin"], display: "swap" });
const accent = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["italic"],
  display: "swap",
});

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
    <html lang={site.lang} className={`${display.variable} ${body.variable} ${accent.variable}`} suppressHydrationWarning>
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
