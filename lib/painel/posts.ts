import "server-only";
import { randomUUID } from "node:crypto";
import { NO_STORE, writeClient } from "@/lib/sanity/write-client";
import { articleChecks } from "@/sanity/lib/articleChecks";
import { todayISO } from "@/sanity/lib/dates";
import { slugify } from "@/sanity/lib/slugify";
import { emptyTopic, fromDoc, toCheckDoc, toDocFields, type EditableArticle, type RawArticleDoc } from "./article-model";

/**
 * Posts (artigos) no painel. Mesmo modelo do Sanity/Studio:
 *  - `<id>` é a versão PUBLICADA (a única que o site lê);
 *  - `drafts.<id>` é o RASCUNHO, onde o painel salva automaticamente;
 *  - Publicar copia o rascunho para `<id>` e apaga o rascunho.
 */

export type PostStatus = "draft" | "published" | "changed";
export type PostRow = {
  id: string;
  title: string;
  slug: string;
  status: PostStatus;
  review: "pendente" | "revisado";
  areaId: string | null;
  areaTitle: string | null;
  updatedAt: string;
  datePublished: string | null;
  order: number | null;
};

export type PostForEdit = {
  id: string;
  /** _rev do rascunho (null = não há rascunho). Usado para detectar edição simultânea. */
  draftRev: string | null;
  hasPublished: boolean;
  hasDraft: boolean;
  /** Endereço publicado (travado depois da 1ª publicação). */
  publishedSlug: string | null;
  updatedAt: string | null;
  data: EditableArticle;
};

const ID_RE = /^article-[a-z0-9-]+$/;
const DRAFT = (id: string) => `drafts.${id}`;
const SYSTEM = ["_rev", "_createdAt", "_updatedAt"];

export function assertPostId(id: string): string {
  if (!ID_RE.test(id)) throw new Error("Post inválido.");
  return id;
}

function strip<T extends Record<string, unknown>>(doc: T): T {
  const out = { ...doc };
  for (const k of SYSTEM) delete out[k];
  return out;
}

async function fetchPair(id: string) {
  const docs = await writeClient().fetch<RawArticleDoc[]>(
    `*[_type == "article" && _id in [$id, $draft]]`,
    { id, draft: DRAFT(id) },
    NO_STORE,
  );
  return {
    published: docs.find((d) => d._id === id) ?? null,
    draft: docs.find((d) => d._id === DRAFT(id)) ?? null,
  };
}

export async function listPosts(): Promise<PostRow[]> {
  type Row = {
    _id: string;
    _updatedAt: string;
    title?: string;
    slug?: string;
    medicalReviewStatus?: string;
    areaId?: string;
    areaTitle?: string;
    datePublished?: string;
    order?: number;
  };
  const rows = await writeClient().fetch<Row[]>(
    `*[_type == "article"]{ _id, _updatedAt, title, "slug": slug.current, medicalReviewStatus,
      "areaId": area._ref, "areaTitle": area->title, datePublished, order }`,
    {},
    NO_STORE,
  );
  const byId = new Map<string, { pub?: Row; draft?: Row }>();
  for (const r of rows) {
    const isDraft = r._id.startsWith("drafts.");
    const id = isDraft ? r._id.slice(7) : r._id;
    const entry = byId.get(id) ?? {};
    if (isDraft) entry.draft = r;
    else entry.pub = r;
    byId.set(id, entry);
  }
  return [...byId.entries()].map(([id, { pub, draft }]) => {
    const cur = (draft ?? pub)!;
    return {
      id,
      title: cur.title?.trim() || "Sem título",
      slug: pub?.slug ?? cur.slug ?? "",
      status: pub && draft ? "changed" : pub ? "published" : "draft",
      review: cur.medicalReviewStatus === "revisado" ? "revisado" : "pendente",
      areaId: cur.areaId ?? null,
      areaTitle: cur.areaTitle ?? null,
      updatedAt: cur._updatedAt,
      datePublished: pub?.datePublished ?? cur.datePublished ?? null,
      order: typeof pub?.order === "number" ? pub.order : null,
    } satisfies PostRow;
  });
}

export async function getPostForEdit(id: string): Promise<PostForEdit | null> {
  const { published, draft } = await fetchPair(assertPostId(id));
  const cur = draft ?? published;
  if (!cur) return null;
  const data = fromDoc(cur);
  const publishedSlug = published?.slug?.current ?? null;
  if (publishedSlug) data.slug = publishedSlug;
  return {
    id,
    draftRev: draft?._rev ?? null,
    hasPublished: Boolean(published),
    hasDraft: Boolean(draft),
    publishedSlug,
    updatedAt: cur._updatedAt ?? null,
    data,
  };
}

/** Cria um rascunho vazio e devolve o id. */
export async function createPost(): Promise<string> {
  const id = `article-${randomUUID().replace(/-/g, "").slice(0, 12)}`;
  await writeClient().create({
    _id: DRAFT(id),
    _type: "article",
    title: "",
    medicalReviewStatus: "pendente",
    sections: [emptyTopic("Resposta rápida")],
    faq: [],
    references: [],
  });
  return id;
}

async function slugInUse(slug: string, id: string): Promise<boolean> {
  if (!slug) return false;
  return writeClient().fetch<boolean>(
    `count(*[_type == "article" && slug.current == $slug && !(_id in [$id, $draft])]) > 0`,
    { slug, id, draft: DRAFT(id) },
    NO_STORE,
  );
}

export type SaveResult =
  | { ok: true; rev: string; updatedAt: string; slug: string }
  | { ok: false; conflict: true; error: string }
  | { ok: false; conflict?: false; error: string };

