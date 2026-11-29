import Image from "next/image";
import type { ReactNode } from "react";

/**
 * Hero das páginas internas (v3 — família Relive, ref. docs/redesign/ref/relive-black-1-hero.jpg).
 * CONTRATO (usado por várias páginas — não remover props):
 * - eyebrow (rótulo "—— TEXTO" em caixa alta espaçada), title (vira o <h1>), lead
 * - aside: conteúdo à direita (foto, ImageSlot, dados) → 2 colunas
 * - variant: "default" e "dark" = hero carvão com vinheta + grão (padrão do site)
 *            "light" = creme com vinheta suave (documentos institucionais)
 * - children: conteúdo extra abaixo do lead (botões, chips…)
 * Opcionais:
 * - index: pequeno número antes do eyebrow (ex.: "01")
 * - curve: mantido por compatibilidade (os anéis decorativos da v2 saíram; não tem efeito)
 * - asideCard: envolve o `aside` numa moldura fina arredondada (padrão: true; false se já tem moldura)
 * - size: "auto" (padrão; títulos longos ficam um degrau menores) | "xl" | "lg"
 * - image: { src, alt } → foto de fundo dessaturada e escurecida (next/image `fill`, preload — é o LCP)
 * - align: "left" | "center" (padrão: "center" quando há `image` e não há `aside`; senão "left")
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
  asideCard = true,
  size = "auto",
  image,
  align,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  aside?: ReactNode;
  variant?: "default" | "dark" | "light";
  children?: ReactNode;
  index?: string;
  curve?: boolean;
  asideCard?: boolean;
  size?: "auto" | "xl" | "lg";
  image?: { src: string; alt: string };
  align?: "left" | "center";
}) {
  const dark = variant !== "light";
  const center = (align ?? (image && !aside ? "center" : "left")) === "center" && !aside;
  const longTitle = typeof title === "string" && title.length > 64;
  const displayClass = size === "lg" || (size === "auto" && longTitle) ? "display-lg" : "display-xl";

  const inner = (
    <div
      className={`container-editorial relative z-[2] ${
        dark
          ? image
            ? "flex min-h-[min(78svh,52rem)] flex-col justify-center py-20 md:py-28"
            : "pt-12 pb-20 md:pt-16 md:pb-28"
          : "pt-10 pb-14 md:pt-14 md:pb-20"
      }`}
    >
      <div className={aside ? "grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16" : ""}>
        <div className={aside ? "lg:col-span-7" : center ? "mx-auto max-w-4xl text-center" : "max-w-5xl"}>
          {(eyebrow || index) && (
            <p
              className={`eyebrow intro-fade mb-8 ${center ? "eyebrow--both justify-center" : ""} ${
                dark ? "text-taupe-claro" : "text-[#5e574e]"
              }`}
            >
              {index && (
                <span aria-hidden="true" className="tabular-nums">
                  {index}
                </span>
              )}
              {index && eyebrow && (
                <span aria-hidden="true" className="-mx-1">
                  ·
                </span>
              )}
              {eyebrow && <span>{eyebrow}</span>}
            </p>
          )}
          <h1 className={`${displayClass} text-balance ${dark ? "text-creme" : "text-carvao"}`}>
            <span className="intro-line">
              <span style={{ ["--d" as string]: "60ms" }}>{title}</span>
            </span>
          </h1>
          {lead && (
            <p
              className={`lead mt-8 max-w-2xl text-pretty intro-fade ${center ? "mx-auto" : ""} ${
                dark ? "text-creme/75" : ""
              }`}
              style={{ ["--d" as string]: "180ms" }}
            >
              {lead}
            </p>
          )}
          {children && (
            <div
              className={`mt-10 intro-fade ${center ? "flex flex-wrap justify-center gap-3" : ""}`}
              style={{ ["--d" as string]: "280ms" }}
            >
              {children}
            </div>
          )}
        </div>
        {aside && (
          <div className="lg:col-span-5">
            {asideCard ? (
              <div
                className={`page-hero__aside relative rounded-[1.25rem] border p-2 md:p-2.5 ${
                  dark ? "border-creme/15 bg-creme/[0.03]" : "border-[#d9cfc2] bg-papel/60"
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
  );

  if (dark) {
    return (
      <section
        data-hero="dark"
        className="page-hero page-hero--dark dark-vignette grain grain-dark relative isolate overflow-hidden bg-carvao text-creme"
      >
        {image && (
          <div className="page-hero__media absolute inset-0 -z-10">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="100vw"
              preload
              fetchPriority="high"
              className="object-cover grayscale-[0.85] brightness-[0.55] contrast-[0.95]"
            />
            <div className="page-hero__shade absolute inset-0" />
          </div>
        )}
        {inner}
      </section>
    );
  }

  return (
    <section className="page-hero page-hero--light light-vignette relative isolate overflow-hidden">{inner}</section>
  );
}
