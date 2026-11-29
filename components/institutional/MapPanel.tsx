import type { ReactNode } from "react";
import { clinic } from "@/lib/site";

/**
 * Mapa (Google Maps embed, lazy) com um cartão grafite sobreposto no desktop.
 * No mobile, o cartão vem logo abaixo do mapa, encavalado.
 */
export function MapPanel({ children, title = "Mapa Relive Med Clinic" }: { children: ReactNode; title?: string }) {
  return (
    <div className="relative">
      <div data-reveal="mask" className="aspect-[4/3] w-full overflow-hidden rounded-sm border border-border bg-sand md:aspect-[16/8]">
        <iframe
          title={title}
          src={clinic.mapEmbedUrl}
          className="h-full w-full grayscale-[0.6] sepia-[0.15] transition-[filter] duration-700 hover:grayscale-0 hover:sepia-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
      <div
        data-reveal="right"
        style={{ ["--d" as string]: "200ms" }}
        className="grain grain-dark relative mx-4 -mt-10 rounded-sm bg-graphite p-8 text-primary-foreground shadow-2xl md:absolute md:bottom-10 md:right-10 md:mx-0 md:mt-0 md:w-[24rem] md:p-10"
      >
        <div className="relative z-[2]">{children}</div>
      </div>
    </div>
  );
}