export async function saveDraft(id: string, data: EditableArticle, baseRev: string | null): Promise<SaveResult> {
  assertPostId(id);
  const client = writeClient();
  const { published, draft } = await fetchPair(id);
  if (!published && !draft) return { ok: false, error: "Este post não existe mais (foi excluído?)." };

  // Endereço: travado depois de publicado; antes disso, sempre normalizado.
  const publishedSlug = published?.slug?.current;
  const slug = publishedSlug ?? slugify(data.slug);
  const { set, unset } = toDocFields({ ...data, slug });
  if (!slug) {
    delete set.slug;
    unset.push("slug");
  }

  const conflict = {
    ok: false as const,
    conflict: true as const,
    error: "Este post foi alterado em outro lugar (outra aba ou outra pessoa). Recarregue a página para ver a versão atual.",
  };
  try {
    if (draft) {
      if (baseRev && draft._rev !== baseRev) return conflict;
      const res = await client
        .patch(DRAFT(id))
        .ifRevisionId(draft._rev!)
        .set(set)
        .unset(unset.filter((k) => !(k in set)))
        .commit();
      return { ok: true, rev: res._rev, updatedAt: res._updatedAt, slug };
    }
    if (baseRev) return conflict;
    const base = strip({ ...(published as RawArticleDoc) });
    for (const k of unset) delete base[k];
    const res = await client.create({ ...base, ...set, _id: DRAFT(id), _type: "article" });
    return { ok: true, rev: res._rev, updatedAt: res._updatedAt, slug };
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    if (/revision|already exists|409/i.test(msg)) return conflict;
    return { ok: false, error: `Erro ao salvar: ${msg}` };
  }
}

export type PublishOutcome = { ok: true; slug: string } | { ok: false; errors: string[] };

export async function publishPost(id: string, opts: { toTop?: boolean } = {}): Promise<PublishOutcome> {
  assertPostId(id);
  const client = writeClient();
  const { published, draft } = await fetchPair(id);
  if (!draft) {
    return published
      ? { ok: true, slug: published.slug?.current ?? "" }
      : { ok: false, errors: ["Post não encontrado."] };
  }

  const slug = draft.slug?.current ?? "";
  const errors = articleChecks(toCheckDoc(fromDoc(draft)))
    .filter((c) => c.level === "error")
    .map((c) => (c.hint ? `${c.label} — ${c.hint}` : c.label));
  if (await slugInUse(slug, id)) errors.push(`Já existe outro post com o endereço /artigos/${slug}. Mude o endereço.`);
  if (errors.length) return { ok: false, errors };

  const today = todayISO();
  const doc: RawArticleDoc = { ...strip(draft), _id: id };
  if (!doc.datePublished) doc.datePublished = today;
  if (published && doc.datePublished !== today) doc.dateModified = today;
  if (!published || opts.toTop) {
    const min = await client.fetch<number | null>(
      `math::min(*[_type == "article" && !(_id in path("drafts.**")) && _id != $id && defined(order)].order)`,
      { id },
      NO_STORE,
    );
    doc.order = (min ?? 0) - 1;
  }
  await client.transaction().createOrReplace(doc as RawArticleDoc & { _type: string }).delete(DRAFT(id)).commit();
  return { ok: true, slug };
}

/** Tira do site: o conteúdo volta a ser só rascunho. Devolve o endereço que saiu do ar. */
export async function unpublishPost(id: string): Promise<string | null> {
  assertPostId(id);
  const { published, draft } = await fetchPair(id);
  if (!published) return null;
  const tx = writeClient().transaction();
  if (!draft) tx.create({ ...strip(published), _id: DRAFT(id), _type: "article" });
  await tx.delete(id).commit();
  return published.slug?.current ?? null;
}

/** Descarta as alterações não publicadas (volta à versão do site). */
export async function discardDraft(id: string): Promise<void> {
  assertPostId(id);
  const { published, draft } = await fetchPair(id);
  if (!published) throw new Error("Este post nunca foi publicado: para apagar, use Excluir.");
  if (draft) await writeClient().delete(DRAFT(id));
}

/** Apaga o post (publicado e rascunho). Devolve o endereço que saiu do ar, se estava publicado. */
export async function deletePost(id: string): Promise<string | null> {
  assertPostId(id);
  const { published } = await fetchPair(id);
  await writeClient().transaction().delete(id).delete(DRAFT(id)).commit();
  return published?.slug?.current ?? null;
}

export async function slugAvailable(slug: string, id: string): Promise<boolean> {
  return !(await slugInUse(slugify(slug), assertPostId(id)));
}

/** Imagem enviada pelo painel → asset do Sanity. */
export async function uploadImage(file: File): Promise<{ assetId: string; url: string }> {
  if (!file.type.startsWith("image/")) throw new Error("Envie um arquivo de imagem (JPG, PNG ou WebP).");
  if (file.size > 4 * 1024 * 1024) throw new Error("Imagem grande demais (máx. 4 MB).");
  const buffer = Buffer.from(await file.arrayBuffer());
  const asset = await writeClient().assets.upload("image", buffer, {
    filename: file.name || "imagem.jpg",
    contentType: file.type,
  });
  return { assetId: asset._id, url: asset.url };
}

export type PanelStats = {
  published: number;
  drafts: number;
  changed: number;
  pendingReview: number;
  last30: number;
};

export function statsFrom(posts: PostRow[]): PanelStats {
  const since = new Date(Date.now() - 30 * 86400000).toISOString().slice(0, 10);
  const live = posts.filter((p) => p.status !== "draft");
  return {
    published: live.length,
    drafts: posts.filter((p) => p.status === "draft").length,
    changed: posts.filter((p) => p.status === "changed").length,
    pendingReview: live.filter((p) => p.review === "pendente").length,
    last30: live.filter((p) => (p.datePublished ?? "") >= since).length,
  };
}
