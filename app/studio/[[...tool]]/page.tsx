import type { Metadata, Viewport } from "next";
import { metadata as studioMetadata, viewport as studioViewport } from "next-sanity/studio";
import { Studio } from "./Studio";

/**
 * Sanity Studio embutido em /studio (fora do grupo (site): sem header/footer).
 * A página não lê params/cookies/headers, então o prerender gera só a casca estática
 * e o Studio monta no navegador. Não exportar dynamic/revalidate (cacheComponents).
 */
export const metadata: Metadata = {
  ...studioMetadata,
  title: "Painel — Dra. Marcela Verbena",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  ...studioViewport,
  interactiveWidget: "resizes-content",
};

export default function StudioPage() {
  return <Studio />;
}
