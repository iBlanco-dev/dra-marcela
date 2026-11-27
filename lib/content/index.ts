import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { local } from "./local";
import type { Area, Article, ArticleSummary } from "./types";

/**
 * Fachada de conteúdo usada pelas páginas. Escolhe a fonte:
 *  - Sanity, quando NEXT_PUBLIC_SANITY_PROJECT_ID estiver definido (ver lib/sanity/source.ts)
 *  - Local (content/seed/content.json), caso contrário.
 *
 * Todas as funções usam 'use cache' + cacheTag, então as páginas são prerenderizadas
 * no build e revalidadas pelo webhook do Sanity (app/api/revalidate) via revalidateTag.
 *
 * Tags: "areas", "articles", "article:<slug>", "area:<slug>".
 */

export type { Area, Article, ArticleSummary } from "./types";

export const sanityEnabled = Boolean(process.env.NEXT_PUBLIC_SANITY_PROJECT_ID);

type Source = {
  getAreas(): Promise<Area[]>;
  getArticleSummaries(): Promise<ArticleSummary[]>;
  getArticle(slug: string): Promise<Article | null>;
};

async function source(): Promise<Source> {
  if (sanityEnabled) {
    const mod = await import("@/lib/sanity/source");
    return mod.sanitySource;
  }
  return local;
}

export async function getAreas(): Promise<Area[]> {
  "use cache";
  cacheLife("max");
  cacheTag("areas");
  const areas = await (await source()).getAreas();
  return [...areas].sort((a, b) => a.order - b.order);
}

export async function getArea(slug: string): Promise<Area | null> {
  "use cache";
  cacheLife("max");
  cacheTag("areas", `area:${slug}`);
  const areas = await getAreas();
  return areas.find((a) => a.slug === slug) ?? null;
}

/** Lista de artigos na ordem original (a ordem do array é a ordem editorial). */
export async function getArticleSummaries(): Promise<ArticleSummary[]> {
  "use cache";
  cacheLife("max");
  cacheTag("articles");
  return (await source()).getArticleSummaries();
}

export async function getArticle(slug: string): Promise<Article | null> {
  "use cache";
  cacheLife("max");
  cacheTag("articles", `article:${slug}`);
  return (await source()).getArticle(slug);
}

export async function getArticlesByArea(areaSlug: string): Promise<ArticleSummary[]> {
  const all = await getArticleSummaries();
  return all.filter((a) => a.areaSlug === areaSlug);
}
