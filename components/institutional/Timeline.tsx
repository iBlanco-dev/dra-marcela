import type { ReactNode } from "react";

export type TimelineItem = { title: string; body: string; marker?: ReactNode };

/**
 * Linha do tempo vertical: trilho dourado que se preenche com a rolagem, anel que acende
 * quando cada capítulo entra na tela e índice "01 —". Marcadores (ex.: "2005") só com fatos reais.
 */
export function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <ol className="relative">
      <span aria-hidden="true" className="inst-rail bottom-4 left-[7px] top-2 md:left-[9px]">
        <span className="inst-rail__fill" />
      </span>
      {items.map((it, i) => (
        <li key={it.title} data-reveal className="relative pb-14 pl-10 last:pb-0 md:pl-14">
          <span
            aria-hidden="true"
            className="inst-node absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border border-gold bg-bone md:h-[19px] md:w-[19px]"
          />
          <p className="eyebrow flex flex-wrap items-baseline gap-3 text-[0.65rem]">
            <span className="text-gold">{String(i + 1).padStart(2, "0")} —</span>
            {it.marker && <span className="font-serif text-2xl normal-case tracking-normal text-cocoa">{it.marker}</span>}
          </p>
          <h3 className="mt-2 font-serif text-2xl text-foreground md:text-3xl">{it.title}</h3>
          <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">{it.body}</p>
        </li>
      ))}
    </ol>
  );
}
