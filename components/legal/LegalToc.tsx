"use client";

import { useEffect, useState } from "react";

export type TocItem = { id: string; num: string; label: string };

/**
 * Sumário fixo (desktop) dos documentos institucionais. Destaca a seção em leitura.
 * Sem JS continua sendo uma lista de âncoras normal.
 */
export function LegalToc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const targets = items
      .map((it) => document.getElementById(it.id))
      .filter((el): el is HTMLElement => el !== null);
    if (targets.length === 0) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 },
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, [items]);

  return (
    <nav aria-label="Neste documento" className="legal-toc card-sage p-3">
      <p className="flex items-center justify-between px-3 pb-3 pt-2 text-sm font-medium text-forest">
        Neste documento
        <span aria-hidden="true" className="rounded-full bg-paper px-2.5 py-1 text-[0.7rem] tabular-nums text-moss">
          {items.length}
        </span>
      </p>
      <ol className="grid gap-1">
        {items.map((it) => {
          const isActive = active === it.id;
          return (
            <li key={it.id}>
              <a
                href={`#${it.id}`}
                aria-current={isActive ? "true" : undefined}
                className={`legal-toc__link flex items-start gap-3 rounded-2xl px-3 py-2.5 text-sm leading-snug transition-colors duration-300 ${
                  isActive ? "bg-forest text-cream" : "text-forest/75 hover:bg-paper hover:text-forest"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`inline-flex h-6 min-w-6 shrink-0 items-center justify-center rounded-full text-[0.7rem] tabular-nums transition-colors duration-300 ${
                    isActive ? "bg-clay text-cream" : "bg-paper text-moss"
                  }`}
                >
                  {it.num || "•"}
                </span>
                <span className="pt-0.5">{it.label}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
