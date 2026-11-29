import type { ReactNode } from "react";
import { ResponseCurve } from "@/components/ui/ResponseCurve";

/** Citação de destaque em serifa itálica grande, com aspas douradas e a curva de resposta ao fundo. */
export function PullQuote({ children, cite, dark = false }: { children: ReactNode; cite?: ReactNode; dark?: boolean }) {
  return (
    <figure className={`relative overflow-hidden ${dark ? "grain grain-dark bg-graphite text-primary-foreground" : "grain bg-champagne/60"}`}>
      <div className="container-editorial relative z-[2] py-20 md:py-32">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-6 left-2 select-none font-serif text-[12rem] leading-none text-gold/30 md:left-6 md:text-[18rem]"
        >
          &ldquo;
        </span>
        <blockquote className="relative mx-auto max-w-4xl text-center">
          <p data-reveal="blur" className={`font-serif text-3xl italic leading-[1.15] text-balance md:text-6xl ${dark ? "" : "text-foreground"}`}>
            {children}
          </p>
        </blockquote>
        {cite && (
          <figcaption
            data-reveal="fade"
            style={{ ["--d" as string]: "200ms" }}
            className={`eyebrow mt-8 text-center ${dark ? "text-champagne/70" : ""}`}
          >
            {cite}
          </figcaption>
        )}
      </div>
      <ResponseCurve tone={dark ? "light" : "gold"} className="pointer-events-none absolute inset-x-0 bottom-0 w-full opacity-60" />
    </figure>
  );
}
