/**
 * Modelo de um artigo como o PAINEL o edita (formulário), e a conversão de/para o documento
 * `article` do Sanity. Sem dependências de servidor: usado no editor (cliente) e nas ações.
 *
 * Campos do documento que o painel não edita (cluster, pilar, ordem, revisor…) são preservados:
 * o rascunho é criado a partir do publicado e só os campos abaixo são alterados.
 */
import type { ArticleDoc } from "@/sanity/lib/articleChecks";

export type Span = { _type: "span"; _key: string; text: string; marks?: string[] };
export type LinkDef = { _type: "link"; _key: string; href: string };
export type TextBlock = {
  _type: "block";
  _key: string;
  style?: string;
  listItem?: string;
  level?: number;
  markDefs?: LinkDef[];
  children: Span[];
};
export type ImageBlock = {
  _type: "image";
  _key: string;
  asset?: { _type: "reference"; _ref: string };
  alt?: string;
  caption?: string;
};
export type ContentBlock = TextBlock | ImageBlock;

export type Topic = { _type: "articleSection"; _key: string; heading: string; content: ContentBlock[] };
export type FaqItem = { _type: "faqItem"; _key: string; question: string; answer: string };
export type RefItem = { _type: "referenceItem"; _key: string; label: string; url: string };

export type EditableArticle = {
  title: string;
  slug: string;
  excerpt: string;
  sections: Topic[];
  faq: FaqItem[];
  references: RefItem[];
  areaId: string;
  medicalReviewStatus: "pendente" | "revisado";
  medicalReviewDate: string;
  datePublished: string;
  medicalConditionName: string;
  seoTitle: string;
  metaDescription: string;
  noindex: boolean;
  ogImage: { assetId: string; alt: string } | null;
};

/** Documento do Sanity como o painel lê (parcial). */
export type RawArticleDoc = {
  _id: string;
  _rev?: string;
  _updatedAt?: string;
  title?: string;
  slug?: { current?: string };
  excerpt?: string;
  sections?: Partial<Topic>[];
  faq?: Partial<FaqItem>[];
  references?: Partial<RefItem>[];
  area?: { _ref?: string };
  medicalReviewStatus?: string;
  medicalReviewDate?: string;
  datePublished?: string;
  medicalConditionName?: string;
  seo?: {
    seoTitle?: string;
    metaDescription?: string;
    noindex?: boolean;
    ogImage?: { asset?: { _ref?: string }; alt?: string };
  };
  [key: string]: unknown;
};

