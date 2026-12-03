import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleView, pickRelated } from "@/components/articles/ArticleView";
import { readingMinutes } from "@/components/articles/reading";
import { getArticle, getArticleSummaries, getAreas, type Article } from "@/lib/content";
import { requireUser } from "@/lib/painel/auth";
import { getPreviewArticle } from "@/lib/painel/preview";

export const metadata: Metadata = { title: "Prévia" };

/**
 * Prévia de um post (aberta dentro do editor). Usa o MESMO componente da página pública,
 * com o rascunho atual. Sem header/rodapé do site; links abrem fora da prévia.
 */
export default async function PreviewPage({ params }: PageProps<"/painel/previa/[id]">) {
  await requireUser();
  const { id } = await params;
  if (!/^article-[a-z0-9-]+$/.test(id)) notFound();
  const [article, summaries, areas] = await Promise.all([getPreviewArticle(id), getArticleSummaries(), getAreas()]);
  if (!article) notFound();

  const related = pickRelated(article, summaries);
  const relatedFull = await Promise.all(related.map((r) => getArticle(r.slug)));
  const relatedMinutes = new Map(
    relatedFull.filter((a): a is Article => Boolean(a)).map((a) => [a.slug, readingMinutes(a.body)]),
  );

  return (
    <div className="bg-background">
      <base target="_blank" />
      <ArticleView article={article} areas={areas} related={related} relatedMinutes={relatedMinutes} />
      <div className="h-10" />
    </div>
  );
}
