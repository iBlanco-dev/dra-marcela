import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { ArticleCard } from "@/components/articles/ArticleCard";
import { ArticleLibrary, type LibraryFilter, type LibraryItem } from "@/components/articles/ArticleLibrary";
import { readingMinutes } from "@/components/articles/reading";
import { normalizeSearch } from "@/components/articles/search";
import { AreaPanel } from "@/components/areas/AreaMotif";
import { areaTheme, TONE_INK } from "@/components/areas/theme";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { PageHero } from "@/components/layout/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { CountUp } from "@/components/ui/CountUp";
import { CtaBand } from "@/components/ui/CtaBand";
import { ResponseCurve } from "@/components/ui/ResponseCurve";
import { getArticle, getArticleSummaries, getAreas } from "@/lib/content";
import { graph, itemListNode, webPageNode, websiteNode } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Artigos da Dra. Marcela | Caderno de Responsividade",
  description:
    "Ciência, metabolismo e vida real. Artigos autorais da Dra. Marcela Verbena sobre menopausa, músculos, sono, hormônios e longevidade.",
  path: "/artigos",
  ogTitle: "Caderno de Responsividade",
  ogDescription: "Ciência, metabolismo e vida real.",
});

const crumbs = [
  { name: "Início", path: "/" },
  { name: "Artigos", path: "/artigos" },
];

/** Pautas editoriais do original (array `d` em artigos.index-*.js). */
const PLANNED_TITLES = [
  "O metabolismo lento realmente existe?",
  "Por que o corpo deixa de responder?",
  "Menopausa aumenta a gordura abdominal?",
  "Como preservar massa muscular na menopausa?",
  "Dormir mal dificulta o emagrecimento?",
  "Resistência insulínica pode existir com glicemia normal?",
  "O peso voltou depois do medicamento: o que aconteceu?",
  "Por que a libido diminui na menopausa?",
  "Cansaço persistente: o que precisa ser investigado?",
  "Hashimoto e hipotireoidismo são a mesma coisa?",
  "Por que duas pessoas respondem de forma diferente ao mesmo tratamento?",
  "O que é carga alostática?",
  "Alimentação: ferramenta, não vilã.",
  "Como ganhar músculos depois dos 40?",
];

const RB = "Responsividade Biológica™";

/** Função `f` do original: compara títulos ignorando acentos e pontuação. */
function titleKey(s: string) {
  return normalizeSearch(s).replace(/[^a-z0-9]+/g, " ").trim();
}

