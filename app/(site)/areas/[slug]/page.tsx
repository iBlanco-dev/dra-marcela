import { notFound } from "next/navigation";
import { getArea, getAreas, getArticle, getArticlesByArea } from "@/lib/content";
import { buildMetadata } from "@/lib/seo/metadata";
import { graph, webPageNode, websiteNode } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { readingMinutes } from "@/components/articles/reading";
import { AreaBody, type AreaNavItem } from "@/components/areas/AreaBody";
import { AreaMotif } from "@/components/areas/AreaMotif";
import { AreaRelatedArticles } from "@/components/areas/AreaRelatedArticles";
import { OtherAreas } from "@/components/areas/OtherAreas";
import { areaCrumbs, areaSeo } from "@/components/areas/seo";
import { areaTheme, slotTone, TONE_INK } from "@/components/areas/theme";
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
  const ink = TONE_INK[theme.tone];
  const position = areas.findIndex((a) => a.slug === area.slug) + 1;

  const relatedFull = await Promise.all(related.map((r) => getArticle(r.slug)));
  const minutes = new Map(related.map((r, i) => [r.slug, readingMinutes(relatedFull[i]?.body)]));

  const nav: AreaNavItem[] = [
    { id: "visao-geral", label: "Visão geral" },
    { id: "como-e-lida", label: "Como esta área é lida" },
    ...(related.length > 0 ? [{ id: "artigos", label: `Artigos (${related.length})` }] : []),
    { id: "outras-areas", label: "Outras áreas" },
  ];

  const pill = ink.dark ? "tag tag-dark" : "tag glass text-forest";

  return (
    <>
      {/* Original: WebSite + WebPage + BreadcrumbList (este último emitido pelo <Breadcrumb/>). */}
      <JsonLd data={graph(websiteNode(), webPageNode({ path: seo.path, name: area.title, description: seo.description }))} />
      <Breadcrumb items={areaCrumbs(area)} />

      <section data-hero-top="" className={`panel-bleed bleed-full tone-${theme.tone} relative isolate ${ink.text}`}>
        <AreaMotif
          motif={theme.motif}
          className="pointer-events-none absolute inset-y-0 left-0 -z-10 h-full w-full opacity-30 md:w-1/2"
        />
        <div className="container-editorial grid gap-10 py-14 md:py-20 lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="lg:col-span-7">
            <div className="intro-fade flex flex-wrap gap-2">
              <span className={pill}>{area.title}</span>
              <span className={`${pill} tabular-nums`}>
                Área {String(position).padStart(2, "0")} de {areas.length}
              </span>
            </div>
            <h1 className="display-lg mt-6 max-w-[20ch] text-balance">
              <span className="intro-line">
                <span style={{ ["--d" as string]: "60ms" }}>{area.h1}</span>
              </span>
            </h1>
            <p
              className={`intro-fade mt-6 max-w-2xl text-lg leading-relaxed text-pretty md:text-xl ${ink.muted}`}
              style={{ ["--d" as string]: "180ms" }}
            >
              {area.short}
            </p>
            <div className="intro-fade mt-8 flex flex-wrap gap-3" style={{ ["--d" as string]: "250ms" }}>
              <ButtonLink href="/agendar" variant={ink.dark ? "light" : "primary"}>
                Agendar avaliação
              </ButtonLink>
              {related.length > 0 && (
                <ButtonLink href="#artigos" variant={ink.dark ? "ghost-light" : "outline"}>
                  {related.length} {related.length === 1 ? "artigo" : "artigos"} sobre o tema
                </ButtonLink>
              )}
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-md lg:col-span-5 lg:mr-0">
            <ImageSlot
              id={`area-${area.slug}`}
              suggestion={theme.hero.suggestion}
              alt={theme.hero.alt}
              tone={slotTone(theme.tone)}
              aspect="4/5"
              frameClassName="rounded-[2rem]"
              className="shadow-[0_40px_80px_-40px_color-mix(in_oklab,var(--forest)_55%,transparent)]"
              sizes="(min-width: 1024px) 28rem, 90vw"
              preload
            />
            <div
              aria-hidden="true"
              className={`tone-${theme.tone} absolute -left-3 top-6 size-24 overflow-hidden rounded-full ring-4 ring-cream/70 sm:-left-8 sm:size-28`}
            >
              <AreaMotif motif={theme.motif} className="h-full w-full" />
            </div>
          </div>
        </div>
      </section>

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
