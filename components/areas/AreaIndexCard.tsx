import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Area } from "@/lib/content";
import { AreaPanel } from "./AreaMotif";
import { areaTheme } from "./theme";

/**
 * Card do atlas /areas-de-atuacao: painel com tom + motivo da área, numeral vazado,
 * título, resumo e nº de artigos. Container query: em colunas largas vira horizontal.
 */
export function AreaIndexCard({
  area,
  number,
  articleCount = 0,
  headingLevel = "h3",
}: {
  area: Pick<Area, "slug" | "title" | "short">;
  /** Posição na ordem original (1-based), exibida como "01". */
  number?: number;
  articleCount?: number;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  const theme = areaTheme(area.slug);
  return (
    <div className="@container h-full">
      <Link
        href={`/areas/${area.slug}`}
        className="group flex h-full flex-col gap-6 @2xl:grid @2xl:grid-cols-[1fr_1fr] @2xl:items-stretch @2xl:gap-10"
      >
        <AreaPanel theme={theme} aspect="4/3" className="img-zoom @2xl:aspect-auto! @2xl:min-h-[20rem]">
          <div className="flex h-full flex-col justify-between p-5">
            {number != null && (
              <span aria-hidden="true" className="numeral-outline text-7xl leading-none @2xl:text-9xl">
                {String(number).padStart(2, "0")}
              </span>
            )}
            <span
              aria-hidden="true"
              className="area-card-reveal self-end rounded-full bg-bone px-4 py-2 text-[0.62rem] uppercase tracking-[0.2em] text-graphite"
            >
              Explorar a área
            </span>
          </div>
        </AreaPanel>
        <div className="flex flex-1 flex-col @2xl:justify-center">
          <Heading className="font-serif text-2xl leading-tight text-foreground text-balance md:text-3xl @2xl:text-4xl">
            <span className="link-grow">{area.title}</span>
          </Heading>
          <p className="mt-3 leading-relaxed text-muted-foreground text-pretty">{area.short}</p>
          <div className="mt-auto pt-6 @2xl:mt-0 @2xl:pt-8">
          <p className="flex items-center justify-between gap-4 border-t border-border pt-4 text-xs uppercase tracking-[0.16em] text-muted-foreground">
            <span>
              {articleCount > 0
                ? `${articleCount} ${articleCount === 1 ? "artigo" : "artigos"} no tema`
                : "Área de acompanhamento"}
            </span>
            <ArrowUpRight
              size={16}
              aria-hidden="true"
              className="text-foreground transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </p>
          </div>
        </div>
      </Link>
    </div>
  );
}
