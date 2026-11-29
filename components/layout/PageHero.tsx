import type { ReactNode } from "react";
import { ResponseCurve } from "@/components/ui/ResponseCurve";

/**
 * Hero das páginas internas.
 * CONTRATO (usado por várias páginas — não remover props):
 * - eyebrow, title (vira o <h1>), lead
 * - aside: conteúdo à direita (foto, ImageSlot, dados) → layout em 2 colunas
 * - variant: "default" (claro) | "dark" (grafite com grão)
 * - children: conteúdo extra abaixo do lead (botões, chips…)
 * Opcionais do redesign:
 * - index: numeral editorial grande e vazado ao fundo (ex.: "01", "404")
 * - curve: curva de resposta decorativa desenhando ao carregar (padrão: true)
 *
 * O <h1> entra com `intro-line` (só transform) — seguro para LCP. Sem `data-reveal` aqui.
 */
export function PageHero({
  eyebrow,
  title,
  lead,
  aside,
  variant = "default",
  children,
  index,
  curve = true,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  aside?: ReactNode;
  variant?: "default" | "dark";
  children?: ReactNode;
  index?: string;
  curve?: boolean;
}) {
  const dark = variant === "dark";
  return (
    <section
      className={`page-hero relative isolate overflow-hidden ${dark ? "grain grain-dark bg-graphite text-primary-foreground" : ""}`}
    >
      {index && (
        <span
          aria-hidden="true"
          className={`page-hero__index intro-fade pointer-events-none absolute -top-4 right-4 z-0 select-none font-serif leading-none md:right-10 ${
            dark ? "numeral-outline opacity-60" : "numeral-outline"
          }`}
          style={{ ["--d" as string]: "250ms" }}
        >
          {index}
        </span>
      )}
      {curve && !aside && (
        <ResponseCurve
          mode="load"
          tone={dark ? "light" : "gold"}
          className="page-hero__curve pointer-events-none absolute bottom-6 right-0 z-0 hidden w-[58%] max-w-[760px] md:block"
        />
      )}

      <div className="container-editorial relative z-[2] pt-16 pb-14 md:pt-24 md:pb-20">
        <div className={aside ? "grid gap-12 lg:grid-cols-12 lg:items-end" : ""}>
          <div className={aside ? "lg:col-span-7" : ""}>
            {eyebrow && (
              <p className={`eyebrow mb-6 flex items-center gap-3 intro-fade ${dark ? "text-champagne/70" : ""}`}>
                <span aria-hidden="true" className={`h-px w-8 shrink-0 ${dark ? "bg-champagne/40" : "bg-gold/60"}`} />
                <span>{eyebrow}</span>
              </p>
            )}
            <h1 className="font-serif text-4xl md:text-6xl leading-[1.05] max-w-4xl text-balance">
              <span className="intro-line">
                <span style={{ ["--d" as string]: "60ms" }}>{title}</span>
              </span>
            </h1>
            {lead && (
              <p
                className={`mt-6 max-w-2xl text-lg leading-relaxed text-pretty intro-fade ${dark ? "text-primary-foreground/70" : "text-muted-foreground"}`}
                style={{ ["--d" as string]: "180ms" }}
              >
                {lead}
              </p>
            )}
            {children && (
              <div className="mt-8 intro-fade" style={{ ["--d" as string]: "280ms" }}>
                {children}
              </div>
            )}
          </div>
          {aside && <div className="lg:col-span-5">{aside}</div>}
        </div>
        <div
          aria-hidden="true"
          className={`rule-draw mt-12 h-px ${dark ? "bg-champagne/20" : "hairline"}`}
          style={{ ["--d" as string]: "300ms" }}
        />
      </div>
    </section>
  );
}
