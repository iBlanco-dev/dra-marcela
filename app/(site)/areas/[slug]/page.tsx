import { notFound } from "next/navigation";
import { getArea, getAreas, getArticle, getArticlesByArea } from "@/lib/content";
import { buildMetadata } from "@/lib/seo/metadata";
import { graph, webPageNode, websiteNode } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { PageHero } from "@/components/layout/PageHero";
import { readingMinutes } from "@/components/articles/reading";
import { AreaBody, type AreaNavItem } from "@/components/areas/AreaBody";
import { AreaMotif } from "@/components/areas/AreaMotif";
import { AreaRelatedArticles } from "@/components/areas/AreaRelatedArticles";
import { OtherAreas } from "@/components/areas/OtherAreas";
import { areaCrumbs, areaSeo } from "@/components/areas/seo";
import { areaTheme } from "@/components/areas/theme";
import { ButtonLink } from "@/components/ui/Button";
import { CtaBand } from "@/components/ui/CtaBand";
import { ImageSlot } from "@/components/ui/ImageSlot";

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
  const theme = areaTheme(area.slug);
  const position = areas.findIndex((a) => a.slug === area.slug) + 1;

  const relatedFull = await Promise.all(related.map((r) => getArticle(r.slug)));
  const minutes = new Map(related.map((r, i) => [r.slug, readingMinutes(relatedFull[i]?.body)]));

  const nav: AreaNavItem[] = [
    { id: "visao-geral", label: "Visão geral" },
    { id: "como-e-lida", label: "Como esta área é lida" },
    ...(related.length > 0 ? [{ id: "artigos", label: `Artigos (${related.length})` }] : []),
    { id: "outras-areas", label: "Outras áreas" },
  ];

  return (
    <>
      {/* Original: WebSite + WebPage + BreadcrumbList (este último emitido pelo <Breadcrumb/>). */}
      <JsonLd data={graph(websiteNode(), webPageNode({ path: seo.path, name: area.title, description: seo.description }))} />
      <Breadcrumb items={areaCrumbs(area)} />
      <PageHero
        eyebrow={area.title}
        title={area.h1}
        lead={area.short}
        aside={
          <div className="relative mx-auto max-w-sm lg:mr-0">
            <ImageSlot
              id={`area-${area.slug}`}
              suggestion={theme.hero.suggestion}
              alt={theme.hero.alt}
              tone={theme.tone}
              aspect="4/5"
              frameClassName="frame-arch"
              className="intro-fade"
              sizes="(min-width: 1024px) 24rem, 80vw"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-6 -left-6 hidden size-28 overflow-hidden rounded-full border border-gold/40 bg-background text-cocoa sm:block"
            >
              <AreaMotif motif={theme.motif} className="h-full w-full opacity-80" />
            </div>
            <p className="absolute -right-2 top-6 rounded-sm bg-background/90 px-3 py-2 text-[0.62rem] uppercase tracking-[0.2em] text-muted-foreground shadow-sm backdrop-blur">
              Área {String(position).padStart(2, "0")} de {areas.length}
            </p>
          </div>
        }
      >
        <div className="intro-fade flex flex-wrap gap-3" style={{ ["--d" as string]: "250ms" }}>
          <ButtonLink href="/agendar">Agendar avaliação</ButtonLink>
          {related.length > 0 && (
            <ButtonLink href="#artigos" variant="outline">
              {related.length} {related.length === 1 ? "artigo" : "artigos"} sobre o tema
            </ButtonLink>
          )}
        </div>
      </PageHero>
      <AreaBody area={area} nav={nav} />
      <AreaRelatedArticles articles={related} areaTitle={area.title} minutes={minutes} />
      <OtherAreas areas={areas} currentSlug={area.slug} />
      <CtaBand
        eyebrow={area.title}
        title="Cada história pede uma leitura própria."
        lead="Uma avaliação médica individualizada pode ajudar a compreender seus sintomas, sua história e os fatores que precisam ser priorizados."
      />
    </>
  );
}
