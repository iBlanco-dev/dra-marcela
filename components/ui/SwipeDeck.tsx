"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronRight } from "lucide-react";

/**
 * Lista que, no mobile (< md), vira um baralho de cards deslizantes: snap no centro, card ativo em
 * destaque (os vizinhos recuam um pouco), contador "01 / 06" e pontos clicáveis. A partir do md a
 * lista volta a ser o que `className` define (ex.: `bento`) e os controles somem.
 */
export function SwipeDeck({
  children,
  count,
  label,
  className = "",
}: {
  children: ReactNode;
  count: number;
  label: string;
  className?: string;
}) {
  const ref = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const items = [...el.children] as HTMLElement[];
        const center = el.scrollLeft + el.clientWidth / 2;
        let best = 0;
        let dist = Infinity;
        items.forEach((it, i) => {
          const d = Math.abs(it.offsetLeft + it.offsetWidth / 2 - center);
          if (d < dist) {
            dist = d;
            best = i;
          }
        });
        setActive(best);
        if (el.scrollLeft > 8) setTouched(true);
      });
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const items = ref.current?.children;
    if (!items) return;
    [...items].forEach((it, i) => it.toggleAttribute("data-active", i === active));
  }, [active]);

  const go = (i: number) => {
    const el = ref.current;
    const it = el?.children[i] as HTMLElement | undefined;
    if (!el || !it) return;
    setTouched(true);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: it.offsetLeft - (el.clientWidth - it.offsetWidth) / 2, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div className="swipe-deck-wrap">
      <ul ref={ref} data-stagger className={`swipe-deck ${className}`}>
        {children}
      </ul>
      <div className="mt-5 flex items-center justify-between gap-4 md:hidden">
        <p aria-hidden="true" className="font-display text-sm tabular-nums tracking-[-0.01em] text-muted-foreground">
          <span className="text-forest">{String(active + 1).padStart(2, "0")}</span> / {String(count).padStart(2, "0")}
        </p>
        <div role="group" aria-label={label} className="flex items-center gap-1">
          {Array.from({ length: count }, (_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => go(i)}
              aria-label={`Ir para o cartão ${i + 1} de ${count}`}
              aria-current={i === active ? "true" : undefined}
              className="grid h-8 min-w-6 place-items-center"
            >
              <span
                aria-hidden="true"
                className={`block h-1.5 rounded-full transition-all duration-500 ${i === active ? "w-6 bg-clay" : "w-1.5 bg-forest/20"}`}
              />
            </button>
          ))}
        </div>
      </div>
      {!touched && (
        <p aria-hidden="true" className="mt-1 flex items-center gap-1.5 text-xs font-medium text-muted-foreground md:hidden">
          Deslize para ver os sinais
          <ChevronRight size={14} className="scroll-row__nudge" />
        </p>
      )}
    </div>
  );
}
