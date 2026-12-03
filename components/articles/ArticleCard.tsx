import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import type { ArticleSummary } from "@/lib/content";
import { AreaPanel } from "@/components/areas/AreaMotif";
import { areaTheme, TONE_INK } from "@/components/areas/theme";

/**
 * Card de artigo (redesign v2). API compatível com a v1 (`article`, `areaTitle`, `headingLevel`,
 * `showCta`, `minutes`, `index`, `visual`, `className`) — usado também pela home.
 *
 * - `variant="soft"` (padrão): card claro arredondado com "capa" no tom + composição da área.
 * - `variant="tone"`: o card inteiro no tom da área (para tiles de destaque em bento grids).
 * - `visual` (padrão `false`): capa no tom da área. Desligada em todo o site: os posts não têm
 *   imagem própria e a capa era só um placeholder.
 *
 * Container queries: em células largas (≥ 42rem) a capa vai para a esquerda e o título cresce,
 * então a mesma marcação serve para todos os tamanhos do bento. Marcação enxuta: /artigos tem 64.
 */
export function ArticleCard({
  article,
  areaTitle,
  headingLevel = "h3",
  showCta = false,
  minutes,
  index,
  visual = false,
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
  variant?: "soft" | "tone";
  className?: string;
}) {
  const Heading = headingLevel;
  const theme = areaTheme(article.areaSlug);
  const label = areaTitle ?? "Responsividade Biológica™";
  const tone = variant === "tone";
  const ink = TONE_INK[theme.tone];

  const body = (
    <div className="flex flex-1 flex-col p-4 pt-5 @md:p-6 @2xl:justify-center @2xl:p-8">
      <p className={`flex flex-wrap items-center gap-2 text-[0.8rem] ${tone ? ink.muted : "text-muted-foreground"}`}>
        {(!visual || tone) && (
          <span className={tone ? (ink.dark ? "tag tag-dark" : "tag glass text-forest") : "tag"}>{label}</span>
        )}
        {minutes ? (
          <span className="inline-flex items-center gap-1.5">
            <Clock size={13} aria-hidden="true" />
            {minutes} min de leitura
          </span>
        ) : null}
      </p>
      <Heading className="mt-3 text-[1.4rem] leading-[1.12] text-balance @md:text-[1.6rem] @2xl:text-[2.2rem] @4xl:text-[2.6rem]">
        {article.title}
      </Heading>
      <p className={`mt-3 line-clamp-3 leading-relaxed text-pretty @2xl:line-clamp-4 ${tone ? ink.muted : "text-muted-foreground"}`}>
        {article.excerpt}
      </p>
      <div className="mt-auto flex items-center justify-between gap-4 pt-6">
        <span className="text-sm font-medium">{showCta ? "Ler artigo" : ""}</span>
        <span aria-hidden="true" className="arrow-dot shrink-0">
          <ArrowUpRight size={18} />
        </span>
      </div>
    </div>
  );

  if (tone) {
    return (
      <div className={`@container h-full ${className}`}>
        <Link href={`/artigos/${article.slug}`} className="group lift block h-full rounded-[1.75rem]">
          <AreaPanel theme={theme} aspect={null} className="flex h-full min-h-[22rem] flex-col" motifClassName="opacity-60 [mask-image:linear-gradient(to_bottom,#000_25%,transparent_65%)]">
            <div className="flex h-full flex-col">{body}</div>
          </AreaPanel>
        </Link>
      </div>
    );
  }

  return (
    <div className={`@container h-full ${className}`}>
      <Link
        href={`/artigos/${article.slug}`}
        className={`group card-soft lift flex h-full flex-col overflow-hidden text-forest ${visual ? "p-2 @2xl:grid @2xl:grid-cols-[1fr_1.1fr] @2xl:items-stretch" : ""}`}
      >
        {visual && (
          <AreaPanel
            theme={theme}
            aspect={null}
            frameClassName="rounded-[1.4rem]"
            className="aspect-[16/10] shrink-0 @2xl:aspect-auto @2xl:min-h-[18rem]"
          >
            <div className="flex h-full items-start justify-between gap-3 p-3">
              <span className="tag glass min-w-0 max-w-[85%] text-forest">
                <span className="truncate">{label}</span>
              </span>
              {index != null && (
                <span aria-hidden="true" className="tag glass tabular-nums text-forest">
                  {String(index).padStart(2, "0")}
                </span>
              )}
            </div>
          </AreaPanel>
        )}
        {body}
      </Link>
    </div>
  );
}