export function randomKey(): string {
  const bytes = new Uint8Array(6);
  crypto.getRandomValues(bytes);
  return [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export function emptyTopic(heading = ""): Topic {
  return {
    _type: "articleSection",
    _key: randomKey(),
    heading,
    content: [{ _type: "block", _key: randomKey(), style: "normal", markDefs: [], children: [{ _type: "span", _key: randomKey(), text: "", marks: [] }] }],
  };
}

const s = (v: unknown) => (typeof v === "string" ? v : "");

export function fromDoc(doc: RawArticleDoc): EditableArticle {
  return {
    title: s(doc.title),
    slug: s(doc.slug?.current),
    excerpt: s(doc.excerpt),
    sections: (doc.sections ?? []).map((t) => ({
      _type: "articleSection",
      _key: t._key || randomKey(),
      heading: s(t.heading),
      content: (t.content ?? []) as ContentBlock[],
    })),
    faq: (doc.faq ?? []).map((f) => ({
      _type: "faqItem",
      _key: f._key || randomKey(),
      question: s(f.question),
      answer: s(f.answer),
    })),
    references: (doc.references ?? []).map((r) => ({
      _type: "referenceItem",
      _key: r._key || randomKey(),
      label: s(r.label),
      url: s(r.url),
    })),
    areaId: s(doc.area?._ref),
    medicalReviewStatus: doc.medicalReviewStatus === "revisado" ? "revisado" : "pendente",
    medicalReviewDate: s(doc.medicalReviewDate),
    datePublished: s(doc.datePublished),
    medicalConditionName: s(doc.medicalConditionName),
    seoTitle: s(doc.seo?.seoTitle),
    metaDescription: s(doc.seo?.metaDescription),
    noindex: doc.seo?.noindex === true,
    ogImage: doc.seo?.ogImage?.asset?._ref
      ? { assetId: doc.seo.ogImage.asset._ref, alt: s(doc.seo.ogImage.alt) }
      : null,
  };
}

/**
 * Formulário → campos do documento. `set` grava, `unset` apaga (campos opcionais vazios saem do
 * documento em vez de ficarem como texto vazio).
 */
export function toDocFields(a: EditableArticle): { set: Record<string, unknown>; unset: string[] } {
  const set: Record<string, unknown> = {
    title: a.title.trim(),
    slug: { _type: "slug", current: a.slug.trim() },
    excerpt: a.excerpt.trim(),
    sections: a.sections.map((t) => ({ ...t, heading: t.heading.trim() })),
    faq: a.faq.map((f) => ({ ...f, question: f.question.trim(), answer: f.answer.trim() })),
    references: a.references.map((r) => {
      const url = r.url.trim();
      return url
        ? { _type: "referenceItem", _key: r._key, label: r.label.trim(), url }
        : { _type: "referenceItem", _key: r._key, label: r.label.trim() };
    }),
    medicalReviewStatus: a.medicalReviewStatus,
  };
  const unset: string[] = [];
  const opt = (name: string, value: string | undefined) => {
    if (value && value.trim()) set[name] = value.trim();
    else unset.push(name);
  };
  if (a.areaId) set.area = { _type: "reference", _ref: a.areaId };
  else unset.push("area");
  opt("medicalReviewDate", a.medicalReviewStatus === "revisado" ? a.medicalReviewDate : "");
  opt("datePublished", a.datePublished);
  opt("medicalConditionName", a.medicalConditionName);

  const seo: Record<string, unknown> = { _type: "seo" };
  if (a.seoTitle.trim()) seo.seoTitle = a.seoTitle.trim();
  if (a.metaDescription.trim()) seo.metaDescription = a.metaDescription.trim();
  if (a.noindex) seo.noindex = true;
  if (a.ogImage?.assetId) {
    seo.ogImage = {
      _type: "imageWithAlt",
      asset: { _type: "reference", _ref: a.ogImage.assetId },
      ...(a.ogImage.alt.trim() ? { alt: a.ogImage.alt.trim() } : {}),
    };
  }
  if (Object.keys(seo).length > 1) set.seo = seo;
  else unset.push("seo");
  return { set, unset };
}

/** Formulário → formato aceito pelo checklist (sanity/lib/articleChecks.ts). */
export function toCheckDoc(a: EditableArticle): ArticleDoc {
  return {
    title: a.title,
    slug: { current: a.slug },
    excerpt: a.excerpt,
    sections: a.sections,
    faq: a.faq,
    references: a.references,
    area: a.areaId ? { _ref: a.areaId } : undefined,
    medicalReviewStatus: a.medicalReviewStatus,
    medicalReviewDate: a.medicalReviewDate,
    datePublished: a.datePublished,
    seo: { seoTitle: a.seoTitle, metaDescription: a.metaDescription, noindex: a.noindex },
  };
}

/** URL de uma imagem do Sanity a partir do _ref do asset ("image-<id>-<w>x<h>-<ext>"). */
export function assetUrl(ref: string, projectId: string, dataset: string, width = 1200): string | null {
  const m = ref.match(/^image-([a-zA-Z0-9]+)-(\d+x\d+)-([a-z0-9]+)$/);
  if (!m) return null;
  return `https://cdn.sanity.io/images/${projectId}/${dataset}/${m[1]}-${m[2]}.${m[3]}?w=${width}&auto=format&fit=max`;
}
