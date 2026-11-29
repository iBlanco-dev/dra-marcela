"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type Group = { id: string; title: string; count: number };

/**
 * Filtros em pílula do catálogo de áreas (padrão "30 dias, muitos cuidados" da Relive).
 * Os cards vêm prontos do servidor (todo o HTML indexável); o filtro só esconde os que não têm
 * o `data-group` escolhido. Sem JS, todos aparecem e as pílulas ficam inertes.
 */
export function AreasFilter({ total, groups, children }: { total: number; groups: Group[]; children: ReactNode }) {
  const [active, setActive] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    ref.current?.querySelectorAll<HTMLElement>("[data-group]").forEach((el) => {
      el.hidden = active !== null && el.dataset.group !== active;
    });
  }, [active]);

  const pill = (id: string | null, label: string, count: number) => (
    <li key={id ?? "all"}>
      <button
        type="button"
        aria-pressed={active === id}
        onClick={() => setActive(id)}
        className="home-filter"
      >
        {label}
        <span className="opacity-60">{count}</span>
      </button>
    </li>
  );

  return (
    <div ref={ref}>
      <ul aria-label="Filtrar áreas por tema" className="mt-10 flex flex-wrap gap-2 border-b border-border pb-8">
        {pill(null, "Todas", total)}
        {groups.map((g) => pill(g.id, g.title, g.count))}
      </ul>
      <div className="mt-8">{children}</div>
    </div>
  );
}
