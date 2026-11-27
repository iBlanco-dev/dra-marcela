import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleBody } from "@/components/articles/ArticleBody";
import { ArticleCard } from "@/components/articles/ArticleCard";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { PageHero } from "@/components/layout/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { getArticle, getArticleSummaries, getAreas, type Article, type Area } from "@/lib/content";
import { doctor } from "@/lib/site";
import { articleNodes, clinicNode, faqNode, graph, physicianNode, websiteNode, type Crumb } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";

type Props = { params: Promise<{ slug: string }> };

const FALLBACK_THEME = "Responsividade Biológica™";

export async function generateStaticParams() {
  const articles = await getArticleSummaries();
  return articles.map((a) => ({ slug: a.slug }));
}

/** O original trata "aprovado" e "revisado" como revisado. */
function isReviewed(a: Pick<Article, "medicalReviewStatus">) {
  const status: string = a.medicalReviewStatus;
  return status === "revisado" || status === "aprovado";
}

/** Função `d` do original: "AAAA-MM-DD" → "DD/MM/AAAA". */
function formatDate(value: string | null | undefined) {
  if (!value) return null;
  const [y, m, d] = value.slice(0, 10).split("-");
  return !y || !m || !d ? null : `${d}/${m}/${y}`;
}

function findArea(article: Pick<Article, "areaSlug">, areas: Area[]) {
  return article.areaSlug ? (areas.find((a) => a.slug === article.areaSlug) ?? null) : null;
}

