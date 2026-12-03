import type { PortableTextBlock } from "@portabletext/types";

/**
 * Contrato de conteúdo do site. Tanto a fonte local (seed JSON) quanto o Sanity
 * devem devolver exatamente estes formatos. As páginas só conhecem estes tipos.
 */

export type Reference = { label: string; url?: string | null };
export type FaqItem = { question: string; answer: string };

export type Area = {
  slug: string;
  title: string;
  h1: string;
  short: string;
  paragraphs: string[];
  /** Ordem de exibição (índice do array original). */
  order: number;
  /** A área `saude-intestinal-e-inflamacao` existe mas não aparece na home do original. */
  showOnHome: boolean;
  seoTitle?: string | null;
  metaDescription?: string | null;
};

export type ArticleSummary = {
  slug: string;
  title: string;
  excerpt: string;
  areaSlug: string | null;
  cluster: number | null;
  pillarSlug: string | null;
  datePublished: string | null;
  dateModified: string | null;
  medicalReviewStatus: "revisado" | "pendente";
  /** “Esconder do Google” (SEO no Studio): fica fora do sitemap e recebe noindex. */
  noindex: boolean;
};

/** Imagem de compartilhamento (og:image) já recortada em 1200×630. */
export type OgImage = { url: string; width: number; height: number; alt: string | null };

export type Article = ArticleSummary & {
  medicalReviewDate: string | null;
  /** Link de área alternativo exibido no artigo (campo `areaLinkOverride` do original). */
  areaLinkOverride: string | null;
  seoTitle: string | null;
  metaDescription: string | null;
  seoIntent: string | null;
  medicalConditionName: string | null;
  ogImage: OgImage | null;
  /** Corpo em Portable Text. Seções originais viram `h2` + parágrafos. */
  body: PortableTextBlock[];
  faq: FaqItem[];
  references: Reference[];
};
