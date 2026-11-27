"use client";

import { Fragment, useMemo, useState, type ReactNode } from "react";
import { normalizeSearch } from "./search";

/**
 * Busca client-side da listagem /artigos (réplica de artigos.index-*.js).
 * Os cards chegam já renderizados pelo servidor (`card`), então o HTML inicial
 * contém a lista completa (SEO); a busca só filtra quais são exibidos.
 *
 * Regra original: normaliza (NFD, sem acentos, minúsculas) e exige que TODAS as
 * palavras da busca estejam no "haystack" (título, resumo, seoIntent, seoTitle,
 * metaDescription, medicalConditionName).
 */

export type LibraryItem = { slug: string; haystack: string; card: ReactNode };

export function ArticleLibrary({ items }: { items: LibraryItem[] }) {
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    const q = normalizeSearch(query.trim());
    if (!q) return items;
    const terms = q.split(/\s+/);
    return items.filter((it) => terms.every((t) => it.haystack.includes(t)));
  }, [items, query]);

  return (
    <>
      <section className="container-editorial">
        <label htmlFor="busca-artigos" className="eyebrow">
          Buscar na biblioteca
        </label>
        <input
          id="busca-artigos"
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar por tema, sintoma ou palavra-chave…"
          className="mt-3 w-full max-w-xl rounded-sm border border-border bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-gold"
        />
        <p className="mt-2 text-sm text-muted-foreground" aria-live="polite">
          {visible.length} {visible.length === 1 ? "artigo encontrado" : "artigos encontrados"}
        </p>
      </section>
      <section className="container-editorial mt-12">
        <p className="eyebrow">Biblioteca da Responsividade Biológica™</p>
        {visible.length > 0 ? (
          <div className="mt-6 grid md:grid-cols-2 gap-x-12 gap-y-10">
            {visible.map((it) => (
              <Fragment key={it.slug}>{it.card}</Fragment>
            ))}
          </div>
        ) : (
          <p className="mt-6 text-muted-foreground">
            Nenhum artigo encontrado para “{query}”. Tente outra palavra-chave.
          </p>
        )}
      </section>
    </>
  );
}
