// PROTÓTIPO do padrão de rota dinâmica — substituído pelo agente C.
import { notFound } from "next/navigation";
import { getArea, getAreas } from "@/lib/content";
import { buildMetadata } from "@/lib/seo/metadata";

export async function generateStaticParams() {
  const areas = await getAreas();
  return areas.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/areas/[slug]">) {
  const { slug } = await params;
  const area = await getArea(slug);
  if (!area) return {};
  return buildMetadata({ title: `${area.title} | Dra. Marcela Verbena`, description: area.short, path: `/areas/${slug}` });
}

export default async function AreaPage({ params }: PageProps<"/areas/[slug]">) {
  const { slug } = await params;
  const area = await getArea(slug);
  if (!area) notFound();
  return <h1>{area.h1}</h1>;
}
