import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, ChevronDown, Clock } from "lucide-react";
import { ArticleBody } from "@/components/articles/ArticleBody";
import { ArticleCard } from "@/components/articles/ArticleCard";
import { ArticleToc } from "@/components/articles/ArticleToc";
import { AuthorCard } from "@/components/articles/AuthorCard";
import { readingMinutes, sectionAnchors } from "@/components/articles/reading";
import { ShareButtons } from "@/components/articles/ShareButtons";
import { AreaPanel } from "@/components/areas/AreaMotif";
import { areaTheme } from "@/components/areas/theme";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { PageHero } from "@/components/layout/PageHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { CtaBand } from "@/components/ui/CtaBand";
import { getArticle, getArticleSummaries, getAreas, type Article, type Area } from "@/lib/content";
import { doctor, SITE_URL } from "@/lib/site";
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

const chip = "inline-flex items-center gap-2 rounded-full border border-border px-3 py-1.5";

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

  // --- Redesign: identidade do tema, sumário, tempo de leitura ---
  const theme = areaTheme(article.areaSlug);
  const toc = sectionAnchors(article.body);
  const minutes = readingMinutes(article.body);
  const relatedFull = await Promise.all(related.map((r) => getArticle(r.slug)));
  const relatedMinutes = new Map(
    relatedFull.filter((a): a is Article => Boolean(a)).map((a) => [a.slug, readingMinutes(a.body)]),
  );
  const themeHref = area ? `/areas/${area.slug}` : (article.areaLinkOverride ?? "/responsividade-biologica");
  const themeTitle = area ? area.title : FALLBACK_THEME;

  return (
    <>
      {/* Barra de progresso de leitura: já existe global no Header (`.scroll-progress`). */}
      <JsonLd data={jsonLd} />
      <Breadcrumb items={crumbs} />
      <PageHero
        eyebrow={themeTitle}
        title={article.title}
        lead={article.excerpt}
        aside={
          <AreaPanel
            theme={theme}
            aspect={null}
            frameClassName="article-hero-panel rounded-sm"
            className="intro-fade aspect-[21/9] sm:aspect-[16/7] lg:aspect-[4/5] lg:ml-auto lg:max-w-sm"
          >
            <div className="flex h-full flex-col items-start justify-end gap-1 p-6 lg:items-center lg:justify-center lg:text-center">
              <span aria-hidden="true" className="font-serif text-6xl leading-none lg:text-8xl">
                {minutes}
              </span>
              <span aria-hidden="true" className="text-[0.65rem] uppercase tracking-[0.24em] opacity-90">
                min de leitura
              </span>
            </div>
          </AreaPanel>
        }
      >
        <ul
          className="intro-fade flex flex-wrap gap-2 text-xs uppercase tracking-[0.16em] text-muted-foreground"
          style={{ ["--d" as string]: "250ms" }}
        >
          <li className={chip}>
            <Clock size={13} aria-hidden="true" className="text-gold" />
            {minutes} min de leitura
          </li>
          {toc.length > 0 && (
            <li className={chip}>
              <BookOpen size={13} aria-hidden="true" className="text-gold" />
              {toc.length} {toc.length === 1 ? "seção" : "seções"}
            </li>
          )}
          <li className={chip}>
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-gold" />
            {doctor.name} · {doctor.crm}
          </li>
        </ul>
      </PageHero>

      <section className="container-editorial grid gap-12 lg:grid-cols-12 lg:gap-16">
        <article className="min-w-0 space-y-12 lg:col-span-8">
          <div className="article-meta space-y-1 border-y border-border py-4 text-sm text-muted-foreground">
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

          {toc.length > 1 && (
            <details className="group/toc rounded-sm border border-border bg-sand/50 lg:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-4 [&::-webkit-details-marker]:hidden">
                <span className="eyebrow">Neste artigo · {toc.length} seções</span>
                <ChevronDown size={16} aria-hidden="true" className="transition-transform group-open/toc:rotate-180" />
              </summary>
              <ol className="space-y-2 px-5 pb-5 text-sm">
                {toc.map((t, i) => (
                  <li key={t.id} className="flex gap-3">
                    <span aria-hidden="true" className="tabular-nums text-gold-deep">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <a href={`#${t.id}`} className="text-foreground/85 hover:text-foreground">
                      {t.text}
                    </a>
                  </li>
                ))}
              </ol>
            </details>
          )}

          <ArticleBody value={article.body} />

          <Link
            href={themeHref}
            className="group grid grid-cols-[6rem_1fr] items-center gap-5 rounded-sm border border-border p-3 pr-6 transition-colors hover:border-gold/60 sm:grid-cols-[8rem_1fr]"
          >
            <AreaPanel theme={theme} aspect="1/1" className="img-zoom" />
            <div>
              <p className="text-muted-foreground">
                Este artigo faz parte do tema <span className="text-foreground gold-underline">{themeTitle}</span>.
              </p>
              <span className="mt-2 inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-cocoa">
                Explorar o tema
                <ArrowRight size={13} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>

          <ShareButtons url={`${SITE_URL}${path}`} title={article.title} />

          {article.faq.length > 0 && (
            <section aria-labelledby="perguntas-frequentes" className="pt-4">
              <p className="eyebrow flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-8 bg-gold/60" />
                Dúvidas comuns
              </p>
              <h2 id="perguntas-frequentes" className="mt-4 scroll-mt-32 font-serif text-3xl text-foreground md:text-4xl">
                Perguntas frequentes
              </h2>
              <div className="mt-8 border-b border-border">
                {article.faq.map((f, i) => (
                  <details key={f.question} className="faq-item group/faq border-t border-border" open={i === 0}>
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
                      <h3 className="font-serif text-xl leading-snug text-foreground md:text-2xl">{f.question}</h3>
                      <span
                        aria-hidden="true"
                        className="mt-1 grid size-8 shrink-0 place-items-center rounded-full border border-border text-lg leading-none text-gold transition-transform duration-500 group-open/faq:rotate-45"
                      >
                        +
                      </span>
                    </summary>
                    <p className="faq-answer pb-6 pr-4 leading-relaxed text-muted-foreground md:pr-14">{f.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {article.references.length > 0 && (
            <section aria-labelledby="referencias" className="pt-4">
              <h2 id="referencias" className="eyebrow scroll-mt-32">
                Referências científicas
              </h2>
              <ol className="mt-6 space-y-4 text-sm text-muted-foreground">
                {article.references.map((r, i) => (
                  <li key={i} className="grid grid-cols-[2.25rem_1fr] gap-3 leading-relaxed">
                    <span aria-hidden="true" className="font-serif text-lg leading-none tabular-nums text-gold-deep">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {r.url ? (
                      <a href={r.url} target="_blank" rel="noreferrer" className="break-words text-foreground gold-underline">
                        {r.label}
                      </a>
                    ) : (
                      <span className="break-words">{r.label}</span>
                    )}
                  </li>
                ))}
              </ol>
            </section>
          )}

          <AuthorCard reviewed={reviewed} />

          <div className="rounded-sm border border-border bg-secondary/40 p-6 text-sm italic text-muted-foreground">
            <p>Dra. Marcela Verbena — Médica — CRM-SP 121036 — Fundadora da Relive Med Clinic.</p>
            <p className="mt-2">
              Conteúdo educativo. Não substitui consulta, diagnóstico, prescrição ou tratamento individualizado.
            </p>
          </div>
        </article>

        <aside className="lg:col-span-4">
          <div className="space-y-10 lg:sticky lg:top-28">
            {toc.length > 1 && (
              <div className="hidden lg:block">
                <ArticleToc items={toc} />
              </div>
            )}
            <div className="grain grain-dark relative overflow-hidden rounded-sm bg-graphite p-6 text-primary-foreground">
              <div className="relative z-[2]">
                <p className="eyebrow text-champagne/70">Próximo passo</p>
                <p className="mt-3 font-serif text-2xl">Uma avaliação individualizada.</p>
                <Link href="/agendar" className="btn btn-light mt-6 px-5 py-3">
                  Agendar consulta
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </aside>
      </section>

      {related.length > 0 && (
        <section aria-labelledby="relacionados" className="container-editorial mt-28">
          <div className="flex flex-wrap items-end justify-between gap-6 border-t border-border pt-10">
            <div>
              <p className="eyebrow">Continue lendo</p>
              <h2 id="relacionados" className="mt-3 font-serif text-3xl text-foreground md:text-4xl">
                Artigos relacionados
              </h2>
            </div>
            <Link href="/artigos" className="group inline-flex items-center gap-2 text-sm text-foreground">
              <span className="link-grow">Ver a biblioteca completa</span>
              <ArrowRight size={14} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div data-stagger className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-3">
            {related.map((r, i) => (
              <div key={r.slug} style={{ ["--i" as string]: i }}>
                <ArticleCard
                  article={r}
                  areaTitle={r.areaSlug ? areaTitle.get(r.areaSlug) : null}
                  minutes={relatedMinutes.get(r.slug)}
                />
              </div>
            ))}
          </div>
        </section>
      )}

      <CtaBand
        eyebrow="Próximo passo"
        title="Informação ajuda. Uma avaliação individualizada orienta."
        lead="Cada organismo responde de um jeito. Na consulta, sua história, seus sintomas e seus exames são lidos em conjunto."
      />
    </>
  );
}
