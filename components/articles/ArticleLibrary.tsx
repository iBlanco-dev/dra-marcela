"use client";

import { useMemo, useState, type ReactNode } from "react";
import { Search, X } from "lucide-react";
import { normalizeSearch } from "./search";

/**
 * Biblioteca /artigos (v3 — modelo: catálogo Relive). Hero escuro carvão com o título e a busca;
 * abaixo, em fundo creme, os filtros em pílula contornada (ativo preenchido carvão, caixa alta com
 * contagem), o destaque largo e a grade uniforme de 3 colunas.
 *
 * Os cards chegam já renderizados pelo servidor (`card`), então o HTML inicial contém a lista
 * completa (SEO); busca e filtro só escolhem quais são exibidos. `hero` e `featured` também são
 * Server Components passados como props (o <h1> está no HTML do servidor).
 *
 * Regra de busca original: normaliza (NFD, sem acentos, minúsculas) e exige que TODAS as
 * palavras estejam no "haystack" (título, resumo, seoIntent, seoTitle, metaDescription,
 * medicalConditionName).
 */

export type LibraryItem = { slug: string; areaSlug: string | null; haystack: string; card: ReactNode };
export type LibraryFilter = { slug: string; title: string; count: number };

/** Valor do filtro para artigos sem área (tema transversal). */
const NO_AREA = "__rb";

export function ArticleLibrary({
  items,
  filters = [],
  featuredSlug,
  hero,
  featured,
}: {
  items: LibraryItem[];
  filters?: LibraryFilter[];
  featuredSlug?: string;
  /** Título, lead e números do topo (renderizados no servidor) — ficam dentro do hero escuro. */
  hero?: ReactNode;
  /** Bloco de destaque, exibido só no estado inicial (sem busca/filtro). */
  featured?: ReactNode;
}) {
  const [query, setQuery] = useState("");
  const [area, setArea] = useState<string | null>(null);

  const pristine = !query.trim() && area === null;

  const visible = useMemo(() => {
    const q = normalizeSearch(query.trim());
    const terms = q ? q.split(/\s+/) : [];
    return items.filter((it) => {
      if (area === NO_AREA ? it.areaSlug !== null : area !== null && it.areaSlug !== area) return false;
      return terms.every((t) => it.haystack.includes(t));
    });
  }, [items, query, area]);

  // No estado inicial o destaque já aparece no bloco de destaque: não repetir na grade.
  const grid = pristine && featuredSlug ? visible.filter((it) => it.slug !== featuredSlug) : visible;
  const noAreaCount = items.filter((it) => it.areaSlug === null).length;

  const reset = () => {
    setQuery("");
    setArea(null);
  };

  const pill = (active: boolean, label: ReactNode, count: number, onClick: () => void, key?: string) => (
    <button key={key} type="button" aria-pressed={active} onClick={onClick} className="filter-pill">
      {label}
      <span className="filter-pill__count">{count}</span>
    </button>
  );

  return (
    <>
      <section aria-label="Buscar artigos" className="hero-dark grain grain-dark relative isolate">
        <div className="container-editorial relative z-[2] py-20 text-center md:py-28">
          {hero}

          <div className="mx-auto mt-10 max-w-2xl md:mt-12">
            <label htmlFor="busca-artigos" className="sr-only">
              Buscar na biblioteca
            </label>
            <div className="library-search relative rounded-full">
              <Search
                size={18}
                aria-hidden="true"
                className="pointer-events-none absolute left-6 top-1/2 -translate-y-1/2 text-creme/70"
              />
              <input
                id="busca-artigos"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar por tema, sintoma ou palavra-chave…"
                className="w-full rounded-full bg-transparent py-4 pl-14 pr-14 text-base font-light text-creme placeholder:text-creme/60 focus:outline-none md:py-5 md:text-lg"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Limpar busca"
                  className="absolute right-3 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-full border border-creme/25 text-creme transition-colors hover:bg-creme hover:text-carvao"
                >
                  <X size={15} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Biblioteca da Responsividade Biológica™" className="container-editorial pt-14 md:pt-20">
        <p className="eyebrow">Biblioteca da Responsividade Biológica™</p>

        {filters.length > 0 && (
          <div
            role="group"
            aria-label="Filtrar por tema"
            className="-mx-5 mt-8 flex gap-2.5 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:mx-0 md:flex-wrap md:overflow-visible md:px-0"
          >
            {pill(area === null, "Todos", items.length, () => setArea(null))}
            {filters.map((f) =>
              pill(area === f.slug, f.title, f.count, () => setArea(area === f.slug ? null : f.slug), f.slug),
            )}
            {noAreaCount > 0 &&
              pill(area === NO_AREA, "Responsividade Biológica™", noAreaCount, () =>
                setArea(area === NO_AREA ? null : NO_AREA),
              )}
          </div>
        )}

        <div className="mt-6 flex items-center justify-between gap-4 border-t border-border pt-5">
          <p className="text-sm text-muted-foreground" aria-live="polite">
            {visible.length} {visible.length === 1 ? "artigo encontrado" : "artigos encontrados"}
          </p>
          {!pristine && (
            <button type="button" onClick={reset} className="caps-link">
              <X size={13} aria-hidden="true" />
              Limpar
            </button>
          )}
        </div>

        {pristine && featured}

        {grid.length > 0 ? (
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {grid.map((it) => (
              <li key={it.slug} className="library-item">
                {it.card}
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-8 rounded-2xl border border-border p-10 text-center md:p-16">
            <p className="font-display text-2xl font-semibold text-carvao md:text-3xl">
              Nenhum artigo encontrado{query ? ` para “${query}”` : " neste tema"}.
            </p>
            <p className="mt-3 text-muted-foreground">Tente outra palavra-chave.</p>
            <button type="button" onClick={reset} className="btn btn-primary mt-8">
              <X size={14} aria-hidden="true" />
              Limpar busca e filtros
            </button>
          </div>
        )}
      </section>
    </>
  );
}
