import { getAreas } from "@/lib/content";
import { buildMetadata } from "@/lib/seo/metadata";
import { graph, itemListNode, webPageNode, websiteNode } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { PageHero } from "@/components/layout/PageHero";
import { AreaIndexCard } from "@/components/areas/AreaIndexCard";
import { areaCrumbs } from "@/components/areas/seo";

const PATH = "/areas-de-atuacao";

export const metadata = buildMetadata({
  title: "Áreas de Atuação | Dra. Marcela Verbena",
  description:
    "Áreas de interesse e acompanhamento clínico: metabolismo, menopausa, composição corporal, sono, hormônios e longevidade.",
  ogTitle: "Áreas de Atuação — Dra. Marcela Verbena",
  ogDescription: "Metabolismo, menopausa, músculos, sono, hormônios, longevidade.",
  path: PATH,
});

export default async function AreasIndexPage() {
  // Todas as 13 áreas, na ordem original (inclui saude-intestinal-e-inflamacao, oculta só na home).
  const areas = await getAreas();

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
      <PageHero
        eyebrow="Áreas de interesse e acompanhamento"
        title="Onde meu olhar clínico está mais concentrado."
        lead="Não são especialidades formais — são territórios de estudo, escuta e prática clínica que orientam a forma como eu acompanho cada paciente."
      />
      <section className="container-editorial grid md:grid-cols-2 gap-px bg-border border border-border">
        {areas.map((a) => (
          <AreaIndexCard key={a.slug} area={a} />
        ))}
      </section>
    </>
  );
}
