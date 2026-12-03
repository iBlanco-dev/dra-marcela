import type { ReactNode } from "react";
import { clinic } from "@/lib/site";

/**
 * Mapa (Google Maps embed, lazy) num painel de cantos grandes com cartão de vidro sobreposto.
 * No mobile, o cartão sobe sobre a base do mapa.
 */
export function MapPanel({ children, title = "Mapa Relive Med Clinic" }: { children: ReactNode; title?: string }) {
  return (
    <div data-reveal="scale" className="relative overflow-hidden rounded-[2rem] bg-sage-soft md:rounded-[2.75rem]">
      <iframe
        title={title}
        src={clinic.mapEmbedUrl}
        className="block aspect-[4/5] w-full saturate-[0.55] transition-[filter] duration-700 hover:saturate-100 sm:aspect-[4/3] md:aspect-[16/8]"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
      <div className="glass relative z-[1] bg-paper mx-3 -mt-40 mb-3 rounded-[1.5rem] p-7 text-forest shadow-[0_30px_60px_-30px_rgba(10,30,20,0.5)] md:absolute md:bottom-6 md:left-6 md:m-0 md:w-[25rem] md:p-9">
        {children}
      </div>
    </div>
  );
}
