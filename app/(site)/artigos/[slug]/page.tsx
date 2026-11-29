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
import { AreaMotif, AreaPanel } from "@/components/areas/AreaMotif";
import { areaTheme } from "@/components/areas/theme";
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
  const pill = "meta-pill";

  return (
    <>
      {/* Barra de progresso de leitura: já existe global no Header (`.scroll-progress`). */}
      <JsonLd data={jsonLd} />
      <Breadcrumb items={crumbs} />

      <header data-hero="dark" className="article-hero hero-dark grain grain-dark relative isolate">
        <AreaMotif
          motif={theme.motif}
          className="article-hero__motif pointer-events-none absolute inset-y-0 right-0 z-0 h-full w-full text-creme/20 md:w-[55%]"
        />
        <div className="container-editorial relative z-[2] py-16 md:py-24">
          <Link href={themeHref} className="article-hero__theme eyebrow intro-fade">
            {themeTitle}
          </Link>
          <h1 className="article-hero__title mt-7 max-w-[24ch] text-balance text-creme">
            <span className="intro-line">
              <span style={{ ["--d" as string]: "60ms" }}>{article.title}</span>
            </span>
          </h1>
          <p
            className="intro-fade mt-7 max-w-2xl text-lg leading-relaxed text-creme/80 text-pretty md:text-xl"
            style={{ ["--d" as string]: "180ms" }}
          >
            {article.excerpt}
          </p>
          <ul className="intro-fade mt-9 flex flex-wrap gap-2.5" style={{ ["--d" as string]: "250ms" }}>
            <li className={pill}>
              <Clock size={13} aria-hidden="true" />
              {minutes} min de leitura
            </li>
            {toc.length > 0 && (
              <li className={pill}>
                <BookOpen size={13} aria-hidden="true" />
                {toc.length} {toc.length === 1 ? "seção" : "seções"}
              </li>
            )}
            <li className={pill}>
              {doctor.name} · {doctor.crm}
            </li>
          </ul>
        </div>
      </header>

      <section className="container-editorial mt-12 grid gap-12 md:mt-16 lg:grid-cols-12 lg:gap-16">
        <article className="min-w-0 space-y-12 lg:col-span-8">
          <div className="article-meta flex flex-col gap-1 border-l border-taupe-claro pl-5 text-sm leading-relaxed text-muted-foreground">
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
            <details className="group/toc rounded-2xl border border-border bg-papel/60 lg:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 [&::-webkit-details-marker]:hidden">
                <span className="caps-label">Neste artigo · {toc.length} seções</span>
                <span aria-hidden="true" className="grid size-8 place-items-center rounded-full border border-border text-carvao">
                  <ChevronDown size={15} className="transition-transform duration-500 group-open/toc:rotate-180" />
                </span>
              </summary>
              <ol className="space-y-0.5 px-3 pb-4 text-[0.95rem]">
                {toc.map((t, i) => (
                  <li key={t.id}>
                    <a href={`#${t.id}`} className="flex gap-3 rounded-xl px-3 py-2 text-cinza hover:bg-linho hover:text-carvao">
                      <span aria-hidden="true" className="w-5 shrink-0 tabular-nums text-muted-foreground">
                        {i + 1}.
                      </span>
                      {t.text}
                    </a>
                  </li>
                ))}
              </ol>
            </details>
          )}

          <ArticleBody value={article.body} />

          <Link href={themeHref} className="rcard group lift flex items-center gap-5 p-3 pr-5 md:pr-7">
            <AreaPanel theme={theme} aspect="1/1" frameClassName="rounded-xl" className="w-20 shrink-0 sm:w-24" />
            <div className="min-w-0 flex-1">
              <p className="text-cinza">
                Este artigo faz parte do tema <span className="font-medium text-carvao">{themeTitle}</span>.
              </p>
              <span className="caps-link mt-2">
                Explorar o tema
                <ArrowRight size={13} aria-hidden="true" />
              </span>
            </div>
          </Link>

          <ShareButtons url={`${SITE_URL}${path}`} title={article.title} />

          {article.faq.length > 0 && (
            <section aria-labelledby="perguntas-frequentes">
              <p className="eyebrow">Dúvidas comuns</p>
              <h2 id="perguntas-frequentes" className="display-md mt-5 scroll-mt-32 text-carvao">
                Perguntas frequentes
              </h2>
              <div className="mt-8 space-y-3">
                {article.faq.map((f, i) => (
                  <details
                    key={f.question}
                    className="faq-item group/faq rounded-2xl border border-[#cfc4b6] bg-papel/50"
                    open={i === 0}
                  >
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-6 p-5 md:p-6 [&::-webkit-details-marker]:hidden">
                      <h3 className="text-lg leading-snug text-carvao md:text-xl">{f.question}</h3>
                      <span
                        aria-hidden="true"
                        className="grid size-8 shrink-0 place-items-center rounded-full border border-carvao/40 text-lg leading-none text-carvao transition-[transform,background-color,color] duration-500 group-open/faq:rotate-45 group-open/faq:bg-carvao group-open/faq:text-creme"
                      >
                        +
                      </span>
                    </summary>
                    <p className="faq-answer px-5 pb-6 text-[1.02rem] font-normal leading-relaxed text-cinza md:px-6 md:pr-20">
                      {f.answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {article.references.length > 0 && (
            <section aria-labelledby="referencias" className="border-t border-border pt-10">
              <h2 id="referencias" className="scroll-mt-32 font-display text-2xl font-normal italic text-carvao">
                Referências científicas
              </h2>
              <ol className="mt-6 space-y-3 text-sm text-muted-foreground">
                {article.references.map((r, i) => (
                  <li key={i} className="grid grid-cols-[1.75rem_1fr] gap-2 leading-relaxed">
                    <span aria-hidden="true" className="font-medium tabular-nums text-carvao">
                      {i + 1}.
                    </span>
                    {r.url ? (
                      <a
                        href={r.url}
                        target="_blank"
                        rel="noreferrer"
                        className="break-words text-carvao underline decoration-taupe-claro underline-offset-4 hover:decoration-carvao"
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

          <div className="rounded-2xl border border-dashed border-[#cfc4b6] p-6 text-sm leading-relaxed text-muted-foreground">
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
            <div className="hero-dark rounded-2xl p-7 text-creme">
              <p className="text-[0.7rem] font-medium uppercase tracking-[0.26em] text-creme/75">Próximo passo</p>
              <p className="mt-4 font-display text-2xl font-semibold leading-tight">
                Uma avaliação <em className="font-normal">individualizada.</em>
              </p>
              <Link href="/agendar" className="btn btn-light mt-6">
                Agendar consulta
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </aside>
      </section>

      {related.length > 0 && (
        <section aria-labelledby="relacionados" className="container-editorial mt-24 md:mt-32">
          <div className="flex flex-wrap items-end justify-between gap-6 border-t border-border pt-14 md:pt-20">
            <div>
              <p className="eyebrow">Continue lendo</p>
              <h2 id="relacionados" className="display-lg mt-5 text-carvao">
                Artigos <em>relacionados</em>
              </h2>
            </div>
            <Link href="/artigos" className="btn btn-outline">
              Ver a biblioteca completa
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-label="Artigos relacionados">
            {related.map((r) => (
              <li key={r.slug}>
                <ArticleCard
                  article={r}
                  areaTitle={r.areaSlug ? areaTitle.get(r.areaSlug) : null}
                  minutes={relatedMinutes.get(r.slug)}
                  showCta
                />
              </li>
            ))}
          </ul>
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
