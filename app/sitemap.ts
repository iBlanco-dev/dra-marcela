import type { MetadataRoute } from "next";
import { getArticleSummaries, getAreas } from "@/lib/content";
import { absoluteUrl } from "@/lib/site";

/**
 * Sitemap com as mesmas 88 URLs e na mesma ordem do original (migration/source/sitemap.xml):
 * páginas estáticas → áreas → artigos. Sempre no domínio de NEXT_PUBLIC_SITE_URL.
 * O original só declarava `changefreq=weekly`; aqui acrescentamos `lastModified` e `priority`.
 * Revalida junto com o conteúdo (getAreas/getArticleSummaries usam cacheTag "areas"/"articles").
 */

/** Data de "Última atualização" exibida nas páginas legais. */
const LEGAL_UPDATED_AT = new Date("2026-07-27");

type Entry = MetadataRoute.Sitemap[number];

const staticPages: (Omit<Entry, "url"> & { path: string })[] = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/sobre", changeFrequency: "monthly", priority: 0.8 },
  { path: "/abordagem", changeFrequency: "monthly", priority: 0.8 },
  { path: "/responsividade-biologica", changeFrequency: "monthly", priority: 0.8 },
  { path: "/areas-de-atuacao", changeFrequency: "weekly", priority: 0.9 },
  { path: "/artigos", changeFrequency: "weekly", priority: 0.9 },
  { path: "/relive-med-clinic", changeFrequency: "monthly", priority: 0.7 },
  { path: "/agendar", changeFrequency: "monthly", priority: 0.8 },
  { path: "/politica-de-privacidade", changeFrequency: "yearly", priority: 0.3, lastModified: LEGAL_UPDATED_AT },
  { path: "/termos-de-uso", changeFrequency: "yearly", priority: 0.3, lastModified: LEGAL_UPDATED_AT },
  { path: "/aviso-medico", changeFrequency: "yearly", priority: 0.3, lastModified: LEGAL_UPDATED_AT },
];

function toDate(value: string | null | undefined): Date | undefined {
  if (!value) return undefined;
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? undefined : d;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [areas, articles] = await Promise.all([getAreas(), getArticleSummaries()]);

  const articleDates = articles
    .map((a) => toDate(a.dateModified ?? a.datePublished))
    .filter((d): d is Date => Boolean(d));
  const latestArticle = articleDates.length
    ? new Date(Math.max(...articleDates.map((d) => d.getTime())))
    : undefined;

  const latestByArea = new Map<string, Date>();
  for (const a of articles) {
    const d = toDate(a.dateModified ?? a.datePublished);
    if (!a.areaSlug || !d) continue;
    const prev = latestByArea.get(a.areaSlug);
    if (!prev || d > prev) latestByArea.set(a.areaSlug, d);
  }

  const statics: MetadataRoute.Sitemap = staticPages.map(({ path, ...rest }) => ({
    url: absoluteUrl(path),
    ...rest,
    ...(path === "/artigos" && latestArticle ? { lastModified: latestArticle } : {}),
  }));

  const areaEntries: MetadataRoute.Sitemap = areas.map((area) => ({
    url: absoluteUrl(`/areas/${area.slug}`),
    lastModified: latestByArea.get(area.slug),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  // Artigos-pilar (referenciados por `pillarSlug` de outros artigos) recebem prioridade maior.
  const pillarSlugs = new Set(articles.map((a) => a.pillarSlug).filter(Boolean));

  const articleEntries: MetadataRoute.Sitemap = articles
    .filter((article) => !article.noindex)
    .map((article) => ({
      url: absoluteUrl(`/artigos/${article.slug}`),
      lastModified: toDate(article.dateModified ?? article.datePublished),
      changeFrequency: "monthly",
      priority: pillarSlugs.has(article.slug) ? 0.8 : 0.7,
    }));

  return [...statics, ...areaEntries, ...articleEntries];
}
