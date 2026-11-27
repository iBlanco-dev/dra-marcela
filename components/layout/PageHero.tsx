import type { ReactNode } from "react";

/** Réplica do componente `F` (PageShell original): hero padrão das páginas internas. */
export function PageHero({ eyebrow, title, lead }: { eyebrow?: ReactNode; title: ReactNode; lead?: ReactNode }) {
  return (
    <section className="container-editorial pt-16 pb-14 md:pt-24 md:pb-20">
      {eyebrow && <p className="eyebrow mb-6">{eyebrow}</p>}
      <h1 className="font-serif text-4xl md:text-6xl leading-[1.05] max-w-4xl text-foreground">{title}</h1>
      {lead && <p className="mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed">{lead}</p>}
      <div className="hairline mt-12" />
    </section>
  );
}
