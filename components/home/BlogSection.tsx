import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Area, ArticleSummary } from "@/lib/content";
import { SectionHeading } from "@/components/ui/SectionHeading";

const dateFmt = new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

function formatDate(iso: string | null) {
  if (!iso) return null;
  const date = new Date(`${iso.slice(0, 10)}T12:00:00Z`);
  return Number.isNaN(date.getTime()) ? null : dateFmt.format(date);
}

/**
 * Os 3 artigos revisados mais recentes (data de atualização/publicação, desempate pela ordem editorial).
 * Reforça a ligação interna home → artigos (objetivo nº 1 da cliente: SEO do blog).
 */
export function pickLatestReviewed(articles: ArticleSummary[], count = 3) {
  return articles
    .map((a, order) => ({ a, order, date: a.dateModified ?? a.datePublished ?? "" }))
    .filter((x) => x.a.medicalReviewStatus === "revisado")
    .sort((x, y) => (x.date === y.date ? x.order - y.order : x.date < y.date ? 1 : -1))
    .slice(0, count)
    .map((x) => x.a);
}

export function BlogSection({
  articles,
  areas,
}: {
  articles: ArticleSummary[];
  areas: Pick<Area, "slug" | "title">[];
}) {
  if (articles.length === 0) return null;
  const areaTitle = (slug: string | null) => areas.find((a) => a.slug === slug)?.title ?? "Saúde e metabolismo";

  return (
    <section className="container-editorial mt-24 md:mt-36">
      <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          eyebrow="Do blog"
          title="Leituras para compreender o próprio corpo."
          lead="Artigos de educação em saúde, com revisão médica, sobre metabolismo, músculo, sono, menopausa e longevidade."
        />
        <Link href="/artigos" className="group inline-flex items-center gap-2 text-sm text-foreground">
          <span className="link-grow">Ver todos os artigos</span>
          <ArrowRight size={14} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      <ul data-stagger className="grid gap-px overflow-hidden rounded-sm border border-border bg-border lg:grid-cols-3">
        {articles.map((a, i) => {
          const date = formatDate(a.dateModified ?? a.datePublished);
          return (
            <li key={a.slug} style={{ ["--i" as string]: i }} className="bg-background">
              <Link
                href={`/artigos/${a.slug}`}
                className="blog-card group relative flex h-full flex-col p-8 transition-colors duration-500 hover:bg-sand/70 md:p-10"
              >
                <span className="flex items-center justify-between gap-4">
                  <span className="eyebrow text-[0.62rem] text-cocoa/80">{areaTitle(a.areaSlug)}</span>
                  <span aria-hidden="true" className="numeral-outline text-4xl leading-none">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </span>
                <h3 className="mt-10 font-serif text-2xl leading-snug text-foreground text-balance md:text-[1.7rem]">
                  {a.title}
                </h3>
                <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{a.excerpt}</p>
                <span className="mt-auto flex items-center justify-between gap-4 pt-10 text-xs text-muted-foreground">
                  {date ? <span>Atualizado em {date}</span> : <span />}
                  <span className="inline-flex items-center gap-2 text-foreground">
                    <span className="link-grow">Ler artigo</span>
                    <ArrowRight size={13} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                  </span>
                </span>
                <span aria-hidden="true" className="blog-card__line" />
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
