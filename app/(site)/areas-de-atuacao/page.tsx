import Image from "next/image";
import { getAreas, getArticleSummaries } from "@/lib/content";
import { buildMetadata } from "@/lib/seo/metadata";
import { graph, itemListNode, webPageNode, websiteNode } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { PageHero } from "@/components/layout/PageHero";
import { AreaIndexCard } from "@/components/areas/AreaIndexCard";
import { areaCrumbs } from "@/components/areas/seo";
import { AREA_GROUPS, areaTheme } from "@/components/areas/theme";
import { CtaBand } from "@/components/ui/CtaBand";
import { Marquee } from "@/components/ui/Marquee";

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
 * Larguras (em 6 colunas no desktop) por posição dentro do grupo — ritmo assimétrico
 * em zigue-zague em vez de uma grade uniforme.
 */
function spanFor(i: number, size: number) {
  if (size === 4) return ["lg:col-span-4", "lg:col-span-2", "lg:col-span-2", "lg:col-span-4"][i];
  if (size === 5) return ["lg:col-span-4", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2"][i];
  if (size === 1) return "lg:col-span-6";
  return i % 3 === 0 ? "lg:col-span-4" : "lg:col-span-2";
}

export default async function AreasIndexPage() {
  // Todas as 13 áreas, na ordem original (inclui saude-intestinal-e-inflamacao, oculta só na home).
  const [areas, articles] = await Promise.all([getAreas(), getArticleSummaries()]);
  const counts = new Map<string, number>();
  for (const a of articles) if (a.areaSlug) counts.set(a.areaSlug, (counts.get(a.areaSlug) ?? 0) + 1);
  const number = new Map(areas.map((a, i) => [a.slug, i + 1]));

  const groups = AREA_GROUPS.map((g) => ({ ...g, areas: areas.filter((a) => areaTheme(a.slug).group === g.id) })).filter(
    (g) => g.areas.length > 0,
  );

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
        aside={
          <div className="relative mx-auto max-w-sm lg:mr-0">
            <div className="frame-arch relative aspect-[3/4] bg-sand">
              <Image
                src="/images/marcela-office.jpg"
                alt="Dra. Marcela Verbena estudando no consultório da Relive Med Clinic"
                width={1080}
                height={1920}
                sizes="(min-width: 1024px) 24rem, 80vw"
                preload
                fetchPriority="high"
                className="h-full w-full object-cover object-[50%_30%]"
              />
            </div>
            <p className="absolute -bottom-5 -left-4 rounded-sm bg-graphite px-5 py-4 text-primary-foreground shadow-lg md:-left-10">
              <span className="block font-serif text-4xl leading-none">{areas.length}</span>
              <span className="mt-1 block text-[0.62rem] uppercase tracking-[0.2em] text-champagne/80">
                territórios clínicos
              </span>
            </p>
          </div>
        }
      >
        <nav aria-label="Eixos das áreas" className="intro-fade flex flex-wrap gap-2" style={{ ["--d" as string]: "250ms" }}>
          {groups.map((g) => (
            <a
              key={g.id}
              href={`#eixo-${g.id}`}
              className="rounded-full border border-border px-4 py-2 text-xs uppercase tracking-[0.14em] text-muted-foreground transition-colors hover:border-graphite hover:text-foreground"
            >
              <span className="text-gold">{g.index}</span> · {g.title}
            </a>
          ))}
        </nav>
      </PageHero>

      <div aria-hidden="true" className="border-y border-border py-5 font-serif text-2xl italic text-cocoa/80 md:text-3xl">
        <Marquee items={areas.map((a) => a.title)} duration={70} />
      </div>

      {groups.map((g) => (
        <section key={g.id} id={`eixo-${g.id}`} aria-labelledby={`eixo-${g.id}-titulo`} className="container-editorial mt-24 scroll-mt-28 md:mt-32">
          <header className="grid gap-6 border-b border-border pb-8 md:grid-cols-12 md:items-end">
            <span aria-hidden="true" className="numeral-outline text-7xl leading-none md:col-span-2 md:text-8xl">
              {g.index}
            </span>
            <div className="md:col-span-6">
              <p data-reveal="fade" className="eyebrow">
                Eixo {g.index}
              </p>
              <h2 id={`eixo-${g.id}-titulo`} data-reveal className="mt-3 font-serif text-3xl leading-tight text-foreground md:text-5xl">
                {g.title}
              </h2>
            </div>
            <p data-reveal style={{ ["--d" as string]: "120ms" }} className="text-muted-foreground md:col-span-4">
              {g.lead}
            </p>
          </header>
          <div data-stagger className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-6">
            {g.areas.map((a, i) => (
              <div
                key={a.slug}
                style={{ ["--i" as string]: i }}
                className={`${spanFor(i, g.areas.length)} ${spanFor(i, g.areas.length) === "lg:col-span-4" ? "md:col-span-2" : ""}`}
              >
                <AreaIndexCard area={a} number={number.get(a.slug)} articleCount={counts.get(a.slug) ?? 0} />
              </div>
            ))}
          </div>
        </section>
      ))}

      <CtaBand
        eyebrow="Por onde começar"
        title="Os sintomas raramente cabem em uma única área."
        lead="Na avaliação, as áreas se cruzam: sono, hormônios, músculo e metabolismo são lidos em conjunto, a partir da sua história."
      />
    </>
  );
}
