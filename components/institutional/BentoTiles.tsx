import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { tone, type InstTone } from "./tones";

export type Tile = { title: string; body: string; href?: string; tone: InstTone; /** classes de coluna, ex.: "md:col-span-3" */ span: string };

/** Bento de cards (h3 + texto), com link opcional e seta circular no hover. */
export function BentoTiles({ items, label }: { items: Tile[]; label?: string }) {
  return (
    <ul className="bento" aria-label={label} data-stagger>
      {items.map((it, i) => {
        const t = tone[it.tone];
        const cls = `${t.card} group flex h-full min-h-56 flex-col rounded-[1.75rem] p-7 md:p-9`;
        const inner = (
          <>
            <div className="flex items-start justify-between gap-4">
              <span aria-hidden="true" className={`h-3 w-3 rounded-full ${t.dark ? "bg-clay-soft" : "bg-clay"}`} />
              {it.href && (
                <span aria-hidden="true" className={`arrow-dot ${t.dark ? "bg-cream text-forest" : ""}`}>
                  <ArrowUpRight size={16} />
                </span>
              )}
            </div>
            <div className="mt-auto pt-10">
              <h3 className="display-md">{it.title}</h3>
              <p className={`mt-3 max-w-md leading-relaxed ${t.muted}`}>{it.body}</p>
            </div>
          </>
        );
        return (
          <li key={it.title} style={{ ["--i" as string]: i }} className={it.span}>
            {it.href ? (
              <Link href={it.href} className={`${cls} lift outline-none focus-visible:ring-2 focus-visible:ring-clay focus-visible:ring-offset-2`}>
                {inner}
              </Link>
            ) : (
              <div className={cls}>{inner}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
