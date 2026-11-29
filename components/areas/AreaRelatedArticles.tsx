import type { ArticleSummary } from "@/lib/content";
import { ArticleCard } from "@/components/articles/ArticleCard";

/**
 * "Artigos relacionados" da página de área. Regra do original (areas._slug-*.js):
 * todos os artigos com `areaSlug === area.slug`, na ordem do array de artigos, sem limite;
 * seção omitida quando não há nenhum; rótulo no singular quando há só um.
 *
 * v3: grade uniforme de cards Relive (3 colunas) em fundo creme. Todos os links no HTML do servidor.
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

  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="container-editorial mt-24 scroll-mt-24 md:mt-32">
      <div className="border-t border-border pt-14 md:pt-20">
        <p className="eyebrow">
          {articles.length} {articles.length === 1 ? "texto" : "textos"} no caderno
        </p>
        <h2 id={`${id}-titulo`} className="display-lg mt-5 text-carvao">
          {label}
        </h2>
      </div>
      <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((a) => (
          <li key={a.slug}>
            <ArticleCard article={a} areaTitle={areaTitle} minutes={minutes?.get(a.slug)} showCta />
          </li>
        ))}
      </ul>
    </section>
  );
}
