import Link from "next/link";
import { ArrowRight, ArrowUpRight, Clock } from "lucide-react";
import { ArticleCard } from "@/components/articles/ArticleCard";
import { ArticleLibrary, type LibraryFilter, type LibraryItem } from "@/components/articles/ArticleLibrary";
import { readingMinutes } from "@/components/articles/reading";
import { normalizeSearch } from "@/components/articles/search";
import { AreaPanel } from "@/components/areas/AreaMotif";
import { areaTheme, TONE_INK } from "@/components/areas/theme";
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
  // O hero já é escuro: um destaque de tom escuro vira terracota para alternar as superfícies.
  const baseFeaturedTheme = areaTheme(featured?.areaSlug);
  const featuredTheme = TONE_INK[baseFeaturedTheme.tone].dark
    ? { ...baseFeaturedTheme, tone: "clay" as const }
    : baseFeaturedTheme;
  const featuredInk = TONE_INK[featuredTheme.tone];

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
          // Ritmo visual: 1 em cada 7 cards vira um tile inteiro no tom da área.
          variant={i % 7 === 3 ? "tone" : "soft"}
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
    <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-8">
        <p className="tag tag-dark tag-dot intro-fade">Caderno de Responsividade</p>
        <h1 className="display-xl mt-6 max-w-4xl text-balance">
          <span className="intro-line">
            <span style={{ ["--d" as string]: "60ms" }}>
              Artigos da <em className="text-clay-soft">Dra. Marcela</em>
            </span>
          </span>
        </h1>
        <p
          className="intro-fade mt-6 max-w-2xl text-lg leading-relaxed text-cream/75 md:text-xl"
          style={{ ["--d" as string]: "180ms" }}
        >
          Ciência, metabolismo e vida real. Uma biblioteca em construção — cada texto é revisado clinicamente antes da
          publicação.
        </p>
      </div>
      <dl className="intro-fade flex flex-wrap gap-2 lg:col-span-4 lg:justify-end" style={{ ["--d" as string]: "240ms" }}>
        {stats.map((s) => (
          <div key={s.label} className="glass-dark flex flex-col-reverse rounded-[1.25rem] px-4 py-3">
            <dt className="mt-1 text-xs text-cream/70">{s.label}</dt>
            <dd className="font-display text-3xl leading-none tabular-nums">{s.n}</dd>
          </div>
        ))}
      </dl>
    </div>
  );

  const featuredBlock = featured ? (
    <section aria-labelledby="destaque" className="container-editorial mt-6 md:mt-8">
      <div className="bento">
        <Link href={`/artigos/${featured.slug}`} className="group lift block rounded-[1.75rem] md:col-span-6 lg:col-span-4">
          <AreaPanel
            theme={featuredTheme}
            aspect={null}
            className="flex h-full min-h-[26rem] flex-col md:min-h-[32rem]"
            motifClassName="opacity-70 [mask-image:linear-gradient(to_right,transparent_35%,#000_80%)]"
          >
            <div className="flex h-full flex-col p-7 md:p-12">
              <div className="flex flex-wrap items-center gap-3">
                <span className={featuredInk.dark ? "tag tag-dark" : "tag glass text-forest"}>Comece por aqui</span>
                <span className={`inline-flex items-center gap-1.5 text-sm ${featuredInk.muted}`}>
                  <Clock size={13} aria-hidden="true" />
                  {minutesOf.get(featured.slug)} min de leitura
                </span>
              </div>
              <div className="mt-auto max-w-2xl pt-16">
                <p className={`text-sm font-medium ${featuredInk.muted}`}>
                  {featured.areaSlug ? areaTitle.get(featured.areaSlug) : RB}
                </p>
                <h2 id="destaque" className="display-lg mt-3 text-balance">
                  {featured.title}
                </h2>
                <p className={`mt-5 max-w-xl text-lg leading-relaxed text-pretty ${featuredInk.muted}`}>{featured.excerpt}</p>
                <span className="mt-8 inline-flex items-center gap-3 font-medium">
                  Ler o texto de abertura
                  <span aria-hidden="true" className="arrow-dot">
                    <ArrowUpRight size={18} />
                  </span>
                </span>
              </div>
            </div>
          </AreaPanel>
        </Link>
        <aside className="card-sage relative isolate flex flex-col justify-between overflow-hidden p-7 md:col-span-6 md:p-10 lg:col-span-2">
          <div aria-hidden="true" className="orb orb-clay -bottom-24 -right-20 -z-10 size-64 opacity-40" />
          <p className="tag self-start">O fio condutor</p>
          <p className="mt-10 font-display text-2xl leading-[1.15] tracking-[-0.03em] text-forest text-balance md:text-[1.75rem]">
            Um fio conecta todos os textos: a capacidade do organismo de responder, adaptar-se, recuperar-se e
            encontrar o caminho de volta ao equilíbrio.
          </p>
          <Link href="/responsividade-biologica" className="btn btn-primary mt-10 self-start">
            Entender o conceito
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </aside>
      </div>
    </section>
  ) : null;

  return (
    <>
      <JsonLd data={jsonLd} />
      <Breadcrumb items={crumbs} />
      <div className="mt-6">
        <ArticleLibrary
          items={items}
          filters={filters}
          featuredSlug={featured?.slug}
          hero={hero}
          featured={featuredBlock}
        />
      </div>

      {planned.length > 0 && (
        <section aria-labelledby="em-preparacao" className="panel-bleed mt-24 bg-blush/70 md:mt-32">
          <div className="container-editorial grid gap-12 py-16 md:py-24 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="tag tag-clay">Em preparação</p>
              <h2 id="em-preparacao" className="display-lg mt-6 text-forest text-balance">
                Próximas pautas do <em className="text-[oklch(48%_0.035_75)]">caderno</em>.
              </h2>
              <p className="mt-5 max-w-md text-forest/75">
                Pautas do planejamento editorial ainda em desenvolvimento. Cada texto passa por revisão médica antes da
                publicação.
              </p>
            </div>
            <ul data-stagger className="grid gap-3 sm:grid-cols-2 lg:col-span-8">
              {planned.map((title, i) => (
                <li
                  key={title}
                  style={{ ["--i" as string]: i }}
                  className="planned-card flex items-start gap-4 rounded-[1.5rem] bg-paper/75 p-5"
                >
                  <span aria-hidden="true" className="planned-card__dot mt-1.5 size-3 shrink-0 rounded-full" />
                  <div>
                    <h3 className="text-lg leading-snug text-forest">{title}</h3>
                    <p className="mt-1 text-sm text-forest/70">Em revisão médica.</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="container-editorial mt-16">
        <p className="card-soft max-w-3xl p-6 text-sm leading-relaxed text-muted-foreground md:p-8">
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
