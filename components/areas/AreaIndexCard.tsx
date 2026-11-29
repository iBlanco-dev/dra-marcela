import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Area } from "@/lib/content";
import { AreaPanel } from "./AreaMotif";
import { areaTheme, GROUP_TITLE, TONE_INK } from "./theme";

/**
 * Tile do atlas /areas-de-atuacao (v2): o tile inteiro no tom da área com a composição abstrata,
 * pílulas (eixo + nº de artigos), título e resumo. Em tiles pequenos (`size="sm"`) o resumo
 * aparece no hover/foco em dispositivos com mouse — continua no HTML do servidor.
 */
export function AreaIndexCard({
  area,
  number,
  articleCount = 0,
  headingLevel = "h2",
  size = "sm",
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
  const ink = TONE_INK[theme.tone];
  const pill = ink.dark ? "tag tag-dark" : "tag glass text-forest";
  const lg = size === "lg";

  return (
    <Link href={`/areas/${area.slug}`} className="area-tile group lift block h-full rounded-[1.75rem]">
      <AreaPanel
        theme={theme}
        aspect={null}
        className={`flex h-full flex-col ${lg ? "min-h-[24rem] md:min-h-[26rem]" : "min-h-[19rem] md:min-h-[22rem]"}`}
        // Motivo some em direção à base, onde fica o texto (legibilidade).
        motifClassName="opacity-80 [mask-image:linear-gradient(to_bottom,#000_30%,transparent_72%)]"
      >
        <div className="flex h-full flex-col p-6 md:p-7">
          <div className="flex flex-wrap items-center gap-2">
            {number != null && (
              <span aria-hidden="true" className={`${pill} tabular-nums`}>
                {String(number).padStart(2, "0")}
              </span>
            )}
            <span className={pill}>{GROUP_TITLE[theme.group]}</span>
          </div>
          <div className="mt-auto pt-12">
            <Heading className={`text-balance ${lg ? "display-md md:text-[2.6rem]" : "text-[1.6rem] leading-[1.08] md:text-[1.85rem]"}`}>
              {area.title}
            </Heading>
            <div className={lg ? "" : "area-tile__reveal"}>
              <div className="min-h-0 overflow-hidden">
                <p className={`pt-3 leading-relaxed text-pretty ${ink.muted} ${lg ? "max-w-xl text-lg" : ""}`}>{area.short}</p>
              </div>
            </div>
            <div className="mt-5 flex items-center justify-between gap-4">
              <span className={`text-sm font-medium ${ink.muted}`}>
                {articleCount > 0
                  ? `${articleCount} ${articleCount === 1 ? "artigo" : "artigos"} no tema`
                  : "Área de acompanhamento"}
              </span>
              <span aria-hidden="true" className="arrow-dot shrink-0">
                <ArrowUpRight size={18} />
              </span>
            </div>
          </div>
        </div>
      </AreaPanel>
    </Link>
  );
}
