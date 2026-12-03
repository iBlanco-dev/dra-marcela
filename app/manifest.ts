import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.shortName,
    description: site.defaultDescription,
    lang: site.lang,
    dir: "ltr",
    start_url: "/",
    scope: "/",
    display: "browser",
    background_color: site.themeColor,
    theme_color: site.themeColor,
    // Monograma da marca (gerado do BrandMark: círculo grafite, “M” Instrument Serif itálico, ponto bronze).
    icons: [
      { src: "/favicon.ico", sizes: "16x16 32x32 48x48", type: "image/x-icon" },
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
