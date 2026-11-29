import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Area } from "@/lib/content";
import { AreaPanel } from "./AreaMotif";
import { areaTheme, GROUP_TITLE } from "./theme";

/**
 * Card do catálogo /areas-de-atuacao (v3 — modelo: cards do catálogo Relive): visual no topo
 * (superfície neutra + desenho de linha + número em Playfair itálico), rótulo do eixo em caixa alta +
 * tag em pílula contornada com a contagem de artigos, título Playfair bold, resumo Jost light e
 * botão carvão largo em caixa alta. `size` é aceito por compatibilidade (grade uniforme).
 */
export function AreaIndexCard({
  area,
  number,
  articleCount = 0,
  headingLevel = "h2",
}: {
  area: Pick<Area, "slug" | "title" | "short">;
  /** Posição na ordem original (1-based). */
  number?: number;
  articleCount?: number;
  headingLevel?: "h2" | "h3";
  size?: "sm" | "lg";
}) {
  const Heading = headingLevel;
  const theme = areaTheme(area.slug);

  return (
    <Link href={`/areas/${area.slug}`} className="rcard group lift flex h-full flex-col overflow-hidden text-carvao">
      <AreaPanel theme={theme} aspect="16/10" frameClassName="rounded-none" className="img-zoom shrink-0">
        {number != null && (
          <span aria-hidden="true" className="absolute bottom-3 left-4 font-display text-4xl italic leading-none opacity-80">
            {String(number).padStart(2, "0")}
          </span>
        )}
      </AreaPanel>
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <div className="flex items-start justify-between gap-3">
          <p className="caps-label min-w-0 truncate pt-1">{GROUP_TITLE[theme.group]}</p>
          <span className="pill-outline shrink-0">
            {articleCount > 0 ? `${articleCount} ${articleCount === 1 ? "artigo" : "artigos"}` : "Acompanhamento"}
          </span>
        </div>
        <Heading className="mt-4 text-[1.45rem] font-bold leading-[1.15] text-balance md:text-[1.6rem]">{area.title}</Heading>
        <p className="mt-3 line-clamp-3 text-[0.95rem] leading-relaxed text-cinza text-pretty">{area.short}</p>
        <div className="mt-auto pt-6">
          <span className="rcard__btn">
            Conhecer a área
            <ArrowRight size={14} aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}
