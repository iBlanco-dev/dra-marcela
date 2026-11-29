import type { ArticleSummary } from "@/lib/content";
import { ArticleCard } from "@/components/articles/ArticleCard";

/**
 * "Artigos relacionados" da página de área. Regra do original (areas._slug-*.js):
 * todos os artigos com `areaSlug === area.slug`, na ordem do array de artigos, sem limite;
 * seção omitida quando não há nenhum; rótulo no singular quando há só um.
 *
 * Redesign: faixa horizontal com scroll-snap (CSS puro, sem lib). Com até 2 artigos vira
 * grade normal. Todos os links estão no HTML do servidor.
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
    <section id={id} aria-labelledby={`${id}-titulo`} className="mt-28 scroll-mt-28">
      <div className="container-editorial flex flex-wrap items-end justify-between gap-6 border-t border-border pt-10">
        <div>
          <p className="eyebrow">
            {articles.length} {articles.length === 1 ? "texto" : "textos"} no caderno
          </p>
          <h2 id={`${id}-titulo`} className="mt-3 font-serif text-3xl text-foreground md:text-4xl">
            {label}
          </h2>
        </div>
        {strip && (
          <p aria-hidden="true" className="hidden text-xs uppercase tracking-[0.18em] text-muted-foreground md:block">
            Deslize para ver mais →
          </p>
        )}
      </div>
      {strip ? (
        <div className="snap-row mt-10" role="region" aria-label={label} tabIndex={0}>
          <ul className="snap-row__track">
            {articles.map((a) => (
              <li key={a.slug} className="snap-row__item w-[82vw] sm:w-[22rem] lg:w-[24rem]">
                <ArticleCard article={a} areaTitle={areaTitle} minutes={minutes?.get(a.slug)} showCta />
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="container-editorial mt-10 grid gap-x-10 gap-y-12 md:grid-cols-2">
          {articles.map((a) => (
            <ArticleCard key={a.slug} article={a} areaTitle={areaTitle} minutes={minutes?.get(a.slug)} showCta />
          ))}
        </div>
      )}
    </section>
  );
}
