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
    <nav aria-label="Neste documento" className="legal-toc rounded-2xl border border-[#d9cfc2] bg-papel p-3">
      <p className="flex items-center justify-between px-3 pb-3 pt-2 text-[0.66rem] font-medium uppercase tracking-[0.24em] text-[#5e574e]">
        Neste documento
        <span aria-hidden="true" className="rounded-full border border-[#cbbfb0] px-2.5 py-1 text-[0.66rem] tabular-nums tracking-normal">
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
                className={`legal-toc__link flex items-start gap-3 rounded-xl px-3 py-2.5 text-sm leading-snug transition-colors duration-300 ${
                  isActive ? "bg-carvao text-creme" : "text-carvao/75 hover:bg-linho hover:text-carvao"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`w-6 shrink-0 pt-0.5 text-[0.7rem] font-medium tabular-nums transition-colors duration-300 ${
                    isActive ? "text-taupe-claro" : "text-[#5e574e]"
                  }`}
                >
                  {it.num ? it.num.padStart(2, "0") : "—"}
                </span>
                <span>{it.label}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
