import "server-only";
import type { PortableTextBlock } from "@portabletext/types";
import type { Area, Article, ArticleSummary, FaqItem, Reference } from "@/lib/content/types";
import { getClient } from "./client";
import { areasQuery, articleBySlugQuery, articleSummariesQuery } from "./queries";

/**
 * Fonte de conteúdo SANITY. Mesmo contrato de lib/content/local.ts (lib/content/types.ts).
 * Só é carregada por lib/content/index.ts quando NEXT_PUBLIC_SANITY_PROJECT_ID existe.
 *
 * O cache fica a cargo de lib/content/index.ts ('use cache' + cacheTag); aqui não há
 * cookies()/headers() nem draft mode: só conteúdo publicado, via API CDN.
 *
 * O Content Lake omite chaves com valor null nas projeções, por isso cada campo opcional
 * é normalizado para `null` abaixo.
 */

type Raw<T> = { [K in keyof T]?: T[K] | null };

type RawSummary = Raw<ArticleSummary> & { medicalReviewStatus?: string | null };
type RawArticle = RawSummary &
  Raw<Omit<Article, keyof ArticleSummary | "faq" | "references">> & {
    faq?: Raw<FaqItem>[] | null;
    references?: Raw<Reference>[] | null;
  };
type RawArea = Raw<Area>;

const str = (v: string | null | undefined): string | null => (v == null || v === "" ? null : v);

function toSummary(r: RawSummary): ArticleSummary {
  return {
    slug: r.slug ?? "",
    title: r.title ?? "",
    excerpt: r.excerpt ?? "",
    areaSlug: str(r.areaSlug),
    cluster: typeof r.cluster === "number" ? r.cluster : null,
    pillarSlug: str(r.pillarSlug),
    datePublished: str(r.datePublished),
    dateModified: str(r.dateModified),
    medicalReviewStatus: r.medicalReviewStatus === "revisado" ? "revisado" : "pendente",
  };
}

function toArticle(r: RawArticle): Article {
  return {
    ...toSummary(r),
    medicalReviewDate: str(r.medicalReviewDate),
    areaLinkOverride: str(r.areaLinkOverride),
    seoTitle: str(r.seoTitle),
    metaDescription: str(r.metaDescription),
    seoIntent: str(r.seoIntent),
    medicalConditionName: str(r.medicalConditionName),
    body: (r.body ?? []) as PortableTextBlock[],
    faq: (r.faq ?? [])
      .filter((f) => f.question && f.answer)
      .map((f) => ({ question: f.question as string, answer: f.answer as string })),
    references: (r.references ?? [])
      .filter((ref) => ref.label)
      // Igual à fonte local: sem link → sem a chave `url`.
      .map((ref) => (str(ref.url) ? { label: ref.label as string, url: ref.url as string } : { label: ref.label as string })),
  };
}

function toArea(r: RawArea, index: number): Area {
  return {
    slug: r.slug ?? "",
    title: r.title ?? "",
    h1: r.h1 ?? r.title ?? "",
    short: r.short ?? "",
    paragraphs: (r.paragraphs ?? []).filter((p): p is string => typeof p === "string" && p.length > 0),
    // Sem `order` → depois das áreas ordenadas, mantendo a ordem alfabética da consulta.
    order: typeof r.order === "number" ? r.order : 1000000 + index,
    showOnHome: r.showOnHome !== false,
    seoTitle: str(r.seoTitle),
    metaDescription: str(r.metaDescription),
  };
}

export const sanitySource = {
  async getAreas(): Promise<Area[]> {
    const rows = await getClient().fetch<RawArea[]>(areasQuery);
    return (rows ?? []).map(toArea);
  },

  /** Ordem: `order` asc (ordem editorial original); sem `order` → fim, datePublished desc. */
  async getArticleSummaries(): Promise<ArticleSummary[]> {
    const rows = await getClient().fetch<RawSummary[]>(articleSummariesQuery);
    return (rows ?? []).map(toSummary);
  },

  async getArticle(slug: string): Promise<Article | null> {
    const row = await getClient().fetch<RawArticle | null>(articleBySlugQuery, { slug });
    return row ? toArticle(row) : null;
  },
};