/** Função `Gl` do original. */
function articleCrumbs(article: Article, area: Area | null): Crumb[] {
  return [
    { name: "Início", path: "/" },
    { name: "Artigos", path: "/artigos" },
    ...(area ? [{ name: area.title, path: `/areas/${area.slug}` }] : []),
    { name: article.title, path: `/artigos/${article.slug}` },
  ];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const [article, areas] = await Promise.all([getArticle(slug), getAreas()]);
  if (!article) return { title: "Artigo indisponível", robots: { index: false, follow: true } };
  const area = findArea(article, areas);
  const reviewed = isReviewed(article);
  const description = article.metaDescription ?? article.excerpt;
  return buildMetadata({
    title: article.seoTitle ?? `${article.title} | Dra. Marcela Verbena`,
    description,
    path: `/artigos/${article.slug}`,
    ogTitle: article.title,
    ogDescription: description,
    type: "article",
    // Como no original, datas só são expostas quando o artigo foi revisado.
    publishedTime: reviewed ? article.datePublished : null,
    modifiedTime: reviewed ? article.dateModified : null,
    section: area?.title ?? FALLBACK_THEME,
  });
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const [article, summaries, areas] = await Promise.all([getArticle(slug), getArticleSummaries(), getAreas()]);
  if (!article) notFound();

  const area = findArea(article, areas);
  const areaTitle = new Map(areas.map((a) => [a.slug, a.title]));

  // Regra original de "Artigos relacionados": até 3 do mesmo cluster (ordem editorial),
  // completados por artigos da mesma área; máximo 3 no total.
  const sameCluster = summaries
    .filter((s) => s.slug !== article.slug && article.cluster != null && s.cluster === article.cluster)
    .slice(0, 3);
  const taken = new Set([article.slug, ...sameCluster.map((s) => s.slug)]);
  const sameArea = article.areaSlug
    ? summaries.filter((s) => !taken.has(s.slug) && s.areaSlug === article.areaSlug)
    : [];
  const related = [...sameCluster, ...sameArea].slice(0, 3);

  const reviewed = isReviewed(article);
  const published = reviewed ? formatDate(article.datePublished) : null;
  const modified = reviewed ? formatDate(article.dateModified) : null;
  const reviewedOn = reviewed ? formatDate(article.medicalReviewDate) : null;
  const showModified = Boolean(modified && article.dateModified && article.dateModified !== article.datePublished);

  const description = article.metaDescription ?? article.excerpt;
  const crumbs = articleCrumbs(article, area);
  const path = `/artigos/${article.slug}`;

  const jsonLd = graph(
    websiteNode(),
    physicianNode(),
    clinicNode(),
    ...articleNodes({
      path,
      title: article.title,
      description,
      datePublished: reviewed ? article.datePublished : null,
      dateModified: reviewed ? article.dateModified : null,
      reviewed,
      reviewDate: article.medicalReviewDate ?? article.dateModified,
      conditionName: article.medicalConditionName,
      section: area?.title ?? FALLBACK_THEME,
    }),
    faqNode(article.faq),
  );

  return (
    <>
      <JsonLd data={jsonLd} />
      <Breadcrumb items={crumbs} />
      <PageHero eyebrow={area ? area.title : FALLBACK_THEME} title={article.title} lead={article.excerpt} />
      <section className="container-editorial grid lg:grid-cols-12 gap-12">
        <article className="lg:col-span-8 space-y-12">
          <div className="text-sm text-muted-foreground space-y-1 border-b border-border pb-4">
            {published && <p>Publicado em: {published}</p>}
            {showModified && <p>Última atualização: {modified}</p>}
            {reviewed ? (
              <p>
                {`Revisão médica — ${doctor.name} — ${doctor.jobTitle} — ${doctor.crm} — ${doctor.reviewerBio}`}
                {reviewedOn ? ` Revisado em ${reviewedOn}.` : ""}
              </p>
            ) : (
              <p>Conteúdo em revisão editorial e médica.</p>
            )}
          </div>

          <ArticleBody value={article.body} />

          <div className="pt-6">
            <p className="text-muted-foreground">
              Este artigo faz parte do tema{" "}
              {area ? (
                <Link href={`/areas/${area.slug}`} className="text-foreground gold-underline">
                  {area.title}
                </Link>
              ) : (
                <Link href={article.areaLinkOverride ?? "/responsividade-biologica"} className="text-foreground gold-underline">
                  {FALLBACK_THEME}
                </Link>
              )}
              .
            </p>
          </div>

          <div className="pt-8">
            <p className="eyebrow">Perguntas frequentes</p>
            <dl className="mt-6 space-y-6">
              {article.faq.map((f) => (
                <div key={f.question} className="border-t border-border pt-5">
                  <dt className="font-serif text-xl text-foreground">{f.question}</dt>
                  <dd className="mt-2 text-muted-foreground">{f.answer}</dd>
                </div>
              ))}
            </dl>
          </div>

          {article.references.length > 0 && (
            <div className="pt-8">
              <p className="eyebrow">Referências científicas</p>
              <ol className="mt-6 space-y-3 list-decimal list-inside text-sm text-muted-foreground">
                {article.references.map((r, i) => (
                  <li key={i} className="leading-relaxed">
                    {r.url ? (
                      <a href={r.url} target="_blank" rel="noreferrer" className="text-foreground gold-underline">
                        {r.label}
                      </a>
                    ) : (
                      <span>{r.label}</span>
                    )}
                  </li>
                ))}
              </ol>
            </div>
          )}

          {related.length > 0 && (
            <div className="pt-8">
              <p className="eyebrow">Artigos relacionados</p>
              <div className="mt-6 grid sm:grid-cols-2 gap-x-10 gap-y-8">
                {related.map((r) => (
                  <ArticleCard key={r.slug} article={r} areaTitle={r.areaSlug ? areaTitle.get(r.areaSlug) : null} />
                ))}
              </div>
            </div>
          )}

          <div className="mt-12 rounded-sm border border-border bg-secondary/40 p-6 text-sm text-muted-foreground italic">
            <p>Dra. Marcela Verbena — Médica — CRM-SP 121036 — Fundadora da Relive Med Clinic.</p>
            <p className="mt-2">
              Conteúdo educativo. Não substitui consulta, diagnóstico, prescrição ou tratamento individualizado.
            </p>
          </div>
        </article>
        <aside className="lg:col-span-4">
          <div className="rounded-sm border border-border p-6 bg-secondary/40 lg:sticky lg:top-24">
            <p className="eyebrow">Próximo passo</p>
            <p className="mt-3 font-serif text-2xl text-foreground">Uma avaliação individualizada.</p>
            <Link
              href="/agendar"
              className="mt-6 inline-flex rounded-full bg-graphite px-5 py-3 text-xs uppercase tracking-widest text-primary-foreground"
            >
              Agendar consulta
            </Link>
          </div>
        </aside>
      </section>
    </>
  );
}
