import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, BookOpen, ChevronDown, Clock } from "lucide-react";
import { ArticleBody } from "@/components/articles/ArticleBody";
import { ArticleCard } from "@/components/articles/ArticleCard";
import { ArticleToc } from "@/components/articles/ArticleToc";
import { AuthorCard } from "@/components/articles/AuthorCard";
import { readingMinutes, sectionAnchors } from "@/components/articles/reading";
import { ShareButtons } from "@/components/articles/ShareButtons";
import { AreaMotif, AreaPanel } from "@/components/areas/AreaMotif";
import { areaTheme, TONE_INK } from "@/components/areas/theme";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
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
  const ink = TONE_INK[theme.tone];
  const pill = `inline-flex items-center gap-2 rounded-full px-3.5 py-2 ${ink.dark ? "glass-dark" : "glass text-forest"}`;

  return (
    <>
      {/* Barra de progresso de leitura: já existe global no Header (`.scroll-progress`). */}
      <JsonLd data={jsonLd} />
      <Breadcrumb items={crumbs} />

      <header data-hero-top="" className={`article-hero panel-bleed bleed-full tone-${theme.tone} relative isolate ${ink.text}`}>
        <AreaMotif
          motif={theme.motif}
          className="article-hero__motif pointer-events-none absolute inset-y-0 right-0 -z-10 h-full w-full md:w-[62%]"
        />
        <div className="container-editorial py-14 md:py-24">
          <Link
            href={themeHref}
            className={`intro-fade py-2.5 ${ink.dark ? "tag tag-dark" : "tag glass text-forest"}`}
          >
            <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
            {themeTitle}
          </Link>
          <h1 className="article-hero__title mt-6 max-w-[22ch] text-balance">
            <span className="intro-line">
              <span style={{ ["--d" as string]: "60ms" }}>{article.title}</span>
            </span>
          </h1>
          <p
            className={`intro-fade mt-6 max-w-2xl text-lg leading-relaxed text-pretty md:text-xl ${ink.muted}`}
            style={{ ["--d" as string]: "180ms" }}
          >
            {article.excerpt}
          </p>
          <ul className="intro-fade mt-8 flex flex-wrap gap-2 text-sm" style={{ ["--d" as string]: "250ms" }}>
            <li className={pill}>
              <Clock size={14} aria-hidden="true" />
              {minutes} min de leitura
            </li>
            {toc.length > 0 && (
              <li className={pill}>
                <BookOpen size={14} aria-hidden="true" />
                {toc.length} {toc.length === 1 ? "seção" : "seções"}
              </li>
            )}
            <li className={pill}>
              <span aria-hidden="true" className="size-1.5 rounded-full bg-clay" />
              {doctor.name} · {doctor.crm}
            </li>
          </ul>
        </div>
      </header>

      <section className="container-editorial mt-12 grid gap-12 md:mt-16 lg:grid-cols-12 lg:gap-16">
        <article className="min-w-0 space-y-12 lg:col-span-8">
          <div className="article-meta flex flex-col gap-1 rounded-[1.25rem] bg-mist px-5 py-4 text-sm text-muted-foreground">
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
            <details className="group/toc card-soft lg:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 [&::-webkit-details-marker]:hidden">
                <span className="font-medium text-forest">Neste artigo · {toc.length} seções</span>
                <span aria-hidden="true" className="grid size-9 place-items-center rounded-full bg-sage-soft text-forest">
                  <ChevronDown size={16} className="transition-transform duration-500 group-open/toc:rotate-180" />
                </span>
              </summary>
              <ol className="space-y-1 px-3 pb-4 text-[0.95rem]">
                {toc.map((t, i) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`} className="flex gap-3 rounded-[1rem] px-3 py-2 text-forest/85 hover:bg-mist hover:text-forest">
                      <span aria-hidden="true" className="tabular-nums text-forest/50">
                        {String(i + 1).padStart(2, "0")}
                      </span>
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
            className="group lift flex items-center gap-5 rounded-[1.75rem] bg-paper p-3 pr-5 shadow-[0_24px_60px_-40px_color-mix(in_oklab,var(--forest)_40%,transparent)]"
          >
            <AreaPanel theme={theme} aspect="1/1" frameClassName="rounded-[1.25rem]" className="w-20 shrink-0 sm:w-28" />
            <div className="min-w-0 flex-1">
              <p className="text-forest/80">
                Este artigo faz parte do tema <span className="font-medium text-forest">{themeTitle}</span>.
              </p>
              <span className="mt-1 inline-block text-sm font-medium text-[oklch(48%_0.035_75)]">Explorar o tema</span>
            </div>
            <span aria-hidden="true" className="arrow-dot hidden shrink-0 sm:inline-grid">
              <ArrowUpRight size={18} />
            </span>
          </Link>

          <ShareButtons url={`${SITE_URL}${path}`} title={article.title} />

          {article.faq.length > 0 && (
            <section aria-labelledby="perguntas-frequentes">
              <p className="tag tag-dot">Dúvidas comuns</p>
              <h2 id="perguntas-frequentes" className="display-md mt-4 scroll-mt-32 text-forest">
                Perguntas frequentes
              </h2>
              <div className="mt-8 space-y-3">
                {article.faq.map((f, i) => (
                  <details key={f.question} className="faq-item group/faq card-soft" open={i === 0}>
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-6 p-5 md:p-6 [&::-webkit-details-marker]:hidden">
                      <h3 className="text-lg leading-snug text-forest md:text-xl">{f.question}</h3>
                      <span
                        aria-hidden="true"
                        className="grid size-9 shrink-0 place-items-center rounded-full bg-sage-soft text-xl leading-none text-forest transition-[transform,background-color] duration-500 group-open/faq:rotate-45 group-open/faq:bg-clay group-open/faq:text-cream"
                      >
                        +
                      </span>
                    </summary>
                    <p className="faq-answer px-5 pb-6 leading-relaxed text-forest/80 md:px-6 md:pr-20">{f.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {article.references.length > 0 && (
            <section aria-labelledby="referencias" className="rounded-[1.75rem] bg-mist p-6 md:p-8">
              <h2 id="referencias" className="scroll-mt-32 text-xl text-forest">
                Referências científicas
              </h2>
              <ol className="mt-6 space-y-4 text-sm text-muted-foreground">
                {article.references.map((r, i) => (
                  <li key={i} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-3 leading-relaxed">
                    <span
                      aria-hidden="true"
                      className="grid size-7 place-items-center rounded-full bg-paper text-[0.7rem] tabular-nums text-forest"
                    >
                      {i + 1}
                    </span>
                    {r.url ? (
                      <a
                        href={r.url}
                        target="_blank"
                        rel="noreferrer"
                        className="break-words [overflow-wrap:anywhere] text-forest underline decoration-clay/40 underline-offset-4 hover:decoration-clay"
                      >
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

          <div className="rounded-[1.25rem] border border-dashed border-forest/20 p-6 text-sm text-muted-foreground">
            <p>Dra. Marcela Verbena — Médica — CRM-SP 121036 — Fundadora da Relive Med Clinic.</p>
            <p className="mt-2">
              Conteúdo educativo. Não substitui consulta, diagnóstico, prescrição ou tratamento individualizado.
            </p>
          </div>
        </article>

        <aside className="lg:col-span-4">
          <div className="space-y-4 lg:sticky lg:top-28">
            {toc.length > 1 && (
              <div className="hidden lg:block">
                <ArticleToc items={toc} />
              </div>
            )}
            <div className="card-moss relative isolate overflow-hidden p-6">
              <div aria-hidden="true" className="orb orb-clay -right-16 -top-16 -z-10 size-48 opacity-50" />
              <p className="tag tag-dark">Próximo passo</p>
              <p className="mt-4 font-display text-2xl leading-tight tracking-[-0.03em]">Uma avaliação individualizada.</p>
              <Link href="/agendar" className="btn btn-light mt-6">
                Agendar consulta
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </aside>
      </section>

      {related.length > 0 && (
        <section aria-labelledby="relacionados" className="panel-bleed relative isolate mt-24 bg-sage-soft text-forest md:mt-32">
          <div aria-hidden="true" className="orb orb-blush -left-24 -top-24 -z-10 size-80 opacity-70" />
          <div className="container-editorial py-16 md:py-20">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="tag">Continue lendo</p>
                <h2 id="relacionados" className="display-lg mt-4">
                  Artigos <em className="text-[oklch(48%_0.035_75)]">relacionados</em>
                </h2>
              </div>
              <Link href="/artigos" className="btn btn-primary">
                Ver a biblioteca completa
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
            <ul className="rail content-rail mt-10" aria-label="Artigos relacionados">
              {related.map((r) => (
                <li key={r.slug}>
                  <ArticleCard
                    article={r}
                    areaTitle={r.areaSlug ? areaTitle.get(r.areaSlug) : null}
                    minutes={relatedMinutes.get(r.slug)}
                  />
                </li>
              ))}
            </ul>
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
