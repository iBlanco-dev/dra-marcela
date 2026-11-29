import { Plus } from "lucide-react";

export type FaqItem = { q: string; a: string };

/** Perguntas frequentes com <details> nativo (sem JS; resposta sempre presente no HTML). */
export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div className="border-t border-border" data-stagger>
      {items.map((it, i) => (
        <details key={it.q} className="inst-faq group border-b border-border" style={{ ["--i" as string]: i }}>
          <summary className="flex cursor-pointer items-start justify-between gap-6 py-6 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold">
            <h3 className="font-serif text-xl text-foreground transition-colors group-hover:text-cocoa md:text-2xl">{it.q}</h3>
            <span className="inst-faq__icon mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full border border-gold/60 text-gold">
              <Plus size={14} aria-hidden="true" />
            </span>
          </summary>
          <p className="max-w-2xl pb-7 leading-relaxed text-muted-foreground">{it.a}</p>
        </details>
      ))}
    </div>
  );
}
