import type { ReactNode } from "react";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { PageHero } from "@/components/layout/PageHero";
import type { Crumb } from "@/lib/seo/jsonld";

/**
 * Réplica do componente `Tl` original (páginas institucionais: privacidade, termos, aviso médico):
 * trilha + hero + seções numeradas + "Última atualização" + nota de versão inicial.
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
  return (
    <>
      <Breadcrumb items={crumbs} />
      <PageHero eyebrow={eyebrow} title={title} lead={lead} />
      <section className="container-editorial max-w-3xl space-y-8 text-muted-foreground leading-relaxed">
        <p className="text-sm">Última atualização: {updatedAt}</p>
        {children}
      </section>
      <section className="container-editorial mt-16">
        <div className="max-w-3xl rounded-sm border border-border bg-secondary/40 p-6 text-sm italic text-muted-foreground">
          Documento em versão inicial, sujeito a revisão editorial e jurídica. Em caso de dúvida sobre qualquer ponto deste
          texto, entre em contato pelos canais indicados na página de agendamento.
        </div>
      </section>
    </>
  );
}

/** Réplica do componente `El` original: seção numerada de um documento institucional. */
export function LegalSection({ title, children }: { title: ReactNode; children: ReactNode }) {
  return (
    <div>
      <h2 className="font-serif text-2xl text-foreground">{title}</h2>
      <div className="mt-3 space-y-3">{children}</div>
    </div>
  );
}
