import "server-only";
import { writeClientOrNull } from "@/lib/sanity/write-client";
import { absoluteUrl } from "@/lib/site";
import { articleChecks } from "@/sanity/lib/articleChecks";
import { slugify } from "@/sanity/lib/slugify";
import { parseContent, type Faq, type Reference, type Topic } from "./markdown";

/**
 * Publicação automática de artigos (planilha → site). Usado por app/api/publicar.
 *
 * Recebe os campos de uma linha da planilha, converte o “Conteúdo” em tópicos/FAQ/referências,
 * valida com o MESMO checklist do Studio (sanity/lib/articleChecks.ts) e cria o artigo já
 * PUBLICADO no Sanity, com revisão médica “pendente” (a Dra. marca “Revisado” no painel).
 * Ver docs/PUBLICACAO-AUTOMATICA.md.
 */

export type PublishInput = {
  titulo?: unknown;
  resumo?: unknown;
  area?: unknown;
  conteudo?: unknown;
  slug?: unknown;
  tituloGoogle?: unknown;
  descricaoGoogle?: unknown;
  dataPublicacao?: unknown;
  condicaoMedica?: unknown;
  /** true = só valida e devolve o resultado, sem gravar nada. */
  validarApenas?: unknown;
};

export type PublishResult =
  | {
      status: 200 | 201;
      body: {
        ok: true;
        publicado: boolean;
        slug: string;
        url: string;
        topicos: number;
        perguntas: number;
        referencias: number;
        avisos: string[];
      };
    }
  | { status: 400 | 409 | 422 | 500; body: { ok: false; erros: string[]; avisos?: string[]; url?: string } };

const text = (v: unknown) => (typeof v === "string" ? v.trim() : typeof v === "number" ? String(v) : "");

const normalize = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/\s+/g, " ").trim();

/** Aceita AAAA-MM-DD, DD/MM/AAAA ou data ISO completa. */
function parseDate(v: unknown): string | null | undefined {
  const s = text(v);
  if (!s) return undefined;
  let m = s.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (m) return `${m[1]}-${m[2]}-${m[3]}`;
  m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (m) return `${m[3]}-${m[2].padStart(2, "0")}-${m[1].padStart(2, "0")}`;
  return null;
}

function todaySaoPaulo() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Sao_Paulo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

/**
 * Checagens do Studio que não entram aqui: as de revisão/data não se aplicam (sempre “pendente”
 * e data preenchida), e as demais já viram mensagens próprias e mais claras acima.
 */
const IGNORED_CHECKS = new Set([
  "review",
  "date-published",
  "title",
  "slug",
  "excerpt",
  "seo-desc",
  "topics-count",
  "topics-complete",
  "area",
]);

