import "server-only";
import { NO_STORE, writeClient } from "@/lib/sanity/write-client";

/** Áreas de atuação no painel. Salvar grava direto na versão publicada (sem rascunho). */

export type EditableArea = {
  title: string;
  h1: string;
  short: string;
  paragraphs: string[];
  order: number | null;
  showOnHome: boolean;
  seoTitle: string;
  metaDescription: string;
};

export type AreaRow = {
  id: string;
  slug: string;
  title: string;
  short: string;
  order: number | null;
  showOnHome: boolean;
  articles: number;
};

const ID_RE = /^area-[a-z0-9-]+$/;

export function assertAreaId(id: string): string {
  if (!ID_RE.test(id)) throw new Error("Área inválida.");
  return id;
}

export async function listAreas(): Promise<AreaRow[]> {
  const rows = await writeClient().fetch<
    { _id: string; slug: string; title?: string; short?: string; order?: number; showOnHome?: boolean; articles: number }[]
  >(
    `*[_type == "area" && !(_id in path("drafts.**"))] | order(coalesce(order, 1000000) asc, title asc){
      _id, "slug": slug.current, title, short, order, showOnHome,
      "articles": count(*[_type == "article" && !(_id in path("drafts.**")) && area._ref == ^._id])
    }`,
    {},
    NO_STORE,
  );
  return rows.map((r) => ({
    id: r._id,
    slug: r.slug,
    title: r.title ?? "",
    short: r.short ?? "",
    order: typeof r.order === "number" ? r.order : null,
    showOnHome: r.showOnHome !== false,
    articles: r.articles,
  }));
}

export async function getAreaForEdit(id: string): Promise<{ id: string; slug: string; data: EditableArea } | null> {
  const r = await writeClient().fetch<{
    _id: string;
    slug?: { current?: string };
    title?: string;
    h1?: string;
    short?: string;
    paragraphs?: string[];
    order?: number;
    showOnHome?: boolean;
    seo?: { seoTitle?: string; metaDescription?: string };
  } | null>(`*[_id == $id][0]`, { id: assertAreaId(id) }, NO_STORE);
  if (!r) return null;
  return {
    id: r._id,
    slug: r.slug?.current ?? "",
    data: {
      title: r.title ?? "",
      h1: r.h1 ?? "",
      short: r.short ?? "",
      paragraphs: (r.paragraphs ?? []).filter((p) => typeof p === "string"),
      order: typeof r.order === "number" ? r.order : null,
      showOnHome: r.showOnHome !== false,
      seoTitle: r.seo?.seoTitle ?? "",
      metaDescription: r.seo?.metaDescription ?? "",
    },
  };
}

export async function saveArea(id: string, data: EditableArea): Promise<{ slug: string }> {
  assertAreaId(id);
  const errors: string[] = [];
  if (!data.title.trim()) errors.push("Preencha o nome da área.");
  if (!data.short.trim()) errors.push("Preencha o resumo.");
  if (errors.length) throw new Error(errors.join(" "));

  const client = writeClient();
  const current = await client.fetch<{ seo?: Record<string, unknown>; slug?: { current?: string } } | null>(
    `*[_id == $id][0]{ seo, slug }`,
    { id },
    NO_STORE,
  );
  if (!current) throw new Error("Área não encontrada.");

  // Preserva campos de SEO que o painel não edita (imagem de compartilhamento, noindex).
  const seo: Record<string, unknown> = { ...(current.seo ?? {}), _type: "seo" };
  for (const [k, v] of [
    ["seoTitle", data.seoTitle],
    ["metaDescription", data.metaDescription],
  ] as const) {
    if (v.trim()) seo[k] = v.trim();
    else delete seo[k];
  }

  const unset: string[] = [];
  const set: Record<string, unknown> = {
    title: data.title.trim(),
    short: data.short.trim(),
    paragraphs: data.paragraphs.map((p) => p.trim()).filter(Boolean),
    showOnHome: data.showOnHome,
    seo,
  };
  if (data.h1.trim()) set.h1 = data.h1.trim();
  else unset.push("h1");
  if (typeof data.order === "number" && Number.isFinite(data.order)) set.order = Math.round(data.order);
  else unset.push("order");

  await client.patch(id).set(set).unset(unset).commit();
  return { slug: current.slug?.current ?? "" };
}

export async function areaOptions(): Promise<{ id: string; title: string }[]> {
  return (await listAreas()).map((a) => ({ id: a.id, title: a.title }));
}
