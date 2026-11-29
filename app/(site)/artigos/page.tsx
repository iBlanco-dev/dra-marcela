import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ArticleCard } from "@/components/articles/ArticleCard";
import { ArticleLibrary, type LibraryFilter, type LibraryItem } from "@/components/articles/ArticleLibrary";
import { readingMinutes } from "@/components/articles/reading";
import { normalizeSearch } from "@/components/articles/search";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { JsonLd } from "@/components/seo/JsonLd";
import { CtaBand } from "@/components/ui/CtaBand";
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

  const stats = [
    { n: summaries.length, label: "artigos publicados" },
    { n: filters.length + (summaries.some((s) => !s.areaSlug) ? 1 : 0), label: "temas" },
    { n: planned.length, label: "em preparação" },
  ];

  const hero = (
    <>
      <p className="label-lines intro-fade">Caderno de Responsividade</p>
      <h1 className="display-xl mx-auto mt-7 max-w-4xl text-balance text-creme">
        <span className="intro-line">
          <span style={{ ["--d" as string]: "60ms" }}>Artigos da</span>
        </span>{" "}
        <span className="intro-line">
          <span style={{ ["--d" as string]: "140ms" }}>
            <em>Dra. Marcela</em>
          </span>
        </span>
      </h1>
      <p
        className="intro-fade mx-auto mt-7 max-w-xl text-lg leading-relaxed text-creme/80 text-pretty md:text-xl"
        style={{ ["--d" as string]: "200ms" }}
      >
        Ciência, metabolismo e vida real. Uma biblioteca em construção — cada texto é revisado clinicamente antes da
        publicação.
      </p>
      <dl
        className="intro-fade mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3 text-[0.7rem] font-medium uppercase tracking-[0.24em] text-creme/75"
        style={{ ["--d" as string]: "260ms" }}
      >
        {stats.map((s) => (
          <div key={s.label} className="flex flex-row-reverse items-baseline gap-2">
            <dt>{s.label}</dt>
            <dd className="font-display text-xl font-semibold tracking-normal text-creme tabular-nums">{s.n}</dd>
          </div>
        ))}
      </dl>
    </>
  );

  const featuredBlock = featured ? (
    <div className="mt-8">
      <p className="caps-label mb-4">Comece por aqui</p>
      <ArticleCard
        article={featured}
        areaTitle={featured.areaSlug ? areaTitle.get(featured.areaSlug) : RB}
        headingLevel="h2"
        showCta
        minutes={minutesOf.get(featured.slug)}
        variant="wide"
      />
    </div>
  ) : null;

  return (
    <>
      <JsonLd data={jsonLd} />
      <Breadcrumb items={crumbs} />
      <div data-hero="dark">
        <ArticleLibrary
          items={items}
          filters={filters}
          featuredSlug={featured?.slug}
          hero={hero}
          featured={featuredBlock}
        />
      </div>

      <section className="container-editorial mt-20 md:mt-28">
        <div className="flex flex-col gap-8 rounded-2xl border border-[#cfc4b6] px-7 py-9 md:flex-row md:items-center md:justify-between md:px-12 md:py-12">
          <div className="max-w-2xl">
            <p className="caps-label">O fio condutor</p>
            <p className="mt-4 font-display text-[1.45rem] italic leading-snug text-carvao text-balance md:text-[1.8rem]">
              Um fio conecta todos os textos: a capacidade do organismo de responder, adaptar-se, recuperar-se e
              encontrar o caminho de volta ao equilíbrio.
            </p>
          </div>
          <Link href="/responsividade-biologica" className="btn btn-primary shrink-0 self-start md:self-center">
            Entender o conceito
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {planned.length > 0 && (
        <section aria-labelledby="em-preparacao" className="container-editorial mt-20 md:mt-28">
          <div className="grid gap-10 border-t border-border pt-14 md:pt-20 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <p className="eyebrow">Em preparação</p>
              <h2 id="em-preparacao" className="display-lg mt-6 text-carvao text-balance">
                Próximas pautas do <em>caderno.</em>
              </h2>
              <p className="mt-5 max-w-md leading-relaxed text-cinza">
                Pautas do planejamento editorial ainda em desenvolvimento. Cada texto passa por revisão médica antes da
                publicação.
              </p>
            </div>
            <ol className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
              {planned.map((title, i) => (
                <li key={title} className="flex gap-4 border-b border-border py-4">
                  <span aria-hidden="true" className="w-6 shrink-0 pt-0.5 text-sm font-medium tabular-nums text-cinza">
                    {i + 1}.
                  </span>
                  <div>
                    <h3 className="font-sans text-[1.05rem] font-normal leading-snug tracking-normal text-carvao">
                      {title}
                    </h3>
                    <p className="mt-1 text-[0.68rem] font-medium uppercase tracking-[0.2em] text-cinza">
                      Em revisão médica.
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      <section className="container-editorial mt-16">
        <p className="max-w-3xl rounded-2xl border border-border p-6 text-sm leading-relaxed text-muted-foreground md:p-8">
          Todos os artigos são assinados por Dra. Marcela Verbena — Médica CRM-SP 121036, com data de publicação,
          revisão e referências científicas quando aplicável. O conteúdo tem finalidade informativa e educativa e não
          substitui consulta médica.
        </p>
      </section>

      <CtaBand
        eyebrow="Leu e se reconheceu?"
        title="Um texto informa. A consulta individualiza."
        lead="Se algum destes temas descreve o que você está vivendo, uma avaliação médica pode ajudar a entender o seu caso."
      />
    </>
  );
}
