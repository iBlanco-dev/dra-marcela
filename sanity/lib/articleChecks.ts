/**
 * Checklist de publicação de um artigo (usado pelas abas “Checklist” e “Prévia” do Studio).
 * Funções puras sobre o documento como está no editor (rascunho ou publicado).
 *
 * Níveis:
 *  - error   → o artigo fica incompleto ou quebrado no site; corrija antes de publicar.
 *  - warning → publica, mas perde qualidade (SEO, confiança, leitura).
 *  - ok      → tudo certo.
 */
import { META_DESCRIPTION_MAX, SEO_TITLE_MAX, topicText } from "./text";

export type CheckLevel = "ok" | "warning" | "error";
export type Check = { id: string; group: string; label: string; level: CheckLevel; hint?: string };

type Span = { text?: string };
type Block = { _type?: string; style?: string; children?: Span[]; asset?: unknown; alt?: string };
export type Topic = { _key?: string; heading?: string; content?: Block[] };
export type Faq = { _key?: string; question?: string; answer?: string };
export type Ref = { _key?: string; label?: string; url?: string };

export type ArticleDoc = {
  _id?: string;
  title?: string;
  slug?: { current?: string };
  excerpt?: string;
  sections?: Topic[];
  faq?: Faq[];
  references?: Ref[];
  area?: { _ref?: string };
  areaLinkOverride?: string;
  medicalReviewStatus?: string;
  medicalReviewDate?: string;
  datePublished?: string;
  dateModified?: string;
  seo?: { seoTitle?: string; metaDescription?: string; noindex?: boolean };
};

const QUICK_ANSWER = "resposta rapida";
const normalize = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

export function isQuickAnswer(heading?: string) {
  return Boolean(heading && normalize(heading) === QUICK_ANSWER);
}

export function countWords(doc: ArticleDoc): number {
  const text = (doc.sections ?? []).map((t) => `${t.heading ?? ""} ${topicText(t.content)}`).join(" ");
  return text.split(/\s+/).filter(Boolean).length;
}

/** Mesmo cálculo do site (components/articles/reading.ts): ~200 palavras/min. */
export function readingMinutes(doc: ArticleDoc): number {
  return Math.max(1, Math.round(countWords(doc) / 200));
}

const s = (v?: string) => (v ?? "").trim();

