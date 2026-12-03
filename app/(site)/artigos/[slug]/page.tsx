import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleView, FALLBACK_THEME, findArea, isReviewed, pickRelated } from "@/components/articles/ArticleView";
import { readingMinutes } from "@/components/articles/reading";
import { getArticle, getArticleSummaries, getAreas, type Article } from "@/lib/content";
import { buildMetadata } from "@/lib/seo/metadata";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const articles = await getArticleSummaries();
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const [article, areas] = await Promise.all([getArticle(slug), getAreas()]);
  if (!article) return { title: "Artigo indisponível", robots: { index: false, follow: true } };
  const area = findArea(article, areas);
  const reviewed = isReviewed(article);
  const description = article.metaDescription ?? article.excerpt;
  return buildMetadata({
    title: article.seoTitle ?? `${article.title} | Dra. Marcela Verbena`,
    description,
    path: `/artigos/${article.slug}`,
    ogTitle: article.title,
    ogDescription: description,
    type: "article",
    // Como no original, datas só são expostas quando o artigo foi revisado.
    publishedTime: reviewed ? article.datePublished : null,
    modifiedTime: reviewed ? article.dateModified : null,
    section: area?.title ?? FALLBACK_THEME,
    image: article.ogImage
      ? { ...article.ogImage, alt: article.ogImage.alt ?? article.title }
      : undefined,
    noindex: article.noindex,
  });
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const [article, summaries, areas] = await Promise.all([getArticle(slug), getArticleSummaries(), getAreas()]);
  if (!article) notFound();

  const related = pickRelated(article, summaries);
  const relatedFull = await Promise.all(related.map((r) => getArticle(r.slug)));
  const relatedMinutes = new Map(
    relatedFull.filter((a): a is Article => Boolean(a)).map((a) => [a.slug, readingMinutes(a.body)]),
  );
  return <ArticleView article={article} areas={areas} related={related} relatedMinutes={relatedMinutes} />;
}