export async function publishArticle(input: PublishInput): Promise<PublishResult> {
  const client = writeClientOrNull();
  if (!client) {
    return {
      status: 500,
      body: { ok: false, erros: ["Servidor sem NEXT_PUBLIC_SANITY_PROJECT_ID ou SANITY_API_WRITE_TOKEN."] },
    };
  }

  const errors: string[] = [];
  const title = text(input.titulo);
  const excerpt = text(input.resumo);
  const areaInput = text(input.area);
  const content = text(input.conteudo);
  const slug = slugify(text(input.slug) || title);
  const seoTitle = text(input.tituloGoogle);
  const metaDescription = text(input.descricaoGoogle);
  const conditionName = text(input.condicaoMedica);
  const date = parseDate(input.dataPublicacao);
  const dryRun = input.validarApenas === true || input.validarApenas === "true";

  if (!title) errors.push("Falta o Título.");
  if (!excerpt) errors.push("Falta o Resumo.");
  if (!content) errors.push("Falta o Conteúdo.");
  if (!slug && title) errors.push("Não foi possível gerar o endereço (slug) a partir do título.");
  if (date === null) errors.push("Data de publicação inválida (use DD/MM/AAAA).");

  // Área: aceita o nome (“Menopausa e saúde da mulher”) ou o endereço (“menopausa-e-saude-da-mulher”).
  const areas = await client.fetch<{ _id: string; title: string; slug: string }[]>(
    `*[_type == "area" && !(_id in path("drafts.**"))]{ _id, title, "slug": slug.current }`,
  );
  let areaId: string | undefined;
  if (areaInput) {
    const wanted = normalize(areaInput);
    const area = areas.find((a) => normalize(a.title) === wanted || a.slug === slugify(areaInput));
    if (area) areaId = area._id;
    else errors.push(`Área “${areaInput}” não encontrada. Use uma destas: ${areas.map((a) => a.title).join("; ")}.`);
  } else {
    errors.push("Falta a Área.");
  }

  const parsed = parseContent(content);
  errors.push(...parsed.errors);

  const doc = {
    _id: `article-${slug}`,
    _type: "article" as const,
    title,
    slug: { _type: "slug" as const, current: slug },
    excerpt,
    sections: parsed.sections as Topic[],
    faq: parsed.faq as Faq[],
    references: parsed.references as Reference[],
    ...(areaId ? { area: { _type: "reference" as const, _ref: areaId } } : {}),
    medicalReviewStatus: "pendente",
    datePublished: date || todaySaoPaulo(),
    ...(seoTitle || metaDescription
      ? {
          seo: {
            _type: "seo" as const,
            ...(seoTitle ? { seoTitle } : {}),
            ...(metaDescription ? { metaDescription } : {}),
          },
        }
      : {}),
    ...(conditionName ? { medicalConditionName: conditionName } : {}),
  };

  // Mesmo checklist do Studio: vermelho bloqueia, amarelo vira aviso.
  const checks = articleChecks(doc).filter((c) => !IGNORED_CHECKS.has(c.id));
  for (const c of checks) {
    if (c.level === "error") errors.push(`Corrigir: ${c.label}${c.hint ? ` — ${c.hint}` : ""}`);
  }
  const warnings = [
    ...parsed.warnings,
    ...checks.filter((c) => c.level === "warning").map((c) => `${c.label}${c.hint ? ` — ${c.hint}` : ""}`),
  ];

  const url = absoluteUrl(`/artigos/${slug}`);
  if (errors.length) return { status: 422, body: { ok: false, erros: errors, avisos: warnings } };

  const existing = await client.fetch<string | null>(
    `*[_type == "article" && (slug.current == $slug || _id in [$id, "drafts." + $id])][0]._id`,
    { slug, id: doc._id },
  );
  if (existing) {
    return {
      status: 409,
      body: {
        ok: false,
        erros: [
          `Já existe um artigo com o endereço /artigos/${slug}. Para publicar outro, mude o título ou preencha a coluna Endereço (slug). Para alterar o existente, edite no painel (/painel).`,
        ],
        url,
      },
    };
  }

  const summary = {
    slug,
    url,
    topicos: doc.sections.length,
    perguntas: doc.faq.length,
    referencias: doc.references.length,
    avisos: warnings,
  };
  if (dryRun) return { status: 200, body: { ok: true, publicado: false, ...summary } };

  // Novo artigo no TOPO da lista (ordem editorial crescente; os importados vão de 0 a 63).
  const minOrder = await client.fetch<number | null>(`math::min(*[_type == "article" && defined(order)].order)`);
  try {
    // `create` falha se o _id já existir (proteção contra envio duplicado simultâneo).
    await client.create({ ...doc, order: (minOrder ?? 0) - 1 });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    if (/already exists/i.test(message)) {
      return { status: 409, body: { ok: false, erros: [`Já existe um artigo com o endereço /artigos/${slug}.`], url } };
    }
    return { status: 500, body: { ok: false, erros: [`Erro ao gravar no Sanity: ${message}`] } };
  }
  return { status: 201, body: { ok: true, publicado: true, ...summary } };
}

