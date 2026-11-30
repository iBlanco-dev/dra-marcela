import type { ReactNode } from "react";

/**
 * Hero das páginas internas (v2 — "clínica de longevidade").
 * CONTRATO (usado por várias páginas — não remover props):
 * - eyebrow (vira uma `.tag`), title (vira o <h1>), lead
 * - aside: conteúdo à direita (foto, ImageSlot, dados) → 2 colunas; fica dentro de um card grande arredondado
 * - variant: "default" (creme com orbes) | "dark" (painel verde-floresta quase sangrando na tela)
 * - children: conteúdo extra abaixo do lead (botões, chips…)
 * Opcionais:
 * - index: vira um pequeno número dentro da tag do eyebrow (ex.: "01")
 * - curve: composição decorativa de anéis à direita quando não há `aside` (padrão: true)
 * - asideCard: envolve o `aside` no card arredondado (padrão: true; use false se o aside já tem moldura própria)
 * - size: "auto" (padrão; títulos longos ficam um degrau menores) | "xl" | "lg"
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
  asideCard = true,
  size = "auto",
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  aside?: ReactNode;
  variant?: "default" | "dark";
  children?: ReactNode;
  index?: string;
  curve?: boolean;
  asideCard?: boolean;
  size?: "auto" | "xl" | "lg";
}) {
  const dark = variant === "dark";
  const longTitle = typeof title === "string" && title.length > 64;
  const displayClass = size === "lg" || (size === "auto" && longTitle) ? "display-lg" : "display-xl";
  const showRings = curve && !aside;

  const content = (
    <>
      {dark ? (
        <>
          <div aria-hidden="true" className="orb orb-clay -right-32 -top-24 h-[30rem] w-[30rem] opacity-40" />
          <div aria-hidden="true" className="orb orb-sage -bottom-40 -left-32 h-[26rem] w-[26rem] opacity-25" />
        </>
      ) : (
        <>
          <div aria-hidden="true" className="orb orb-blush right-[-8rem] top-[-5rem] h-[30rem] w-[30rem] opacity-70" />
          <div aria-hidden="true" className="orb orb-sage left-[-12rem] top-[10rem] h-[26rem] w-[26rem] opacity-40" />
        </>
      )}

      {showRings && (
        <div
          aria-hidden="true"
          className="page-hero__rings intro-fade pointer-events-none absolute right-[-5rem] top-1/2 z-0 hidden -translate-y-1/2 lg:block"
          style={{ ["--d" as string]: "250ms" }}
        >
          <span className="ring page-hero__ring-a absolute inset-0" style={{ ["--p" as string]: 68, ["--w" as string]: "2px" }} />
          <span className="ring page-hero__ring-b absolute inset-[3.25rem]" style={{ ["--p" as string]: 42, ["--w" as string]: "10px" }} />
          <span
            className={`absolute inset-[7.5rem] rounded-full ${dark ? "bg-cream/[0.06]" : "bg-sage-soft/70"}`}
          />
          <span className="page-hero__dot absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-clay" />
        </div>
      )}

      <div
        className={`container-editorial relative z-[2] ${
          dark ? "pt-16 pb-16 md:pt-24 md:pb-24" : "pt-10 pb-14 md:pt-16 md:pb-24"
        }`}
      >
        <div className={aside ? "grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14" : ""}>
          <div className={aside ? "lg:col-span-7" : showRings ? "max-w-5xl lg:max-w-[64%]" : "max-w-5xl"}>
            {(eyebrow || index) && (
              <p className={`tag ${dark ? "tag-dark" : ""} ${index ? "" : "tag-dot"} intro-fade mb-7`}>
                {index && (
                  <span
                    aria-hidden="true"
                    className={`-ml-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[0.68rem] tabular-nums ${
                      dark ? "bg-clay text-cream" : "bg-moss text-cream"
                    }`}
                  >
                    {index}
                  </span>
                )}
                {eyebrow && <span>{eyebrow}</span>}
              </p>
            )}
            <h1 className={`${displayClass} text-balance ${dark ? "text-cream" : "text-forest"}`}>
              <span className="intro-line">
                <span style={{ ["--d" as string]: "60ms" }}>{title}</span>
              </span>
            </h1>
            {lead && (
              <p
                className={`lead mt-7 max-w-2xl text-pretty intro-fade ${dark ? "text-cream/70" : ""}`}
                style={{ ["--d" as string]: "180ms" }}
              >
                {lead}
              </p>
            )}
            {children && (
              <div className="mt-9 intro-fade" style={{ ["--d" as string]: "280ms" }}>
                {children}
              </div>
            )}
          </div>
          {aside && (
            <div className="lg:col-span-5">
              {asideCard ? (
                <div
                  className={`page-hero__aside relative rounded-[2.25rem] p-2.5 md:p-3 ${
                    dark ? "bg-cream/[0.06] ring-1 ring-cream/10" : "bg-sage-soft/80"
                  }`}
                >
                  {aside}
                </div>
              ) : (
                aside
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );

  if (dark) {
    return (
      <section className="page-hero page-hero--dark">
        <div data-hero-top="" className="panel-bleed bleed-full section-dark relative isolate">{content}</div>
      </section>
    );
  }

  return (
    <section data-hero-top="" className="page-hero page-hero--light relative isolate overflow-hidden">
      {content}
    </section>
  );
}
