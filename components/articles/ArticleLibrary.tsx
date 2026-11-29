"use client";

import Link from "next/link";
import { Fragment, useMemo, useState, type ReactNode } from "react";
import { ArrowRight, Search, X } from "lucide-react";
import { normalizeSearch } from "./search";

/**
 * Biblioteca /artigos: busca + filtro por tema, client-side.
 * Os cards chegam já renderizados pelo servidor (`card`), então o HTML inicial
 * contém a lista completa (SEO); busca e filtro só escolhem quais são exibidos.
 *
 * Regra de busca original: normaliza (NFD, sem acentos, minúsculas) e exige que TODAS as
 * palavras estejam no "haystack" (título, resumo, seoIntent, seoTitle, metaDescription,
 * medicalConditionName).
 *
 * Redesign: chips de tema, grade editorial com ritmo variado (padrão de 5: 7+5 / 4+4+4 colunas),
 * uma pausa editorial após o 5º card e o artigo em destaque oculto da grade só no estado inicial
 * (ele já aparece no topo da página).
 */

export type LibraryItem = { slug: string; areaSlug: string | null; haystack: string; card: ReactNode };
export type LibraryFilter = { slug: string; title: string; count: number };

/** Valor do filtro para artigos sem área (tema transversal). */
const NO_AREA = "__rb";

const SPANS = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-4", "lg:col-span-4", "lg:col-span-4"];

export function ArticleLibrary({
  items,
  filters = [],
  featuredSlug,
}: {
  items: LibraryItem[];
  filters?: LibraryFilter[];
  featuredSlug?: string;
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

  // No estado inicial o destaque já está no topo da página: não repetir na grade.
  const grid = pristine && featuredSlug ? visible.filter((it) => it.slug !== featuredSlug) : visible;
  const noAreaCount = items.filter((it) => it.areaSlug === null).length;

  const chip = (active: boolean) =>
    `shrink-0 rounded-full border px-4 py-2 text-xs uppercase tracking-[0.14em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
      active
        ? "border-graphite bg-graphite text-bone"
        : "border-border text-muted-foreground hover:border-graphite hover:text-foreground"
    }`;

  return (
    <>
      <section aria-label="Buscar e filtrar artigos" className="container-editorial">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <label htmlFor="busca-artigos" className="eyebrow">
              Buscar na biblioteca
            </label>
            <div className="relative mt-3">
              <Search
                size={16}
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
              <input
                id="busca-artigos"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar por tema, sintoma ou palavra-chave…"
                className="w-full rounded-full border border-border bg-background py-3.5 pl-11 pr-4 text-base text-foreground placeholder:text-muted-foreground focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
              />
            </div>
          </div>
          <p className="text-sm text-muted-foreground lg:col-span-7 lg:text-right" aria-live="polite">
            {visible.length} {visible.length === 1 ? "artigo encontrado" : "artigos encontrados"}
          </p>
        </div>

        {filters.length > 0 && (
          <div
            role="group"
            aria-label="Filtrar por tema"
            className="-mx-6 mt-8 flex gap-2 overflow-x-auto px-6 pb-2 [scrollbar-width:none] md:mx-0 md:flex-wrap md:overflow-visible md:px-0"
          >
            <button type="button" aria-pressed={area === null} onClick={() => setArea(null)} className={chip(area === null)}>
              Todos <span className="opacity-60">· {items.length}</span>
            </button>
            {filters.map((f) => (
              <button
                key={f.slug}
                type="button"
                aria-pressed={area === f.slug}
                onClick={() => setArea(area === f.slug ? null : f.slug)}
                className={chip(area === f.slug)}
              >
                {f.title} <span className="opacity-60">· {f.count}</span>
              </button>
            ))}
            {noAreaCount > 0 && (
              <button
                type="button"
                aria-pressed={area === NO_AREA}
                onClick={() => setArea(area === NO_AREA ? null : NO_AREA)}
                className={chip(area === NO_AREA)}
              >
                Responsividade Biológica™ <span className="opacity-60">· {noAreaCount}</span>
              </button>
            )}
          </div>
        )}
      </section>

      <section aria-label="Biblioteca da Responsividade Biológica™" className="container-editorial mt-14">
        <p className="eyebrow flex items-center gap-3">
          <span aria-hidden="true" className="h-px w-8 bg-gold/60" />
          Biblioteca da Responsividade Biológica™
        </p>
        {grid.length > 0 ? (
          <div className="mt-8 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-12">
            {grid.map((it, i) => (
              <Fragment key={it.slug}>
                <div className={`${i % 5 === 0 ? "md:col-span-2" : ""} ${SPANS[i % 5]} library-item`}>{it.card}</div>
                {pristine && i === 4 && <Interlude />}
              </Fragment>
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-sm border border-dashed border-border p-10 text-center">
            <p className="text-muted-foreground">
              Nenhum artigo encontrado{query ? ` para “${query}”` : " neste tema"}. Tente outra palavra-chave.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setArea(null);
              }}
              className="mt-5 inline-flex items-center gap-2 text-sm text-foreground"
            >
              <X size={14} aria-hidden="true" />
              <span className="gold-underline">Limpar busca e filtros</span>
            </button>
          </div>
        )}
      </section>
    </>
  );
}

/** Pausa editorial entre os cards (só no estado inicial). */
function Interlude() {
  return (
    <aside className="grain grain-dark relative overflow-hidden rounded-sm bg-graphite px-8 py-12 text-primary-foreground md:col-span-2 lg:col-span-12 md:px-14">
      <svg viewBox="0 0 1200 200" aria-hidden="true" fill="none" className="pointer-events-none absolute inset-x-0 bottom-0 w-full opacity-40">
        <path
          d="M0 90 C 160 90, 220 92, 300 120 S 430 186, 520 180 S 650 136, 720 96 S 860 44, 960 62 S 1100 90, 1200 86"
          stroke="var(--champagne)"
          strokeWidth="1.4"
        />
      </svg>
      <div className="relative z-[2] grid gap-6 md:grid-cols-12 md:items-end">
        <p className="font-serif text-2xl leading-snug text-balance md:col-span-8 md:text-4xl">
          Um fio conecta todos os textos: a capacidade do organismo de responder, adaptar-se, recuperar-se e
          encontrar o caminho de volta ao equilíbrio.
        </p>
        <div className="md:col-span-4 md:text-right">
          <Link href="/responsividade-biologica" className="btn btn-ghost-light">
            Entender o conceito
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </aside>
  );
}
