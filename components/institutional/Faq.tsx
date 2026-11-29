import { Plus } from "lucide-react";

export type FaqItem = { q: string; a: string };

/** Perguntas frequentes em cards arredondados com <details> nativo (sem JS; resposta sempre no HTML). */
export function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div className="space-y-3" data-stagger>
      {items.map((it, i) => (
        <details key={it.q} className="inst-faq card-soft group" style={{ ["--i" as string]: i }}>
          <summary className="flex cursor-pointer items-center justify-between gap-6 rounded-[1.75rem] px-6 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay md:px-8 md:py-6">
            <h3 className="text-lg font-medium text-forest md:text-xl">{it.q}</h3>
            <span className="inst-faq__icon grid h-10 w-10 shrink-0 place-items-center rounded-full bg-mist text-forest">
              <Plus size={16} aria-hidden="true" />
            </span>
          </summary>
          <p className="max-w-2xl px-6 pb-7 leading-relaxed text-forest/80 md:px-8">{it.a}</p>
        </details>
      ))}
    </div>
  );
}
