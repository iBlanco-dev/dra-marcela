import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ArticleSummary } from "@/lib/content";
import { AreaPanel } from "@/components/areas/AreaMotif";
import { areaTheme } from "@/components/areas/theme";

/**
 * Card de artigo (redesign v3 — modelo: cards do catálogo Relive). API compatível com v1/v2
 * (`article`, `areaTitle`, `headingLevel`, `showCta`, `minutes`, `index`, `visual`, `variant`,
 * `className`) — usado também pela home.
 *
 * Estrutura: "visual" no topo (superfície neutra da área + desenho de linha, no lugar da foto) →
 * rótulo em caixa alta (tema) + tag em pílula contornada (tempo de leitura) → título Playfair bold →
 * resumo Jost light → botão carvão largo "Ler artigo →" (`showCta`) ou link discreto.
 *
 * - `variant="wide"` (ou o legado `"tone"`): visual à esquerda e título maior (destaque de /artigos).
 * - `visual={false}`: sem o visual (listas densas).
 * Marcação enxuta: /artigos tem 64 cards.
 */
export function ArticleCard({
  article,
  areaTitle,
  headingLevel = "h3",
  showCta = false,
  minutes,
  index,
  visual = true,
  variant = "soft",
  className = "",
}: {
  article: Pick<ArticleSummary, "slug" | "title" | "excerpt"> & Partial<Pick<ArticleSummary, "areaSlug">>;
  areaTitle?: string | null;
  headingLevel?: "h2" | "h3" | "h4";
  showCta?: boolean;
  minutes?: number | null;
  index?: number;
  visual?: boolean;
  variant?: "soft" | "tone" | "wide";
  className?: string;
}) {
  const Heading = headingLevel;
  const theme = areaTheme(article.areaSlug);
  const label = areaTitle ?? "Responsividade Biológica™";
  const wide = variant === "wide" || variant === "tone";

  return (
    <Link
      href={`/artigos/${article.slug}`}
      className={`rcard group lift flex h-full flex-col overflow-hidden text-carvao ${
        wide && visual ? "md:grid md:grid-cols-[1.05fr_1fr]" : ""
      } ${className}`}
    >
      {visual && (
        <AreaPanel
          theme={theme}
          aspect={null}
          frameClassName="rounded-none"
          className={`img-zoom shrink-0 ${wide ? "aspect-[16/10] md:aspect-auto md:min-h-[24rem]" : "aspect-[16/10]"}`}
        >
          {index != null && (
            <span
              aria-hidden="true"
              className="absolute bottom-3 left-4 font-display text-4xl italic leading-none opacity-80"
            >
              {String(index).padStart(2, "0")}
            </span>
          )}
        </AreaPanel>
      )}
      <div className={`flex flex-1 flex-col p-5 md:p-6 ${wide ? "md:justify-center md:p-10 lg:p-12" : ""}`}>
        <div className="flex items-start justify-between gap-3">
          <p className="caps-label min-w-0 truncate pt-1">{label}</p>
          {minutes ? <span className="pill-outline shrink-0">{minutes} min</span> : null}
        </div>
        <Heading
          className={`mt-4 font-bold leading-[1.15] text-balance ${
            wide ? "text-[1.6rem] md:text-[2.2rem] lg:text-[2.5rem]" : "text-[1.35rem] md:text-[1.45rem]"
          }`}
        >
          {article.title}
        </Heading>
        <p
          className={`mt-3 text-[0.95rem] leading-relaxed text-cinza text-pretty ${
            wide ? "line-clamp-4 md:text-[1.05rem]" : "line-clamp-3"
          }`}
        >
          {article.excerpt}
        </p>
        <div className={`mt-auto pt-6 ${wide ? "md:mt-8" : ""}`}>
          {showCta ? (
            <span className={`rcard__btn ${wide ? "md:w-auto md:px-10" : ""}`}>
              Ler artigo
              <ArrowRight size={14} aria-hidden="true" />
            </span>
          ) : (
            <span className="caps-link">
              Ler artigo
              <ArrowRight size={13} aria-hidden="true" />
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
