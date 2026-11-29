import type { ArticleSummary } from "@/lib/content";
import { ArticleCard } from "@/components/articles/ArticleCard";

/**
 * "Artigos relacionados" da página de área. Regra do original (areas._slug-*.js):
 * todos os artigos com `areaSlug === area.slug`, na ordem do array de artigos, sem limite;
 * seção omitida quando não há nenhum; rótulo no singular quando há só um.
 *
 * v2: painel escuro quase sangrando com uma faixa horizontal (`.rail`, scroll-snap em CSS puro).
 * Com até 2 artigos vira grade. Todos os links estão no HTML do servidor.
 */
export function AreaRelatedArticles({
  id = "artigos",
  articles,
  areaTitle,
  minutes,
}: {
  id?: string;
  articles: Pick<ArticleSummary, "slug" | "title" | "excerpt" | "areaSlug">[];
  areaTitle?: string | null;
  minutes?: Map<string, number>;
}) {
  if (articles.length === 0) return null;
  const label = articles.length > 1 ? "Artigos relacionados" : "Artigo relacionado";
  const strip = articles.length > 2;

  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="panel-bleed section-dark relative isolate mt-24 scroll-mt-24 md:mt-32">
      <div aria-hidden="true" className="orb orb-clay -right-24 -top-24 -z-10 size-80 opacity-35" />
      <div className="container-editorial py-16 md:py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="tag tag-dark">
              {articles.length} {articles.length === 1 ? "texto" : "textos"} no caderno
            </p>
            <h2 id={`${id}-titulo`} className="display-lg mt-4">
              {label}
            </h2>
          </div>
          {strip && (
            <p aria-hidden="true" className="hidden text-sm text-cream/60 md:block">
              Deslize para ver mais →
            </p>
          )}
        </div>
        {strip ? (
          <ul className="rail content-rail mt-10" aria-label={label} tabIndex={0}>
            {articles.map((a) => (
              <li key={a.slug}>
                <ArticleCard article={a} areaTitle={areaTitle} minutes={minutes?.get(a.slug)} showCta />
              </li>
            ))}
          </ul>
        ) : (
          <ul className="mt-10 grid gap-4 md:grid-cols-2">
            {articles.map((a) => (
              <li key={a.slug}>
                <ArticleCard article={a} areaTitle={areaTitle} minutes={minutes?.get(a.slug)} showCta />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
