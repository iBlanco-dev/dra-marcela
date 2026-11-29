import { Children, isValidElement, type ReactNode } from "react";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { PageHero } from "@/components/layout/PageHero";
import { LegalToc, type TocItem } from "@/components/legal/LegalToc";
import type { Crumb } from "@/lib/seo/jsonld";

/** "1. Natureza do conteúdo" → { num: "1", label: "Natureza do conteúdo", id: "natureza-do-conteudo" } */
function parseTitle(title: ReactNode): TocItem | null {
  if (typeof title !== "string") return null;
  const m = /^(\d+)\.\s*(.+)$/.exec(title.trim());
  const num = m ? m[1] : "";
  const label = m ? m[2] : title.trim();
  const id = label
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return { id, num, label };
}

/**
 * Páginas institucionais (privacidade, termos, aviso médico):
 * trilha + hero + sumário fixo (desktop) / recolhível (mobile) + seções numeradas
 * + "Última atualização" + nota de versão inicial. Texto jurídico intacto.
 */
export function LegalPage({
  eyebrow = "Documentos institucionais",
  title,
  lead,
  crumbs,
  updatedAt,
  children,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  crumbs: Crumb[];
  updatedAt: string;
  children: ReactNode;
}) {
  const toc: TocItem[] = Children.toArray(children)
    .filter((c) => isValidElement<{ title: ReactNode }>(c) && c.type === LegalSection)
    .map((c) => parseTitle((c as { props: { title: ReactNode } }).props.title))
    .filter((t): t is TocItem => t !== null);

  return (
    <>
      <Breadcrumb items={crumbs} />
      <PageHero eyebrow={eyebrow} title={title} lead={lead}>
        <p className="tag bg-paper text-forest">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-clay" />
          Última atualização: {updatedAt}
        </p>
      </PageHero>
      <section className="container-editorial">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          {toc.length > 0 && (
            <aside className="hidden lg:col-span-4 lg:block xl:col-span-3">
              <div className="sticky top-28">
                <LegalToc items={toc} />
              </div>
            </aside>
          )}

          <div className={`min-w-0 ${toc.length > 0 ? "lg:col-span-8 xl:col-span-9" : "lg:col-span-12"}`}>
            {toc.length > 0 && (
              <details className="legal-details card-sage group overflow-hidden lg:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-sm font-medium text-forest">
                  <span>Neste documento · {toc.length} seções</span>
                  <span
                    aria-hidden="true"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-forest text-cream transition-transform duration-300 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <ol className="grid gap-1 px-3 pb-4 text-sm">
                  {toc.map((it) => (
                    <li key={it.id}>
                      <a
                        href={`#${it.id}`}
                        className="flex items-start gap-3 rounded-2xl px-3 py-2.5 text-forest/80 transition-colors hover:bg-paper hover:text-forest"
                      >
                        <span
                          aria-hidden="true"
                          className="inline-flex h-6 min-w-6 shrink-0 items-center justify-center rounded-full bg-paper text-[0.7rem] tabular-nums text-moss"
                        >
                          {it.num || "•"}
                        </span>
                        <span className="pt-0.5">{it.label}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </details>
            )}

            <div className="legal-body mt-6 space-y-4 text-[1.05rem] leading-[1.8] text-muted-foreground lg:mt-0">
              {children}
            </div>

            <div className="card-blush mt-6 flex gap-4 p-7 text-sm leading-relaxed text-forest/80 md:p-9">
              <span aria-hidden="true" className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-clay" />
              <p>
                Documento em versão inicial, sujeito a revisão editorial e jurídica. Em caso de dúvida sobre qualquer ponto
                deste texto, entre em contato pelos canais indicados na página de agendamento.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/** Seção numerada de um documento institucional, em card (número em bolinha; o h2 mantém "1. Título"). */
export function LegalSection({ title, children }: { title: ReactNode; children: ReactNode }) {
  const parsed = parseTitle(title);
  if (!parsed) {
    return (
      <div className="card-soft p-7 md:p-10">
        <h2 className="display-md text-forest">{title}</h2>
        <div className="mt-5 space-y-4">{children}</div>
      </div>
    );
  }
  return (
    <section
      id={parsed.id}
      aria-labelledby={`${parsed.id}-h`}
      data-reveal="fade"
      className="legal-section card-soft scroll-mt-28 p-7 md:p-10"
    >
      <div className="flex items-start gap-4 md:gap-5">
        {parsed.num && (
          <span
            aria-hidden="true"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sage-soft font-display text-base font-medium tabular-nums text-moss md:h-12 md:w-12 md:text-lg"
          >
            {parsed.num.padStart(2, "0")}
          </span>
        )}
        <h2 id={`${parsed.id}-h`} className="display-md pt-1 text-forest md:pt-1.5">
          {parsed.num && <span className="sr-only">{parsed.num}. </span>}
          {parsed.label}
        </h2>
      </div>
      <div className="mt-5 space-y-4 md:mt-6 md:pl-[4.25rem]">{children}</div>
    </section>
  );
}
