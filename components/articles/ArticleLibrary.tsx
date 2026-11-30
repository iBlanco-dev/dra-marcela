"use client";

import { useMemo, useState, type ReactNode } from "react";
import { Search, X } from "lucide-react";
import { normalizeSearch } from "./search";

/**
 * Biblioteca /artigos (v2): painel escuro com a busca num grande campo de vidro + filtros em pílula,
 * destaque em bento e grade bento de tamanhos variados.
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

/**
 * Ritmo do bento (6 colunas no lg): 4+2 · 2+2+2 · 3+3 · 2+4 → ciclo de 9 cards.
 * No md (6 colunas também) tudo fica em 3+3, exceto os cards largos (6).
 */
const SPANS = [
  "md:col-span-6 lg:col-span-4",
  "md:col-span-3 lg:col-span-2",
  "md:col-span-3 lg:col-span-2",
  "md:col-span-3 lg:col-span-2",
  "md:col-span-3 lg:col-span-2",
  "md:col-span-3 lg:col-span-3",
  "md:col-span-3 lg:col-span-3",
  "md:col-span-3 lg:col-span-2",
  "md:col-span-3 lg:col-span-4",
];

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
  /** Título, lead e números do topo (renderizados no servidor) — ficam dentro do painel escuro. */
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

  const chip = (active: boolean) =>
    `shrink-0 rounded-full px-4 py-2.5 text-sm font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay ${
      active ? "bg-cream text-forest" : "bg-cream/10 text-cream/85 hover:bg-cream/20 hover:text-cream"
    }`;

  const reset = () => {
    setQuery("");
    setArea(null);
  };

  return (
    <>
      <section data-hero-top="" aria-label="Buscar e filtrar artigos" className="panel-bleed bleed-full section-dark relative isolate">
        <div aria-hidden="true" className="orb orb-clay -right-24 -top-32 -z-10 size-[28rem]" />
        <div aria-hidden="true" className="orb orb-sage -bottom-40 -left-24 -z-10 size-[26rem] opacity-40" />
        <div className="container-editorial relative py-14 md:py-20">
          {hero}

          <div className="mt-10 md:mt-14">
            <label htmlFor="busca-artigos" className="sr-only">
              Buscar na biblioteca
            </label>
            <div className="library-search glass-dark relative max-w-3xl rounded-full">
              <Search
                size={22}
                aria-hidden="true"
                className="pointer-events-none absolute left-6 top-1/2 -translate-y-1/2 text-cream/70"
              />
              <input
                id="busca-artigos"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar por tema, sintoma ou palavra-chave…"
                className="w-full rounded-full bg-transparent py-5 pl-16 pr-14 text-lg text-cream placeholder:text-cream/55 focus:outline-none md:py-6 md:text-xl"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Limpar busca"
                  className="absolute right-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-cream/10 text-cream hover:bg-cream/20"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {filters.length > 0 && (
            <div
              role="group"
              aria-label="Filtrar por tema"
              className="-mx-5 mt-6 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:overflow-visible md:px-0"
            >
              <button type="button" aria-pressed={area === null} onClick={() => setArea(null)} className={chip(area === null)}>
                Todos <span className="opacity-85">· {items.length}</span>
              </button>
              {filters.map((f) => (
                <button
                  key={f.slug}
                  type="button"
                  aria-pressed={area === f.slug}
                  onClick={() => setArea(area === f.slug ? null : f.slug)}
                  className={chip(area === f.slug)}
                >
                  {f.title} <span className="opacity-85">· {f.count}</span>
                </button>
              ))}
              {noAreaCount > 0 && (
                <button
                  type="button"
                  aria-pressed={area === NO_AREA}
                  onClick={() => setArea(area === NO_AREA ? null : NO_AREA)}
                  className={chip(area === NO_AREA)}
                >
                  Responsividade Biológica™ <span className="opacity-85">· {noAreaCount}</span>
                </button>
              )}
            </div>
          )}
        </div>
      </section>

      {pristine && featured}

      <section aria-label="Biblioteca da Responsividade Biológica™" className="container-editorial mt-14 md:mt-20">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="tag tag-dot">Biblioteca da Responsividade Biológica™</p>
          <p className="text-sm text-muted-foreground" aria-live="polite">
            {visible.length} {visible.length === 1 ? "artigo encontrado" : "artigos encontrados"}
          </p>
        </div>
        {grid.length > 0 ? (
          <ul className="bento mt-8">
            {grid.map((it, i) => (
              <li key={it.slug} className={`${SPANS[i % SPANS.length]} library-item`}>
                {it.card}
              </li>
            ))}
          </ul>
        ) : (
          <div className="card-sage mt-8 p-10 text-center md:p-16">
            <p className="display-md text-forest">Nenhum artigo encontrado{query ? ` para “${query}”` : " neste tema"}.</p>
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
