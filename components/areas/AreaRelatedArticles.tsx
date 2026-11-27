import Link from "next/link";
import type { ArticleSummary } from "@/lib/content";

/**
 * "Artigos relacionados" da página de área. Regra do original (areas._slug-*.js):
 * todos os artigos com `areaSlug === area.slug`, na ordem do array de artigos, sem limite;
 * seção omitida quando não há nenhum; rótulo no singular quando há só um.
 *
 * O card daqui difere do ArticleCard compartilhado (sem eyebrow, h3 sem md:text-3xl,
 * espaçamentos mt-2/mt-3, CTA sempre visível), por isso é local.
 */
export function AreaRelatedArticles({ articles }: { articles: Pick<ArticleSummary, "slug" | "title" | "excerpt">[] }) {
  if (articles.length === 0) return null;
  return (
    <section className="container-editorial mt-24">
      <p className="eyebrow">{articles.length > 1 ? "Artigos relacionados" : "Artigo relacionado"}</p>
      <div className="mt-6 grid md:grid-cols-2 gap-x-12 gap-y-8">
        {articles.map((a) => (
          <Link key={a.slug} href={`/artigos/${a.slug}`} className="group border-t border-border pt-5">
            <h3 className="font-serif text-2xl text-foreground group-hover:text-graphite">{a.title}</h3>
            <p className="mt-2 text-muted-foreground">{a.excerpt}</p>
            <span className="mt-3 inline-block text-sm text-foreground gold-underline">Ler artigo</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
