import { pad2, tone, type InstTone } from "./tones";

export type Chapter = { title: string; body: string; marker?: string; tone: InstTone };

/**
 * Capítulos em rolagem horizontal com snap (`.rail`). Focável para rolar pelo teclado.
 * Marcadores (ex.: "2005") só com fatos reais.
 */
export function ChapterRail({ items, label }: { items: Chapter[]; label: string }) {
  return (
    <ol aria-label={label} tabIndex={0} className="rail inst-rail rounded-[1.75rem]">
      {items.map((it, i) => {
        const t = tone[it.tone];
        return (
          <li key={it.title} className={`${t.card} flex min-h-[23rem] flex-col rounded-[1.75rem] p-7 md:p-9`}>
            <div className="flex items-start justify-between gap-4">
              <span aria-hidden="true" className={t.chip}>
                Capítulo {pad2(i + 1)}
              </span>
              {it.marker && <span className="display-md leading-none">{it.marker}</span>}
            </div>
            <div className="mt-auto pt-12">
              <h3 className="display-md text-balance">{it.title}</h3>
              <p className={`mt-4 leading-relaxed ${t.muted}`}>{it.body}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