export default async function ArticlesPage() {
  const [summaries, areas] = await Promise.all([getArticleSummaries(), getAreas()]);
  const articles = await Promise.all(summaries.map((s) => getArticle(s.slug)));
  const areaTitle = new Map(areas.map((a) => [a.slug, a.title]));
  const minutesOf = new Map(summaries.map((s, i) => [s.slug, readingMinutes(articles[i]?.body)]));

  // Destaque: o primeiro texto da ordem editorial (pilar da biblioteca).
  const featured = summaries[0];
  const featuredTheme = areaTheme(featured?.areaSlug);

  const items: LibraryItem[] = summaries.map((s, i) => {
    const full = articles[i];
    return {
      slug: s.slug,
      areaSlug: s.areaSlug,
      haystack: normalizeSearch(
        [
          s.title,
          s.excerpt,
          full?.seoIntent ?? "",
          full?.seoTitle ?? "",
          full?.metaDescription ?? "",
          full?.medicalConditionName ?? "",
        ].join(" "),
      ),
      card: (
        <ArticleCard
          article={s}
          areaTitle={s.areaSlug ? areaTitle.get(s.areaSlug) : null}
          headingLevel="h2"
          showCta
          minutes={minutesOf.get(s.slug)}
        />
      ),
    };
  });

  // Chips: só temas que têm artigos, na ordem das áreas.
  const counts = new Map<string, number>();
  for (const s of summaries) if (s.areaSlug) counts.set(s.areaSlug, (counts.get(s.areaSlug) ?? 0) + 1);
  const filters: LibraryFilter[] = areas
    .filter((a) => counts.has(a.slug))
    .map((a) => ({ slug: a.slug, title: a.title, count: counts.get(a.slug) ?? 0 }));

  const published = new Set(summaries.map((s) => titleKey(s.title)));
  const planned = PLANNED_TITLES.filter((t) => !published.has(titleKey(t)));

  const jsonLd = graph(
    websiteNode(),
    webPageNode({
      path: "/artigos",
      name: "Artigos da Dra. Marcela",
      description:
        "Ciência, metabolismo e vida real. Artigos autorais da Dra. Marcela Verbena sobre menopausa, músculos, sono, hormônios e longevidade.",
      type: "CollectionPage",
      extra: {
        mainEntity: itemListNode(summaries.map((s) => ({ name: s.title, path: `/artigos/${s.slug}` }))),
      },
    }),
  );

  return (
    <>
      <JsonLd data={jsonLd} />
      <Breadcrumb items={crumbs} />
      <PageHero
        eyebrow="Caderno de Responsividade"
        title="Artigos da Dra. Marcela"
        lead="Ciência, metabolismo e vida real. Uma biblioteca em construção — cada texto é revisado clinicamente antes da publicação."
        aside={
          <dl className="intro-fade grid grid-cols-3 gap-px overflow-hidden rounded-sm border border-border bg-border" style={{ ["--d" as string]: "200ms" }}>
            {[
              { n: summaries.length, label: "artigos publicados" },
              { n: filters.length + (summaries.some((s) => !s.areaSlug) ? 1 : 0), label: "temas" },
              { n: planned.length, label: "em preparação" },
            ].map((s) => (
              <div key={s.label} className="flex flex-col-reverse bg-background p-5 md:p-6">
                <dt className="mt-2 text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">{s.label}</dt>
                <dd className="font-serif text-4xl leading-none text-foreground md:text-5xl">
                  <CountUp to={s.n} />
                </dd>
              </div>
            ))}
          </dl>
        }
      />

      {featured && (
        <section aria-labelledby="destaque" className="container-editorial mb-20">
          <Link
            href={`/artigos/${featured.slug}`}
            className="group grid overflow-hidden rounded-sm border border-border bg-sand/40 md:grid-cols-12"
          >
            <AreaPanel
              theme={featuredTheme}
              aspect={null}
              frameClassName=""
              className="img-zoom aspect-[16/9] md:col-span-6 md:aspect-auto md:min-h-[26rem]"
            >
              <div className="flex h-full flex-col justify-between p-6 md:p-8">
                <span className="self-start rounded-full bg-bone/90 px-3 py-1 text-[0.62rem] uppercase tracking-[0.2em] text-graphite">
                  Comece por aqui
                </span>
                <ResponseCurve mode="load" tone={TONE_INK[featuredTheme.tone].dark ? "light" : "gold"} className="w-full opacity-80" />
              </div>
            </AreaPanel>
            <div className="flex flex-col justify-center p-8 md:col-span-6 md:p-12">
              <p className="eyebrow flex flex-wrap items-center gap-3">
                <span>{featured.areaSlug ? areaTitle.get(featured.areaSlug) : RB}</span>
                <span aria-hidden="true" className="h-px w-6 bg-gold/60" />
                <span className="inline-flex items-center gap-1.5">
                  <Clock size={12} aria-hidden="true" className="text-gold" />
                  {minutesOf.get(featured.slug)} min de leitura
                </span>
              </p>
              <h2 id="destaque" className="mt-5 font-serif text-3xl leading-[1.08] text-foreground text-balance md:text-5xl">
                <span className="link-grow">{featured.title}</span>
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground text-pretty">{featured.excerpt}</p>
              <span className="mt-8 inline-flex items-center gap-2 text-sm text-foreground">
                <span className="gold-underline">Ler o texto de abertura</span>
                <ArrowUpRight size={14} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </div>
          </Link>
        </section>
      )}

      <ArticleLibrary items={items} filters={filters} featuredSlug={featured?.slug} />

      {planned.length > 0 && (
        <section className="mt-28 bg-sand/60 py-20 grain">
          <div className="container-editorial relative z-[2] grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="eyebrow">Em preparação</p>
              <p className="mt-4 font-serif text-3xl leading-tight text-foreground">Próximas pautas do caderno.</p>
              <p className="mt-4 max-w-md text-muted-foreground">
                Pautas do planejamento editorial ainda em desenvolvimento. Cada texto passa por revisão médica antes da
                publicação.
              </p>
            </div>
            <div data-stagger className="grid gap-x-10 gap-y-2 sm:grid-cols-2 lg:col-span-8">
              {planned.map((title, i) => (
                <article
                  key={title}
                  style={{ ["--i" as string]: i }}
                  className="flex gap-5 border-t border-dashed border-cocoa/25 py-5"
                >
                  <span aria-hidden="true" className="mt-1 size-3 shrink-0 rounded-full border border-dashed border-gold" />
                  <div>
                    <span className="eyebrow text-[0.65rem]">Rascunho · {String(i + 1).padStart(2, "0")}</span>
                    <h3 className="mt-2 font-serif text-xl text-foreground">{title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">Em revisão médica.</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="container-editorial mt-20">
        <div className="max-w-3xl rounded-sm border border-border bg-secondary/40 p-6 text-sm italic text-muted-foreground">
          Todos os artigos são assinados por Dra. Marcela Verbena — Médica CRM-SP 121036, com data de publicação,
          revisão e referências científicas quando aplicável. O conteúdo tem finalidade informativa e educativa e não
          substitui consulta médica.
        </div>
      </section>

      <CtaBand
        eyebrow="Leu e se reconheceu?"
        title="Um texto informa. A consulta individualiza."
        lead="Se algum destes temas descreve o que você está vivendo, uma avaliação médica pode ajudar a entender o seu caso."
      />
    </>
  );
}
