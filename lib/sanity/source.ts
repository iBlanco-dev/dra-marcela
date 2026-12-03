import "server-only";
import type { PortableTextBlock } from "@portabletext/types";
import type { Area, Article, ArticleSummary, FaqItem, OgImage, Reference } from "@/lib/content/types";
import { getClient } from "./client";
import { urlFor, type SanityImageSource } from "./image";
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
type RawTopic = { _key?: string | null; heading?: string | null; content?: PortableTextBlock[] | null };
type RawOgImage = { alt?: string | null; asset?: { _ref?: string } | null };
type RawArticle = RawSummary &
  Raw<Omit<Article, keyof ArticleSummary | "faq" | "references" | "ogImage">> & {
    faq?: Raw<FaqItem>[] | null;
    references?: Raw<Reference>[] | null;
    sections?: RawTopic[] | null;
    ogImage?: RawOgImage | null;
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
    noindex: r.noindex === true,
  };
}

/**
 * Tópicos do Studio → corpo em Portable Text, no mesmo formato da fonte local e do
 * original: um bloco `h2` com o título do tópico seguido dos blocos do texto.
 */
function topicsToBody(topics: RawTopic[]): PortableTextBlock[] {
  return topics.flatMap((t, i) => {
    const key = t._key ?? `t${i}`;
    const heading = (t.heading ?? "").trim();
    const head: PortableTextBlock[] = heading
      ? [
          {
            _type: "block",
            _key: `${key}-h2`,
            style: "h2",
            markDefs: [],
            children: [{ _type: "span", _key: `${key}-h2s`, text: heading, marks: [] }],
          },
        ]
      : [];
    return [...head, ...(t.content ?? [])];
  });
}

/** og:image recortada em 1200×630 respeitando o ponto de foco (hotspot) escolhido no Studio. */
function toOgImage(img: RawOgImage | null | undefined): OgImage | null {
  if (!img?.asset?._ref) return null;
  return {
    url: urlFor(img as SanityImageSource).width(1200).height(630).fit("crop").url(),
    width: 1200,
    height: 630,
    alt: str(img.alt),
  };
}

export type { RawArticle };

export function toArticle(r: RawArticle): Article {
  return {
    ...toSummary(r),
    medicalReviewDate: str(r.medicalReviewDate),
    areaLinkOverride: str(r.areaLinkOverride),
    seoTitle: str(r.seoTitle),
    metaDescription: str(r.metaDescription),
    seoIntent: str(r.seoIntent),
    medicalConditionName: str(r.medicalConditionName),
    ogImage: toOgImage(r.ogImage),
    body: r.sections?.length ? topicsToBody(r.sections) : ((r.body ?? []) as PortableTextBlock[]),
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

/**
 * Sem cache de fetch do Next: quem guarda o resultado é o 'use cache' + cacheTag de
 * lib/content/index.ts (invalidado pelo webhook). Com o cache de fetch ligado, as respostas
 * ficavam em .next/cache/fetch-cache e eram reaproveitadas no build seguinte — um deploy novo
 * podia sair com conteúdo antigo (ex.: artigo já excluído no Studio continuava no site).
 */
const NO_FETCH_CACHE = { cache: "no-store" } as const;

export const sanitySource = {
  async getAreas(): Promise<Area[]> {
    const rows = await getClient().fetch<RawArea[]>(areasQuery, {}, NO_FETCH_CACHE);
    return (rows ?? []).map(toArea);
  },

  /** Ordem: `order` asc (ordem editorial original); sem `order` → fim, datePublished desc. */
  async getArticleSummaries(): Promise<ArticleSummary[]> {
    const rows = await getClient().fetch<RawSummary[]>(articleSummariesQuery, {}, NO_FETCH_CACHE);
    return (rows ?? []).map(toSummary);
  },

  async getArticle(slug: string): Promise<Article | null> {
    const row = await getClient().fetch<RawArticle | null>(articleBySlugQuery, { slug }, NO_FETCH_CACHE);
    return row ? toArticle(row) : null;
  },
};
