"use client";

import { useEffect, useState } from "react";
import type { TocItem } from "./reading";

/**
 * Sumário "Neste artigo" com destaque da seção ativa (IntersectionObserver).
 * A lista completa é renderizada no servidor (links âncora funcionam sem JS);
 * o cliente só marca qual seção está sendo lida.
 */
export function ArticleToc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const targets = items
      .map((it) => document.getElementById(it.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (targets.length === 0) return;

    // Seção ativa = último título que já passou de 40% da altura da janela.
    // IntersectionObserver só acorda o cálculo quando algum título cruza a faixa de leitura.
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const line = window.innerHeight * 0.4;
        let current: string | null = null;
        for (const t of targets) if (t.getBoundingClientRect().top < line) current = t.id;
        setActive(current);
      });
    };
    const io = new IntersectionObserver(update, { rootMargin: "0px 0px -60% 0px" });
    targets.forEach((t) => io.observe(t));
    update();
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [items]);

  return (
    <nav aria-label="Neste artigo" className="article-toc card-soft p-3">
      <p className="flex items-center justify-between px-3 pb-2 pt-3 text-sm font-medium text-forest">
        Neste artigo
        <span className="tag tabular-nums">{items.length}</span>
      </p>
      <ol className="article-toc__list max-h-[52vh] space-y-0.5 overflow-y-auto">
        {items.map((it, i) => {
          const isActive = active === it.id;
          return (
            <li key={it.id}>
              <a
                href={`#${it.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`flex gap-3 rounded-[1rem] px-3 py-2 text-sm leading-snug transition-colors duration-300 ${
                  isActive ? "bg-sage-soft text-forest" : "text-forest/70 hover:bg-mist hover:text-forest"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`mt-px grid size-5 shrink-0 place-items-center rounded-full text-[0.62rem] tabular-nums transition-colors duration-300 ${
                    isActive ? "bg-clay text-cream" : "bg-mist text-forest/60"
                  }`}
                >
                  {i + 1}
                </span>
                <span>{it.text}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