export function articleChecks(doc: ArticleDoc): Check[] {
  const out: Check[] = [];
  const add = (group: string, id: string, level: CheckLevel, label: string, hint?: string) =>
    out.push({ group, id, level, label, hint });

  // ---------- Principal ----------
  const G1 = "Principal";
  add(G1, "title", s(doc.title) ? "ok" : "error", "Título preenchido");
  add(
    G1,
    "slug",
    s(doc.slug?.current) ? "ok" : "error",
    "Endereço (slug) gerado",
    "Clique em “Gerar” ao lado do campo Endereço.",
  );
  const excerpt = s(doc.excerpt);
  add(
    G1,
    "excerpt",
    !excerpt ? "error" : excerpt.length < 60 ? "warning" : "ok",
    "Resumo preenchido",
    excerpt && excerpt.length < 60 ? "O resumo está curto: use 1–2 frases (60 a 220 caracteres)." : undefined,
  );

  // ---------- Tópicos ----------
  const G2 = "Tópicos";
  const topics = doc.sections ?? [];
  add(
    G2,
    "topics-count",
    topics.length === 0 ? "error" : topics.length < 3 ? "warning" : "ok",
    `Tópicos: ${topics.length}`,
    topics.length < 3 ? "Artigos completos costumam ter de 4 a 8 tópicos." : undefined,
  );
  const incomplete = topics.filter((t) => !s(t.heading) || !topicText(t.content));
  add(
    G2,
    "topics-complete",
    incomplete.length ? "error" : "ok",
    "Todos os tópicos têm título e texto",
    incomplete.length
      ? `Incompleto(s): ${incomplete.map((t) => `“${s(t.heading) || "sem título"}”`).join(", ")}.`
      : undefined,
  );
  add(
    G2,
    "quick-answer",
    isQuickAnswer(topics[0]?.heading) ? "ok" : "warning",
    "Começa com “Resposta rápida”",
    isQuickAnswer(topics[0]?.heading)
      ? undefined
      : "Opcional, mas recomendado: um resumo de 2–4 frases no primeiro tópico aparece em destaque e ajuda o Google.",
  );
  const images = topics.flatMap((t) => (t.content ?? []).filter((b) => b._type === "image" && b.asset));
  const noAlt = images.filter((b) => !s(b.alt));
  if (images.length) {
    add(
      G2,
      "images-alt",
      noAlt.length ? "error" : "ok",
      `Imagens com texto alternativo (${images.length - noAlt.length}/${images.length})`,
    );
  }
  const words = countWords(doc);
  add(
    G2,
    "length",
    words < 300 ? "warning" : "ok",
    `Tamanho: ${words} palavras (~${readingMinutes(doc)} min de leitura)`,
    words < 300 ? "Textos com menos de 300 palavras raramente ranqueiam bem." : undefined,
  );

  // ---------- Perguntas frequentes ----------
  const G3 = "Perguntas frequentes";
  const faq = doc.faq ?? [];
  add(
    G3,
    "faq-count",
    faq.length === 0 ? "warning" : "ok",
    `Perguntas: ${faq.length}`,
    faq.length === 0 ? "Recomendado: 3 a 6 perguntas reais de pacientes." : undefined,
  );
  const faqIncomplete = faq.filter((f) => !s(f.question) || !s(f.answer));
  if (faq.length) {
    add(G3, "faq-complete", faqIncomplete.length ? "error" : "ok", "Todas as perguntas têm resposta");
  }

  // ---------- Referências ----------
  const G4 = "Referências científicas";
  const refs = doc.references ?? [];
  add(
    G4,
    "refs-count",
    refs.length === 0 ? "warning" : "ok",
    `Referências: ${refs.length}`,
    refs.length === 0 ? "Conteúdo de saúde deve citar fontes (diretrizes, estudos)." : undefined,
  );
  const withoutLink = refs.filter((r) => !s(r.url));
  if (refs.length) {
    add(
      G4,
      "refs-links",
      withoutLink.length ? "warning" : "ok",
      `Referências com link (${refs.length - withoutLink.length}/${refs.length})`,
      withoutLink.length ? "Links para PubMed/DOI aumentam a credibilidade." : undefined,
    );
  }

  // ---------- Organização ----------
  const G5 = "Organização";
  add(
    G5,
    "area",
    doc.area?._ref || s(doc.areaLinkOverride) ? "ok" : "warning",
    "Área de atuação definida",
    doc.area?._ref ? undefined : "Sem área, o artigo não aparece na página de nenhuma área.",
  );

  // ---------- Revisão médica e datas ----------
  const G6 = "Revisão médica e datas";
  const reviewed = doc.medicalReviewStatus === "revisado";
  add(
    G6,
    "review",
    reviewed ? "ok" : "warning",
    reviewed ? "Revisado pela médica" : "Revisão médica pendente",
    reviewed
      ? undefined
      : "Enquanto pendente, o artigo mostra “Conteúdo em revisão editorial e médica.” e não exibe datas (nem as informa ao Google).",
  );
  if (reviewed) {
    add(G6, "review-date", s(doc.medicalReviewDate) ? "ok" : "error", "Data da revisão médica");
  }
  add(
    G6,
    "date-published",
    s(doc.datePublished) ? "ok" : "warning",
    "Data de publicação",
    s(doc.datePublished) ? undefined : "Será preenchida automaticamente com a data de hoje ao publicar.",
  );

  // ---------- SEO ----------
  const G7 = "SEO";
  const seoTitle = s(doc.seo?.seoTitle) || `${s(doc.title)} | Dra. Marcela Verbena`;
  add(
    G7,
    "seo-title",
    seoTitle.length > SEO_TITLE_MAX ? "warning" : "ok",
    `Título no Google: ${seoTitle.length} caracteres`,
    seoTitle.length > SEO_TITLE_MAX
      ? `Acima de ${SEO_TITLE_MAX} o Google corta. Preencha “Título para o Google” (aba SEO) com uma versão mais curta.`
      : undefined,
  );
  const desc = s(doc.seo?.metaDescription) || excerpt;
  add(
    G7,
    "seo-desc",
    !desc ? "error" : desc.length > META_DESCRIPTION_MAX ? "warning" : "ok",
    `Descrição no Google: ${desc.length} caracteres`,
    desc.length > META_DESCRIPTION_MAX
      ? `Acima de ${META_DESCRIPTION_MAX} o Google corta. Preencha “Descrição para o Google” (aba SEO).`
      : undefined,
  );
  if (doc.seo?.noindex) {
    add(G7, "noindex", "warning", "Escondido do Google", "“Esconder do Google” está ativado na aba SEO.");
  }

  return out;
}

export function summarize(checks: Check[]) {
  return {
    errors: checks.filter((c) => c.level === "error").length,
    warnings: checks.filter((c) => c.level === "warning").length,
    ok: checks.filter((c) => c.level === "ok").length,
  };
}
