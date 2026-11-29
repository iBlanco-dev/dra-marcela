import type { Area, ArticleSummary } from "@/lib/content";
import { ArticleCard } from "@/components/articles/ArticleCard";
import { ButtonLink } from "@/components/ui/Button";

/**
 * Os 3 artigos revisados mais recentes (data de atualização/publicação, desempate pela ordem editorial).
 * Reforça a ligação interna home → artigos (objetivo nº 1 da cliente: SEO do blog).
 */
export function pickLatestReviewed(articles: ArticleSummary[], count = 3) {
  return articles
    .map((a, order) => ({ a, order, date: a.dateModified ?? a.datePublished ?? "" }))
    .filter((x) => x.a.medicalReviewStatus === "revisado")
    .sort((x, y) => (x.date === y.date ? x.order - y.order : x.date < y.date ? 1 : -1))
    .slice(0, count)
    .map((x) => x.a);
}

export function BlogSection({
  articles,
  areas,
}: {
  articles: ArticleSummary[];
  areas: Pick<Area, "slug" | "title">[];
}) {
  if (articles.length === 0) return null;
  const areaTitle = (slug: string | null) => areas.find((a) => a.slug === slug)?.title ?? "Saúde e metabolismo";

  return (
    <section aria-labelledby="blog-title" className="container-editorial pt-24 md:pt-32">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <p data-reveal="fade" className="eyebrow">
            Do blog
          </p>
          <h2 id="blog-title" data-reveal style={{ ["--d" as string]: "80ms" }} className="home-title mt-8 text-balance">
            Leituras para compreender o próprio <em>corpo</em>.
          </h2>
          <p data-reveal style={{ ["--d" as string]: "160ms" }} className="mt-6 max-w-xl text-lg font-light leading-relaxed text-cinza">
            Artigos de educação em saúde, com revisão médica, sobre metabolismo, músculo, sono, menopausa e longevidade.
          </p>
        </div>
        <ButtonLink href="/artigos" variant="outline">
          Ver todos os artigos
        </ButtonLink>
      </div>

      <ul data-stagger className="mt-12 grid gap-5 border-t border-border pt-10 md:grid-cols-3">
        {articles.map((a, i) => (
          <li key={a.slug} style={{ ["--i" as string]: i }}>
            <ArticleCard article={a} areaTitle={areaTitle(a.areaSlug)} headingLevel="h3" showCta index={i + 1} />
          </li>
        ))}
      </ul>
    </section>
  );
}
