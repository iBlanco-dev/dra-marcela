"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/**
 * Linha com rolagem horizontal e indicação clara de que há mais conteúdo ao lado:
 * - esmaecimento nas bordas só do lado em que ainda há conteúdo;
 * - setas (rolam ~80% da largura visível);
 * - dica "Deslize para ver mais" (some após a primeira rolagem);
 * - o item com aria-pressed="true" / aria-current é trazido para a vista quando muda.
 * A partir de `wrapFrom` (md por padrão) os itens quebram linha e nada disso aparece.
 */
export function ScrollRow({
  children,
  label,
  hint = "Deslize para ver mais",
  tone = "dark",
  className = "",
  activeKey,
}: {
  children: ReactNode;
  /** aria-label do grupo. */
  label: string;
  hint?: string;
  tone?: "dark" | "light";
  className?: string;
  /** Muda quando o item ativo muda (para rolar até ele). */
  activeKey?: string | null;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ left: false, right: false });
  const [touched, setTouched] = useState(false);

  const measure = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setEdges({ left: el.scrollLeft > 4, right: max > 4 && el.scrollLeft < max - 4 });
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const raf = requestAnimationFrame(measure);
    const onScroll = () => {
      measure();
      if (el.scrollLeft > 8) setTouched(true);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("scroll", onScroll);
      ro.disconnect();
    };
  }, [measure]);

  // Traz o item ativo para a vista (só quando ele muda; não no primeiro render).
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const el = ref.current;
    const active = el?.querySelector<HTMLElement>('[aria-pressed="true"], [aria-current="true"], [aria-current="page"]');
    if (!el || !active || el.scrollWidth <= el.clientWidth) return;
    const left = active.offsetLeft - (el.clientWidth - active.offsetWidth) / 2;
    el.scrollTo({ left, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [activeKey]);

  const page = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    setTouched(true);
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  const arrow =
    tone === "dark"
      ? "bg-forest/90 text-cream ring-1 ring-cream/15 hover:bg-cream hover:text-forest"
      : "bg-paper text-forest ring-1 ring-forest/10 hover:bg-forest hover:text-cream";

  return (
    <div className={`scroll-row relative ${className}`} data-tone={tone}>
      <div
        ref={ref}
        role="group"
        aria-label={label}
        data-left={edges.left || undefined}
        data-right={edges.right || undefined}
        className="scroll-row__track -mx-5 flex snap-x snap-proximity gap-2 overflow-x-auto scroll-px-5 px-5 pb-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </div>

      {/* Setas (só quando há conteúdo escondido; ocultas quando a linha quebra no md+) */}
      {edges.left && (
        <button
          type="button"
          onClick={() => page(-1)}
          aria-label="Ver itens anteriores"
          className={`absolute -left-1 top-[calc(50%-2px)] z-[2] grid size-10 -translate-y-1/2 place-items-center rounded-full shadow-lg transition-colors md:hidden ${arrow}`}
        >
          <ChevronLeft size={18} aria-hidden="true" />
        </button>
      )}
      {edges.right && (
        <button
          type="button"
          onClick={() => page(1)}
          aria-label="Ver mais itens"
          className={`absolute -right-1 top-[calc(50%-2px)] z-[2] grid size-10 -translate-y-1/2 place-items-center rounded-full shadow-lg transition-colors md:hidden ${arrow}`}
        >
          <ChevronRight size={18} aria-hidden="true" />
        </button>
      )}

      {edges.right && !touched && (
        <p
          aria-hidden="true"
          className={`scroll-row__hint mt-3 flex items-center gap-1.5 text-xs font-medium md:hidden ${
            tone === "dark" ? "text-cream/70" : "text-muted-foreground"
          }`}
        >
          {hint}
          <ChevronRight size={14} className="scroll-row__nudge" />
        </p>
      )}
    </div>
  );
}
