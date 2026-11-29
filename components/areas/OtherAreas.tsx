import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Area } from "@/lib/content";
import { AreaPanel } from "./AreaMotif";
import { areaTheme } from "./theme";

/**
 * "Outras áreas": todas as áreas (inclusive as ocultas na home) exceto a atual, na ordem original.
 * v2: faixa horizontal (`.rail`) de tiles tonais com a composição de cada área.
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
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="tag tag-dot">Atlas clínico</p>
          <h2 id={`${id}-titulo`} className="display-lg mt-4 text-forest">
            Outras <em className="text-[oklch(48%_0.035_75)]">áreas</em>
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
            <Link href={`/areas/${a.slug}`} className="group lift block rounded-[1.5rem]">
              <AreaPanel theme={areaTheme(a.slug)} aspect="4/5" frameClassName="rounded-[1.5rem]">
                <div className="flex h-full flex-col justify-between p-5">
                  <span aria-hidden="true" className="arrow-dot size-10! self-end">
                    <ArrowUpRight size={16} />
                  </span>
                  <span className="font-display text-[1.45rem] leading-[1.08] tracking-[-0.03em] text-balance">{a.title}</span>
                </div>
              </AreaPanel>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
