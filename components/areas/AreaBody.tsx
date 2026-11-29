import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Area } from "@/lib/content";
import { ResponseCurve } from "@/components/ui/ResponseCurve";

/**
 * Corpo da página de área (redesign):
 * - navegação lateral fixa (âncoras das seções da página) + "Próximo passo" compacto;
 * - parágrafos originais da área (o 1º vira abertura em serifa com capitular);
 * - "Como esta área é lida": as quatro lentes da Responsividade Biológica™ (texto novo, genérico,
 *   registrado em docs/redesign/copy-conteudo.md).
 */

export type AreaNavItem = { id: string; label: string };

const LENSES = [
  {
    title: "Desafio",
    text: "O que está exigindo mais do organismo hoje — rotina, sono, fase da vida, estresse, alimentação, medicamentos.",
  },
  {
    title: "Adaptação",
    text: "Como o corpo vem compensando: o que os sintomas e os exames contam sobre esse esforço ao longo do tempo.",
  },
  {
    title: "Recuperação",
    text: "O que precisa ser priorizado para que o organismo volte a encontrar uma faixa funcional.",
  },
  {
    title: "Equilíbrio",
    text: "Acompanhamento contínuo, com ajustes do plano à medida que o organismo responde.",
  },
];

export function AreaBody({
  area,
  nav,
}: {
  area: Pick<Area, "paragraphs" | "title">;
  nav: AreaNavItem[];
}) {
  return (
    <section className="container-editorial grid gap-12 lg:grid-cols-12 lg:gap-16">
      <aside className="lg:col-span-3">
        <div className="lg:sticky lg:top-28 space-y-10">
          <nav aria-label="Nesta página" className="hidden lg:block">
            <p className="eyebrow">Nesta página</p>
            <ol className="mt-5 space-y-1 border-l border-border">
              {nav.map((n, i) => (
                <li key={n.id}>
                  <a
                    href={`#${n.id}`}
                    className="-ml-px flex gap-3 border-l border-transparent py-1.5 pl-4 text-sm text-muted-foreground transition-colors hover:border-gold hover:text-foreground"
                  >
                    <span aria-hidden="true" className="tabular-nums text-[0.7rem] pt-0.5 text-gold">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {n.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="rounded-sm border border-border bg-secondary/40 p-6">
            <p className="eyebrow">Próximo passo</p>
            <p className="mt-3 font-serif text-2xl text-foreground">Uma avaliação individualizada.</p>
            <Link href="/agendar" className="btn btn-primary mt-6 px-5 py-3">
              Agendar consulta
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </aside>

      <div className="min-w-0 lg:col-span-9 xl:col-span-8">
        <div id="visao-geral" className="scroll-mt-32">
          <p className="eyebrow flex items-center gap-3">
            <span className="text-gold">01</span>
            <span aria-hidden="true" className="h-px w-8 bg-gold/60" />
            Visão geral
          </p>
          <div className="area-prose mt-8 space-y-6 text-lg leading-relaxed text-muted-foreground">
            {area.paragraphs.map((p, i) => (
              <p
                key={i}
                className={
                  i === 0
                    ? "area-lead font-serif text-2xl leading-snug text-foreground text-pretty md:text-[2rem]"
                    : "text-pretty"
                }
              >
                {p}
              </p>
            ))}
          </div>
        </div>

        <div id="como-e-lida" className="mt-20 scroll-mt-32">
          <p className="eyebrow flex items-center gap-3">
            <span className="text-gold">02</span>
            <span aria-hidden="true" className="h-px w-8 bg-gold/60" />
            Responsividade Biológica™
          </p>
          <h2 data-reveal className="mt-5 font-serif text-3xl leading-tight text-foreground text-balance md:text-4xl">
            Como esta área é lida na consulta
          </h2>
          <p data-reveal style={{ ["--d" as string]: "100ms" }} className="mt-4 max-w-2xl text-muted-foreground">
            Esta área não é avaliada isoladamente. A pergunta central é como o seu organismo está respondendo aos
            desafios — e o que ajuda a recuperar essa capacidade.
          </p>
          <ResponseCurve labels className="mt-10 w-full" />
          <ol data-stagger className="mt-8 grid gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-2 xl:grid-cols-4">
            {LENSES.map((l, i) => (
              <li key={l.title} style={{ ["--i" as string]: i }} className="bg-background p-6">
                <span aria-hidden="true" className="numeral-outline text-5xl leading-none">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-serif text-2xl text-foreground">{l.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{l.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
