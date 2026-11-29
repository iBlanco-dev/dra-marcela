import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import type { ArticleSummary } from "@/lib/content";
import { AreaPanel } from "@/components/areas/AreaMotif";
import { areaTheme } from "@/components/areas/theme";

/**
 * Card de artigo (redesign). Mantém a API do card original (`article`, `areaTitle`,
 * `headingLevel`, `showCta`); o resto é opcional:
 * - `article.areaSlug` → painel com o tom e o motivo da área (identidade visual por tema).
 * - `minutes` → tempo de leitura.
 * - `index` → numeral editorial vazado sobre o painel.
 * - `visual={false}` → versão só tipográfica (listas densas).
 *
 * Usa container queries: em colunas largas (≥ 42rem) vira layout horizontal automaticamente,
 * então a mesma marcação serve para a grade editorial de ritmo variado.
 */
export function ArticleCard({
  article,
  areaTitle,
  headingLevel = "h3",
  showCta = false,
  minutes,
  index,
  visual = true,
  className = "",
}: {
  article: Pick<ArticleSummary, "slug" | "title" | "excerpt"> & Partial<Pick<ArticleSummary, "areaSlug">>;
  areaTitle?: string | null;
  headingLevel?: "h2" | "h3" | "h4";
  showCta?: boolean;
  minutes?: number | null;
  index?: number;
  visual?: boolean;
  className?: string;
}) {
  const Heading = headingLevel;
  const theme = areaTheme(article.areaSlug);
  const label = areaTitle ?? "Responsividade Biológica™";

  return (
    <div className={`@container h-full ${className}`}>
      <Link
        href={`/artigos/${article.slug}`}
        className={`group article-card flex h-full flex-col gap-5 ${visual ? "@2xl:grid @2xl:grid-cols-[1.15fr_1fr] @2xl:items-center @2xl:gap-10" : "border-t border-border pt-5"}`}
      >
        {visual && (
          <AreaPanel theme={theme} aspect="16/10" className="img-zoom shrink-0 @2xl:aspect-[4/3]!">
            <div className="flex h-full flex-col justify-between p-4">
              <span className="self-start rounded-full bg-bone/85 px-3 py-1 text-[0.62rem] uppercase tracking-[0.2em] text-graphite backdrop-blur-sm">
                {label}
              </span>
              <div className="flex items-end justify-between">
                {index != null ? (
                  <span aria-hidden="true" className="numeral-outline text-6xl leading-none @2xl:text-8xl">
                    {String(index).padStart(2, "0")}
                  </span>
                ) : (
                  <span />
                )}
                <span
                  aria-hidden="true"
                  className="card-arrow"
                >
                  <ArrowUpRight size={16} />
                </span>
              </div>
            </div>
          </AreaPanel>
        )}
        <div className="flex flex-1 flex-col">
          <p className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.65rem]">
            {!visual && <span>{label}</span>}
            {!visual && minutes ? <span aria-hidden="true" className="h-px w-4 bg-gold/60" /> : null}
            {minutes ? (
              <span className="inline-flex items-center gap-1.5">
                <Clock size={12} aria-hidden="true" className="text-gold" />
                {minutes} min de leitura
              </span>
            ) : visual ? (
              <span>Artigo</span>
            ) : null}
          </p>
          <Heading className="mt-3 font-serif text-2xl leading-[1.12] text-foreground text-balance transition-colors group-hover:text-cocoa @md:text-[1.75rem] @2xl:text-4xl">
            <span className="link-grow">{article.title}</span>
          </Heading>
          <p className="mt-3 text-muted-foreground leading-relaxed text-pretty line-clamp-4 @2xl:line-clamp-none">
            {article.excerpt}
          </p>
          {showCta && (
            <span className="mt-auto pt-5 inline-flex items-center gap-2 text-sm text-foreground">
              <span className="gold-underline">Ler artigo</span>
              <ArrowUpRight
                size={14}
                aria-hidden="true"
                className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </span>
          )}
        </div>
      </Link>
    </div>
  );
}
