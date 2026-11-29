import { Plus } from "lucide-react";

export type FaqItem = { q: string; a: string };

/** Perguntas frequentes com <details> nativo, separadas por fios finos (sem JS; resposta sempre no HTML). */
export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div className="border-b border-[#d9cfc2]" data-stagger>
      {items.map((it, i) => (
        <details key={it.q} className="inst-faq border-t border-[#d9cfc2]" style={{ ["--i" as string]: i }}>
          <summary className="flex cursor-pointer items-center justify-between gap-6 py-6 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-taupe md:py-7">
            <h3 className="font-display text-[clamp(1.15rem,1.7vw,1.4rem)] font-semibold leading-snug text-carvao">{it.q}</h3>
            <span className="inst-faq__icon grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#cfc4b6] text-carvao-2">
              <Plus size={15} aria-hidden="true" />
            </span>
          </summary>
          <p className="inst-body max-w-2xl pb-7 pr-12">{it.a}</p>
        </details>
      ))}
    </div>
  );
}
