import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Area } from "@/lib/content";
import { AreaPanel } from "./AreaMotif";
import { areaTheme } from "./theme";

/**
 * "Outras áreas": todas as áreas (inclusive as ocultas na home) exceto a atual, na ordem original.
 * v3: faixa horizontal (`.rail`) de mini-cards Relive (visual de linha no topo + título Playfair).
 */
export function OtherAreas({
  id = "outras-areas",
  areas,
  currentSlug,
}: {
  id?: string;
  areas: Pick<Area, "slug" | "title">[];
  currentSlug: string;
}) {
  const others = areas.filter((a) => a.slug !== currentSlug);
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="container-editorial mt-24 scroll-mt-28 md:mt-32">
      <div className="flex flex-wrap items-end justify-between gap-6 border-t border-border pt-14 md:pt-20">
        <div>
          <p className="eyebrow">Atlas clínico</p>
          <h2 id={`${id}-titulo`} className="display-lg mt-5 text-carvao">
            Outras <em>áreas</em>
          </h2>
        </div>
        <Link href="/areas-de-atuacao" className="btn btn-outline">
          Ver todas as áreas
          <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </div>
      <ul className="rail rail-areas mt-10" aria-label="Outras áreas" tabIndex={0}>
        {others.map((a) => (
          <li key={a.slug}>
            <Link href={`/areas/${a.slug}`} className="rcard group lift flex h-full flex-col overflow-hidden text-carvao">
              <AreaPanel theme={areaTheme(a.slug)} aspect="4/3" frameClassName="rounded-none" className="img-zoom" />
              <div className="flex flex-1 flex-col justify-between gap-4 p-4 md:p-5">
                <span className="font-display text-[1.2rem] font-bold leading-[1.15] text-balance">{a.title}</span>
                <span className="caps-link">
                  Ver área
                  <ArrowRight size={13} aria-hidden="true" />
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
