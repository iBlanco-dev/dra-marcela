import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export type Pillar = { title: string; body: string; href?: string };

/**
 * Grade de pilares com hover em CSS puro: um painel grafite sobe por trás do conteúdo e o
 * texto inverte. O texto fica sempre visível (não depende de hover — toque e leitores de tela).
 */
export function PillarGrid({ pillars }: { pillars: Pillar[] }) {
  return (
    <ul data-stagger className="grid gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
      {pillars.map((p, i) => {
        const inner = (
          <>
            <span
              aria-hidden="true"
              className="absolute inset-0 translate-y-full bg-graphite transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-focus-visible:translate-y-0"
            />
            <div className="relative flex items-start justify-between">
              <span aria-hidden="true" className="numeral-outline text-5xl leading-none">
                {String(i + 1).padStart(2, "0")}
              </span>
              {p.href && (
                <ArrowUpRight
                  size={18}
                  aria-hidden="true"
                  className="text-gold transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              )}
            </div>
            <div className="relative mt-auto pt-14">
              <h3 className="font-serif text-2xl text-foreground transition-colors duration-500 group-hover:text-primary-foreground group-focus-visible:text-primary-foreground">
                {p.title}
              </h3>
              <span className="mt-2 block text-sm leading-relaxed text-muted-foreground transition-colors duration-500 group-hover:text-primary-foreground/75 group-focus-visible:text-primary-foreground/75">
                {p.body}
              </span>
            </div>
          </>
        );
        const cls = "group relative flex h-full min-h-64 flex-col overflow-hidden bg-background p-7";
        const wide = i === pillars.length - 1 && pillars.length % 4 === 3;
        return (
          <li key={p.title} style={{ ["--i" as string]: i }} className={wide ? "lg:col-span-2" : ""}>
            {p.href ? (
              <Link href={p.href} className={`${cls} outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gold`}>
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
