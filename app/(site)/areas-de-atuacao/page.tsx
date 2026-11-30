import Image from "next/image";
import { getAreas, getArticleSummaries } from "@/lib/content";
import { buildMetadata } from "@/lib/seo/metadata";
import { graph, itemListNode, webPageNode, websiteNode } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { AreaIndexCard } from "@/components/areas/AreaIndexCard";
import { areaCrumbs } from "@/components/areas/seo";
import { AREA_GROUPS, areaTheme } from "@/components/areas/theme";
import { CtaBand } from "@/components/ui/CtaBand";

const PATH = "/areas-de-atuacao";

export const metadata = buildMetadata({
  title: "Áreas de Atuação | Dra. Marcela Verbena",
  description:
    "Áreas de interesse e acompanhamento clínico: metabolismo, menopausa, composição corporal, sono, hormônios e longevidade.",
  ogTitle: "Áreas de Atuação — Dra. Marcela Verbena",
  ogDescription: "Metabolismo, menopausa, músculos, sono, hormônios, longevidade.",
  path: PATH,
});

/**
 * Bento do atlas (6 colunas no md+). Ritmo para as 13 áreas:
 * lg 4+2 · 2+2+2 · 3+3 · 2+4 · 2+2+2 · 6 — md 6 · 3+3 · 3+3 · 6 · 3+3 ×3 · 6.
 * Áreas extras (Sanity) seguem um padrão neutro de 3+3.
 */
const TILE_LAYOUT: { span: string; size: "sm" | "lg" }[] = [
  { span: "md:col-span-6 lg:col-span-4", size: "lg" },
  { span: "md:col-span-3 lg:col-span-2", size: "sm" },
  { span: "md:col-span-3 lg:col-span-2", size: "sm" },
  { span: "md:col-span-3 lg:col-span-2", size: "sm" },
  { span: "md:col-span-3 lg:col-span-2", size: "sm" },
  { span: "md:col-span-6 lg:col-span-3", size: "lg" },
  { span: "md:col-span-3 lg:col-span-3", size: "lg" },
  { span: "md:col-span-3 lg:col-span-2", size: "sm" },
  { span: "md:col-span-3 lg:col-span-4", size: "lg" },
  { span: "md:col-span-3 lg:col-span-2", size: "sm" },
  { span: "md:col-span-3 lg:col-span-2", size: "sm" },
  { span: "md:col-span-3 lg:col-span-2", size: "sm" },
  { span: "md:col-span-6 lg:col-span-6", size: "lg" },
];
const EXTRA_TILE = { span: "md:col-span-3 lg:col-span-3", size: "sm" as const };

export default async function AreasIndexPage() {
  // Todas as 13 áreas, na ordem original (inclui saude-intestinal-e-inflamacao, oculta só na home).
  const [areas, articles] = await Promise.all([getAreas(), getArticleSummaries()]);
  const counts = new Map<string, number>();
  for (const a of articles) if (a.areaSlug) counts.set(a.areaSlug, (counts.get(a.areaSlug) ?? 0) + 1);

  const groups = AREA_GROUPS.map((g) => ({
    ...g,
    count: areas.filter((a) => areaTheme(a.slug).group === g.id).length,
  })).filter((g) => g.count > 0);

  return (
    <>
      {/* Original: WebSite + CollectionPage(mainEntity ItemList) + BreadcrumbList (emitido pelo <Breadcrumb/>). */}
      <JsonLd
        data={graph(
          websiteNode(),
          webPageNode({
            path: PATH,
            name: "Áreas de Atuação",
            type: "CollectionPage",
            extra: { mainEntity: itemListNode(areas.map((a) => ({ name: a.title, path: `/areas/${a.slug}` }))) },
          }),
        )}
      />
      <Breadcrumb items={areaCrumbs()} />

      <section data-hero-top="" className="panel-bleed bleed-full section-dark relative isolate">
        <div aria-hidden="true" className="orb orb-clay -left-32 -top-40 -z-10 size-[30rem] opacity-40" />
        <div aria-hidden="true" className="orb orb-sage -bottom-40 right-1/3 -z-10 size-[26rem] opacity-30" />
        <div className="container-editorial grid gap-12 py-14 md:py-20 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="tag tag-dark tag-dot intro-fade">Áreas de interesse e acompanhamento</p>
            <h1 className="display-xl mt-6 text-balance">
              <span className="intro-line">
                <span style={{ ["--d" as string]: "60ms" }}>
                  Onde meu <em className="text-clay-soft">olhar clínico</em> está mais concentrado.
                </span>
              </span>
            </h1>
            <p
              className="intro-fade mt-6 max-w-2xl text-lg leading-relaxed text-cream/75 md:text-xl"
              style={{ ["--d" as string]: "180ms" }}
            >
              Não são especialidades formais — são territórios de estudo, escuta e prática clínica que orientam a forma
              como eu acompanho cada paciente.
            </p>
            <ul className="intro-fade mt-8 grid gap-2 sm:grid-cols-3" style={{ ["--d" as string]: "260ms" }}>
              {groups.map((g) => (
                <li key={g.id} className="glass-dark rounded-[1.25rem] p-4">
                  <p className="text-sm font-medium">{g.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-cream/65">{g.lead}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative mx-auto w-full max-w-md lg:col-span-5 lg:mr-0">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-moss">
              <Image
                src="/images/marcela-office.jpg"
                alt="Dra. Marcela Verbena estudando no consultório da Relive Med Clinic"
                width={1080}
                height={1920}
                sizes="(min-width: 1024px) 28rem, 90vw"
                preload
                fetchPriority="high"
                className="h-full w-full object-cover object-[50%_30%]"
              />
            </div>
            <p className="glass absolute bottom-4 left-4 flex items-center gap-3 rounded-full py-2 pl-2 pr-5 text-forest">
              <span className="grid size-11 place-items-center rounded-full bg-forest font-display text-lg text-cream tabular-nums">
                {areas.length}
              </span>
              <span className="text-sm font-medium">territórios clínicos</span>
            </p>
          </div>
        </div>
      </section>

      <section aria-label="Atlas das áreas de atuação" className="container-editorial mt-6 md:mt-8">
        <ul className="bento">
          {areas.map((a, i) => {
            const layout = TILE_LAYOUT[i] ?? EXTRA_TILE;
            return (
              <li key={a.slug} className={layout.span}>
                <AreaIndexCard area={a} number={i + 1} articleCount={counts.get(a.slug) ?? 0} size={layout.size} />
              </li>
            );
          })}
        </ul>
      </section>

      <CtaBand
        eyebrow="Por onde começar"
        title="Os sintomas raramente cabem em uma única área."
        lead="Na avaliação, as áreas se cruzam: sono, hormônios, músculo e metabolismo são lidos em conjunto, a partir da sua história."
      />
    </>
  );
}
