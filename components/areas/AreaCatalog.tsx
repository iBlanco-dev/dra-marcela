"use client";

import { useState, type ReactNode } from "react";

/**
 * Grade filtrável do catálogo /areas-de-atuacao (filtros em pílula como no catálogo Relive).
 * Os cards chegam renderizados pelo servidor — todos os links estão no HTML inicial; o filtro só
 * esconde (`hidden`) os que não pertencem ao eixo escolhido.
 */
export type CatalogItem = { slug: string; group: string; card: ReactNode };
export type CatalogGroup = { id: string; title: string; count: number };

export function AreaCatalog({ items, groups }: { items: CatalogItem[]; groups: CatalogGroup[] }) {
  const [group, setGroup] = useState<string | null>(null);

  const pill = (active: boolean, label: string, count: number, onClick: () => void, key?: string) => (
    <button key={key} type="button" aria-pressed={active} onClick={onClick} className="filter-pill">
      {label}
      <span className="filter-pill__count">{count}</span>
    </button>
  );

  return (
    <>
      <div
        role="group"
        aria-label="Filtrar por eixo"
        className="-mx-5 flex gap-2.5 overflow-x-auto px-5 pb-2 [scrollbar-width:none] md:mx-0 md:flex-wrap md:overflow-visible md:px-0"
      >
        {pill(group === null, "Todas", items.length, () => setGroup(null))}
        {groups.map((g) => pill(group === g.id, g.title, g.count, () => setGroup(group === g.id ? null : g.id), g.id))}
      </div>
      <div className="mt-6 border-t border-border" />
      <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it) => (
          <li key={it.slug} hidden={group !== null && it.group !== group}>
            {it.card}
          </li>
        ))}
      </ul>
    </>
  );
}
