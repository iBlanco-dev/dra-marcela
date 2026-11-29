import Link from "next/link";
import type { Area } from "@/lib/content";
import { AreaPanel } from "./AreaMotif";
import { areaTheme } from "./theme";

/**
 * "Outras áreas": todas as áreas (inclusive as ocultas na home) exceto a atual, na ordem original.
 * Redesign: fila horizontal com scroll-snap (CSS puro), cada área com seu tom e motivo.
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
  const others = areas.map((a, i) => ({ ...a, n: i + 1 })).filter((a) => a.slug !== currentSlug);
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="mt-28 scroll-mt-28">
      <div className="container-editorial flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="eyebrow">Atlas clínico</p>
          <h2 id={`${id}-titulo`} className="mt-3 font-serif text-3xl text-foreground md:text-4xl">
            Outras áreas
          </h2>
        </div>
        <Link href="/areas-de-atuacao" className="text-sm text-foreground">
          <span className="link-grow">Ver todas as áreas</span>
        </Link>
      </div>
      <div className="snap-row mt-10" role="region" aria-label="Outras áreas" tabIndex={0}>
        <ul className="snap-row__track">
          {others.map((a) => (
            <li key={a.slug} className="snap-row__item w-[60vw] sm:w-[15rem]">
              <Link href={`/areas/${a.slug}`} className="group block">
                <AreaPanel theme={areaTheme(a.slug)} aspect="4/5" className="img-zoom">
                  <div className="flex h-full flex-col justify-between p-4">
                    <span aria-hidden="true" className="numeral-outline text-5xl leading-none">
                      {String(a.n).padStart(2, "0")}
                    </span>
                    <span className="font-serif text-2xl leading-tight text-balance">{a.title}</span>
                  </div>
                </AreaPanel>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
