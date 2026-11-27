import type { Area } from "@/lib/content";

/**
 * Regra de metadados das páginas de área, extraída do <head> original
 * (migration/source/html/areas__<slug>.html):
 *   <title>       = "<título> | Dra. Marcela Verbena"
 *   og/twitter    = "<título> — Dra. Marcela Verbena"
 *   description   = og:description = `area.short`
 *
 * `seoTitle` / `metaDescription` (campos do Sanity) sobrescrevem a regra quando preenchidos.
 */
export function areaSeo(area: Area) {
  const description = area.metaDescription || area.short;
  return {
    title: area.seoTitle || `${area.title} | Dra. Marcela Verbena`,
    ogTitle: area.seoTitle || `${area.title} — Dra. Marcela Verbena`,
    description,
    path: `/areas/${area.slug}`,
  };
}

/** Trilha Início / Áreas de Atuação / <área> (igual ao helper `i(e)` do original). */
export function areaCrumbs(area?: Pick<Area, "title" | "slug">) {
  const base = [
    { name: "Início", path: "/" },
    { name: "Áreas de Atuação", path: "/areas-de-atuacao" },
  ];
  return area ? [...base, { name: area.title, path: `/areas/${area.slug}` }] : base;
}
