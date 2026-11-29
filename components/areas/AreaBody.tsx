import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Area } from "@/lib/content";

/**
 * Corpo da página de área (v2):
 * - texto original da área (o 1º parágrafo em destaque, em Bricolage);
 * - "Como esta área é lida": as quatro lentes da Responsividade Biológica™ em bento de cards tonais
 *   (texto novo, genérico, registrado em docs/redesign/copy-conteudo.md);
 * - card lateral fixo: navegação da página + "Próximo passo".
 */

export type AreaNavItem = { id: string; label: string };

const LENSES = [
  {
    title: "Desafio",
    text: "O que está exigindo mais do organismo hoje — rotina, sono, fase da vida, estresse, alimentação, medicamentos.",
    cls: "card-soft md:col-span-4",
    num: "bg-sage-soft text-forest",
  },
  {
    title: "Adaptação",
    text: "Como o corpo vem compensando: o que os sintomas e os exames contam sobre esse esforço ao longo do tempo.",
    cls: "card-sage md:col-span-2",
    num: "bg-paper text-forest",
  },
  {
    title: "Recuperação",
    text: "O que precisa ser priorizado para que o organismo volte a encontrar uma faixa funcional.",
    cls: "card-blush md:col-span-2",
    num: "bg-paper text-forest",
  },
  {
    title: "Equilíbrio",
    text: "Acompanhamento contínuo, com ajustes do plano à medida que o organismo responde.",
    cls: "card-moss md:col-span-4",
    num: "bg-cream/15 text-cream",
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
    <section className="container-editorial mt-16 grid gap-12 md:mt-24 lg:grid-cols-12 lg:gap-16">
      <div className="min-w-0 lg:col-span-8">
        <div id="visao-geral" className="scroll-mt-32">
          <h2 className="tag tag-dot font-sans tracking-normal">Visão geral</h2>
          <div className="mt-8 space-y-6">
            {area.paragraphs.map((p, i) => (
              <p
                key={i}
                className={
                  i === 0
                    ? "font-display text-[1.6rem] leading-[1.25] tracking-[-0.025em] text-forest text-pretty md:text-[2.1rem]"
                    : "max-w-[68ch] text-[1.125rem] leading-[1.8] text-forest/80 text-pretty"
                }
              >
                {p}
              </p>
            ))}
          </div>
        </div>

        <div id="como-e-lida" className="mt-20 scroll-mt-32 md:mt-24">
          <p className="tag tag-clay">Responsividade Biológica™</p>
          <h2 data-reveal className="display-md mt-5 max-w-2xl text-forest text-balance">
            Como esta área é <em className="text-[oklch(48%_0.035_75)]">lida</em> na consulta
          </h2>
          <p data-reveal style={{ ["--d" as string]: "100ms" }} className="mt-4 max-w-2xl text-muted-foreground">
            Esta área não é avaliada isoladamente. A pergunta central é como o seu organismo está respondendo aos
            desafios — e o que ajuda a recuperar essa capacidade.
          </p>
          <ol data-stagger className="bento mt-10">
            {LENSES.map((l, i) => (
              <li key={l.title} style={{ ["--i" as string]: i }} className={`${l.cls} flex min-h-[13rem] flex-col p-6 md:p-7`}>
                <span
                  aria-hidden="true"
                  className={`grid size-9 place-items-center rounded-full text-sm font-medium tabular-nums ${l.num}`}
                >
                  {i + 1}
                </span>
                <h3 className="mt-auto pt-8 text-2xl">{l.title}</h3>
                <p className={`mt-2 text-[0.95rem] leading-relaxed ${l.cls.includes("card-moss") ? "text-cream/80" : "text-forest/75"}`}>
                  {l.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <aside className="lg:col-span-4">
        <div className="space-y-4 lg:sticky lg:top-28">
          <nav aria-label="Nesta página" className="card-soft hidden p-3 lg:block">
            <p className="px-3 pb-2 pt-3 text-sm font-medium text-forest">Nesta página</p>
            <ol className="space-y-0.5">
              {nav.map((n, i) => (
                <li key={n.id}>
                  <a
                    href={`#${n.id}`}
                    className="flex items-center gap-3 rounded-[1rem] px-3 py-2 text-sm text-forest/75 transition-colors hover:bg-mist hover:text-forest"
                  >
                    <span
                      aria-hidden="true"
                      className="grid size-5 shrink-0 place-items-center rounded-full bg-mist text-[0.62rem] tabular-nums text-forest/60"
                    >
                      {i + 1}
                    </span>
                    {n.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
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
  );
}
