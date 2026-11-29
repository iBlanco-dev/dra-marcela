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
      <PageHero eyebrow={eyebrow} title={title} lead={lead} />
      <section className="container-editorial">
        <div className="grid gap-12 lg:grid-cols-12">
          {toc.length > 0 && (
            <aside className="hidden lg:col-span-3 lg:block">
              <div className="sticky top-28">
                <LegalToc items={toc} />
              </div>
            </aside>
          )}

          <div className="min-w-0 lg:col-span-8 lg:col-start-5">
            <p className="flex items-center gap-3 text-sm text-muted-foreground">
              <span aria-hidden="true" className="inline-block h-1.5 w-1.5 rounded-full bg-gold" />
              Última atualização: {updatedAt}
            </p>

            {toc.length > 0 && (
              <details className="legal-details group mt-8 rounded-sm border border-border bg-sand/60 lg:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-4 text-sm text-foreground">
                  <span className="eyebrow text-foreground/80">Neste documento · {toc.length} seções</span>
                  <span aria-hidden="true" className="text-gold transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <ol className="space-y-2 border-t border-border px-5 py-4 text-sm">
                  {toc.map((it) => (
                    <li key={it.id}>
                      <a href={`#${it.id}`} className="flex gap-3 text-muted-foreground hover:text-foreground">
                        <span aria-hidden="true" className="w-5 shrink-0 text-[0.7rem] tabular-nums text-gold-deep pt-[0.15rem]">
                          {it.num.padStart(2, "0")}
                        </span>
                        {it.label}
                      </a>
                    </li>
                  ))}
                </ol>
              </details>
            )}

            <div className="legal-body mt-12 max-w-[68ch] space-y-14 text-[1.05rem] leading-[1.8] text-muted-foreground">
              {children}
            </div>

            <div className="mt-16 max-w-[68ch] border-l-2 border-gold/60 bg-sand/60 py-6 pl-6 pr-6 text-sm italic leading-relaxed text-muted-foreground">
              Documento em versão inicial, sujeito a revisão editorial e jurídica. Em caso de dúvida sobre qualquer ponto deste
              texto, entre em contato pelos canais indicados na página de agendamento.
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/** Seção numerada de um documento institucional (numeral vazado à esquerda; o h2 mantém "1. Título"). */
export function LegalSection({ title, children }: { title: ReactNode; children: ReactNode }) {
  const parsed = parseTitle(title);
  if (!parsed) {
    return (
      <div>
        <h2 className="font-serif text-2xl md:text-3xl text-foreground">{title}</h2>
        <div className="mt-4 space-y-4">{children}</div>
      </div>
    );
  }
  return (
    <section
      id={parsed.id}
      aria-labelledby={`${parsed.id}-h`}
      data-reveal="fade"
      className="legal-section grid scroll-mt-28 grid-cols-[2.75rem_1fr] gap-x-4 border-t border-border pt-8 md:grid-cols-[4.5rem_1fr] md:gap-x-6"
    >
      <span aria-hidden="true" className="numeral-outline select-none text-[2.6rem] leading-none md:text-6xl">
        {parsed.num.padStart(2, "0")}
      </span>
      <div className="min-w-0">
        <h2 id={`${parsed.id}-h`} className="font-serif text-2xl leading-tight text-foreground md:text-3xl">
          {parsed.num && <span className="sr-only">{parsed.num}. </span>}
          {parsed.label}
        </h2>
        <div className="mt-4 space-y-4">{children}</div>
      </div>
    </section>
  );
}
