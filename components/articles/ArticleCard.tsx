import Link from "next/link";
import type { ArticleSummary } from "@/lib/content";

/**
 * Réplica do ArticleCard original (migration/source/js/ArticleCard-*.js).
 * `areaTitle` = título da área do artigo; sem área, o original mostra "Responsividade Biológica™".
 */
export function ArticleCard({
  article,
  areaTitle,
  headingLevel = "h3",
  showCta = false,
}: {
  article: Pick<ArticleSummary, "slug" | "title" | "excerpt">;
  areaTitle?: string | null;
  headingLevel?: "h2" | "h3" | "h4";
  showCta?: boolean;
}) {
  const Heading = headingLevel;
  return (
    <Link href={`/artigos/${article.slug}`} className="group border-t border-border pt-5">
      <span className="eyebrow text-[0.65rem]">{areaTitle ?? "Responsividade Biológica™"}</span>
      <Heading className="mt-2 font-serif text-2xl md:text-3xl text-foreground group-hover:text-graphite">
        {article.title}
      </Heading>
      <p className="mt-3 text-muted-foreground">{article.excerpt}</p>
      {showCta && <span className="mt-4 inline-block text-sm text-foreground gold-underline">Ler artigo</span>}
    </Link>
  );
}
