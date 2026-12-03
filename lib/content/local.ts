import "server-only";
import type { PortableTextBlock } from "@portabletext/types";
import seed from "@/content/seed/content.json";
import type { Area, Article, ArticleSummary } from "./types";

/**
 * Fonte LOCAL de conteúdo: lê content/seed/content.json (extraído do site original).
 * Usada enquanto o Sanity não está configurado. Converte `sections` para Portable Text
 * no mesmo formato que o script de importação grava no Sanity.
 */

type SeedArticle = (typeof seed.articles)[number] & Record<string, unknown>;

const HOME_HIDDEN_AREAS = new Set(["saude-intestinal-e-inflamacao"]);

let keySeq = 0;
const k = () => `k${(keySeq++).toString(36)}`;

export function sectionsToPortableText(sections: { heading: string; body: string[] }[]): PortableTextBlock[] {
  const blocks: PortableTextBlock[] = [];
  for (const s of sections ?? []) {
    blocks.push({
      _type: "block",
      _key: k(),
      style: "h2",
      markDefs: [],
      children: [{ _type: "span", _key: k(), text: s.heading, marks: [] }],
    });
    for (const p of s.body ?? []) {
      blocks.push({
        _type: "block",
        _key: k(),
        style: "normal",
        markDefs: [],
        children: [{ _type: "span", _key: k(), text: p, marks: [] }],
      });
    }
  }
  return blocks;
}

function toSummary(a: SeedArticle): ArticleSummary {
  return {
    slug: a.slug,
    title: a.title,
    excerpt: a.excerpt,
    areaSlug: (a.areaSlug as string | null) ?? null,
    cluster: (a.cluster as number | null) ?? null,
    pillarSlug: (a.pillarSlug as string | null) ?? null,
    datePublished: (a.datePublished as string | undefined) ?? null,
    dateModified: (a.dateModified as string | undefined) ?? null,
    medicalReviewStatus: a.medicalReviewStatus === "revisado" ? "revisado" : "pendente",
    noindex: false,
  };
}

function toArticle(a: SeedArticle): Article {
  return {
    ...toSummary(a),
    medicalReviewDate: (a.medicalReviewDate as string | undefined) ?? null,
    areaLinkOverride: (a.areaLinkOverride as string | undefined) ?? null,
    seoTitle: (a.seoTitle as string | undefined) ?? null,
    metaDescription: (a.metaDescription as string | undefined) ?? null,
    seoIntent: (a.seoIntent as string | undefined) ?? null,
    medicalConditionName: (a.medicalConditionName as string | undefined) ?? null,
    ogImage: null,
    body: sectionsToPortableText(a.sections as { heading: string; body: string[] }[]),
    faq: (a.faq as Article["faq"] | undefined) ?? [],
    references: (a.references as Article["references"] | undefined) ?? [],
  };
}

const articles = (seed.articles as SeedArticle[]).map(toArticle);

export const local = {
  async getAreas(): Promise<Area[]> {
    return seed.areas.map((a, i) => ({
      ...a,
      order: i,
      showOnHome: !HOME_HIDDEN_AREAS.has(a.slug),
      seoTitle: null,
      metaDescription: null,
    }));
  },
  async getArticleSummaries(): Promise<ArticleSummary[]> {
    return articles.map(({ slug, title, excerpt, areaSlug, cluster, pillarSlug, datePublished, dateModified, medicalReviewStatus, noindex }) => ({
      slug,
      title,
      excerpt,
      areaSlug,
      cluster,
      pillarSlug,
      datePublished,
      dateModified,
      medicalReviewStatus,
      noindex,
    }));
  },
  async getArticle(slug: string): Promise<Article | null> {
    return articles.find((a) => a.slug === slug) ?? null;
  },
};
