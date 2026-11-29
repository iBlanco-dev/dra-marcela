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
    <nav aria-label="Neste documento" className="legal-toc">
      <p className="eyebrow mb-5 flex items-center gap-3">
        <span aria-hidden="true" className="h-px w-6 bg-gold/60" />
        Neste documento
      </p>
      <ol className="space-y-1 border-l border-border">
        {items.map((it) => {
          const isActive = active === it.id;
          return (
            <li key={it.id}>
              <a
                href={`#${it.id}`}
                aria-current={isActive ? "true" : undefined}
                className={`legal-toc__link -ml-px flex gap-3 border-l py-1.5 pl-4 text-sm leading-snug transition-colors duration-300 ${
                  isActive
                    ? "border-gold text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                <span aria-hidden="true" className="w-5 shrink-0 text-[0.7rem] tabular-nums tracking-wider text-gold pt-[0.15rem]">
                  {it.num.padStart(2, "0")}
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
