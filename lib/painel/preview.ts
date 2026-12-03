import "server-only";
import type { Article } from "@/lib/content/types";
import { articleByIdQuery } from "@/lib/sanity/queries";
import { toArticle, type RawArticle } from "@/lib/sanity/source";
import { NO_STORE, writeClient } from "@/lib/sanity/write-client";
import { assertPostId } from "./posts";

/**
 * Artigo para a prévia do painel: o RASCUNHO (se houver) por cima do publicado, já no formato
 * do site (lib/content/types.ts), para ser renderizado por components/articles/ArticleView.
 */
export async function getPreviewArticle(id: string): Promise<Article | null> {
  const row = await writeClient()
    .withConfig({ perspective: "drafts" })
    .fetch<RawArticle | null>(articleByIdQuery, { id: assertPostId(id) }, NO_STORE);
  if (!row) return null;
  const article = toArticle(row);
  return { ...article, slug: article.slug || "previa", title: article.title || "Sem título" };
}
