import { notFound } from "next/navigation";
import { getArea, getAreas, getArticlesByArea } from "@/lib/content";
import { buildMetadata } from "@/lib/seo/metadata";
import { graph, webPageNode, websiteNode } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { PageHero } from "@/components/layout/PageHero";
import { AreaBody } from "@/components/areas/AreaBody";
import { AreaRelatedArticles } from "@/components/areas/AreaRelatedArticles";
import { OtherAreas } from "@/components/areas/OtherAreas";
import { areaCrumbs, areaSeo } from "@/components/areas/seo";

export async function generateStaticParams() {
  const areas = await getAreas();
  return areas.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/areas/[slug]">) {
  const { slug } = await params;
  const area = await getArea(slug);
  if (!area) return {};
  const seo = areaSeo(area);
  return buildMetadata({ title: seo.title, ogTitle: seo.ogTitle, description: seo.description, path: seo.path });
}

export default async function AreaPage({ params }: PageProps<"/areas/[slug]">) {
  const { slug } = await params;
  const area = await getArea(slug);
  if (!area) notFound();

  const [areas, related] = await Promise.all([getAreas(), getArticlesByArea(area.slug)]);
  const seo = areaSeo(area);

  return (
    <>
      {/* Original: WebSite + WebPage + BreadcrumbList (este último emitido pelo <Breadcrumb/>). */}
      <JsonLd data={graph(websiteNode(), webPageNode({ path: seo.path, name: area.title, description: seo.description }))} />
      <Breadcrumb items={areaCrumbs(area)} />
      <PageHero eyebrow={area.title} title={area.h1} lead={area.short} />
      <AreaBody area={area} />
      <AreaRelatedArticles articles={related} />
      <OtherAreas areas={areas} currentSlug={area.slug} />
    </>
  );
}
