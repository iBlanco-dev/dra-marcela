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
    <nav aria-label="Neste artigo" className="article-toc">
      <p className="eyebrow">Neste artigo</p>
      <ol className="mt-5 space-y-1 border-l border-border">
        {items.map((it, i) => {
          const isActive = active === it.id;
          return (
            <li key={it.id}>
              <a
                href={`#${it.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`toc-link -ml-px flex gap-3 border-l py-1.5 pl-4 text-sm leading-snug transition-colors duration-300 ${
                  isActive
                    ? "border-gold text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground hover:border-border"
                }`}
              >
                <span aria-hidden="true" className={`tabular-nums text-[0.7rem] pt-0.5 ${isActive ? "text-gold" : "text-muted-foreground/70"}`}>
                  {String(i + 1).padStart(2, "0")}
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
