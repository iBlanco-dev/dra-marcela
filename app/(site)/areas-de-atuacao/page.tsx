import { getAreas, getArticleSummaries } from "@/lib/content";
import { buildMetadata } from "@/lib/seo/metadata";
import { graph, itemListNode, webPageNode, websiteNode } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { AreaCatalog, type CatalogItem } from "@/components/areas/AreaCatalog";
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
 * Catálogo das áreas (v3 — modelo: catálogo Relive "30 dias, *muitos cuidados.*"): fundo creme com
 * vinheta, título romano + itálico, filtros por eixo em pílula e grade uniforme de cards com visual no topo.
 */
export default async function AreasIndexPage() {
  // Todas as 13 áreas, na ordem original (inclui saude-intestinal-e-inflamacao, oculta só na home).
  const [areas, articles] = await Promise.all([getAreas(), getArticleSummaries()]);
  const counts = new Map<string, number>();
  for (const a of articles) if (a.areaSlug) counts.set(a.areaSlug, (counts.get(a.areaSlug) ?? 0) + 1);

  const groups = AREA_GROUPS.map((g) => ({
    ...g,
    count: areas.filter((a) => areaTheme(a.slug).group === g.id).length,
  })).filter((g) => g.count > 0);

  const items: CatalogItem[] = areas.map((a, i) => ({
    slug: a.slug,
    group: areaTheme(a.slug).group,
    card: <AreaIndexCard area={a} number={i + 1} articleCount={counts.get(a.slug) ?? 0} />,
  }));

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

      <div className="catalog-vignette">
        <section className="container-editorial pt-14 md:pt-20">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="eyebrow intro-fade">Áreas de interesse e acompanhamento</p>
              <h1 className="display-xl mt-7 text-balance text-carvao">
                <span className="intro-line">
                  <span style={{ ["--d" as string]: "60ms" }}>Onde meu olhar clínico</span>
                </span>{" "}
                <span className="intro-line">
                  <span style={{ ["--d" as string]: "140ms" }}>
                    <em>está mais concentrado.</em>
                  </span>
                </span>
              </h1>
              <p
                className="intro-fade mt-7 max-w-xl text-lg leading-relaxed text-cinza text-pretty"
                style={{ ["--d" as string]: "200ms" }}
              >
                Não são especialidades formais — são territórios de estudo, escuta e prática clínica que orientam a forma
                como eu acompanho cada paciente.
              </p>
            </div>
            <ol className="intro-fade lg:col-span-5" style={{ ["--d" as string]: "260ms" }}>
              {groups.map((g, i) => (
                <li key={g.id} className="flex gap-4 border-b border-border py-4 first:border-t">
                  <span aria-hidden="true" className="w-5 shrink-0 pt-0.5 text-sm font-medium tabular-nums text-cinza">
                    {i + 1}.
                  </span>
                  <div>
                    <p className="font-display text-lg font-semibold text-carvao">{g.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-cinza">{g.lead}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-label="Catálogo das áreas de atuação" className="container-editorial mt-14 md:mt-16">
          <AreaCatalog items={items} groups={groups.map((g) => ({ id: g.id, title: g.title, count: g.count }))} />
        </section>
      </div>

      <CtaBand
        eyebrow="Por onde começar"
        title="Os sintomas raramente cabem em uma única área."
        lead="Na avaliação, as áreas se cruzam: sono, hormônios, músculo e metabolismo são lidos em conjunto, a partir da sua história."
      />
    </>
  );
}
