import { ArticleCard } from "@/components/articles/ArticleCard";
import { ArticleLibrary, type LibraryItem } from "@/components/articles/ArticleLibrary";
import { normalizeSearch } from "@/components/articles/search";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { PageHero } from "@/components/layout/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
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

/** Função `f` do original: compara títulos ignorando acentos e pontuação. */
function titleKey(s: string) {
  return normalizeSearch(s).replace(/[^a-z0-9]+/g, " ").trim();
}

export default async function ArticlesPage() {
  const [summaries, areas] = await Promise.all([getArticleSummaries(), getAreas()]);
  const articles = await Promise.all(summaries.map((s) => getArticle(s.slug)));
  const areaTitle = new Map(areas.map((a) => [a.slug, a.title]));

  const items: LibraryItem[] = summaries.map((s, i) => {
    const full = articles[i];
    return {
      slug: s.slug,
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
        />
      ),
    };
  });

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
      />
      <ArticleLibrary items={items} />
      {planned.length > 0 && (
        <section className="container-editorial mt-24">
          <p className="eyebrow">Em preparação</p>
          <p className="mt-3 text-muted-foreground max-w-2xl">
            Pautas do planejamento editorial ainda em desenvolvimento. Cada texto passa por revisão médica antes da
            publicação.
          </p>
          <div className="mt-8 grid md:grid-cols-2 gap-x-12 gap-y-6">
            {planned.map((title, i) => (
              <article key={title} className="border-t border-border pt-5">
                <span className="eyebrow text-[0.65rem]">Rascunho · {String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 font-serif text-xl text-foreground">{title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">Em revisão médica.</p>
              </article>
            ))}
          </div>
        </section>
      )}
      <section className="container-editorial mt-20">
        <div className="rounded-sm border border-border bg-secondary/40 p-6 text-sm text-muted-foreground italic max-w-3xl">
          Todos os artigos são assinados por Dra. Marcela Verbena — Médica CRM-SP 121036, com data de publicação,
          revisão e referências científicas quando aplicável. O conteúdo tem finalidade informativa e educativa e não
          substitui consulta médica.
        </div>
      </section>
    </>
  );
}
