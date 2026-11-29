import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Area } from "@/lib/content";

/**
 * Corpo da página de área (v3 — Relive):
 * - texto original da área (o 1º parágrafo em destaque, em Playfair);
 * - "Como esta área é lida": as quatro lentes da Responsividade Biológica™ em caixas internas no estilo
 *   do catálogo Relive (contornada / preenchida linho) — texto novo, genérico, em docs/redesign/copy-conteudo.md;
 * - card lateral fixo contornado: navegação da página + "Próximo passo" (carvão).
 */

export type AreaNavItem = { id: string; label: string };

const LENSES = [
  {
    title: "Desafio",
    text: "O que está exigindo mais do organismo hoje — rotina, sono, fase da vida, estresse, alimentação, medicamentos.",
    filled: false,
  },
  {
    title: "Adaptação",
    text: "Como o corpo vem compensando: o que os sintomas e os exames contam sobre esse esforço ao longo do tempo.",
    filled: true,
  },
  {
    title: "Recuperação",
    text: "O que precisa ser priorizado para que o organismo volte a encontrar uma faixa funcional.",
    filled: true,
  },
  {
    title: "Equilíbrio",
    text: "Acompanhamento contínuo, com ajustes do plano à medida que o organismo responde.",
    filled: false,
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
          <h2 className="eyebrow font-sans">Visão geral</h2>
          <div className="mt-8 space-y-6">
            {area.paragraphs.map((p, i) => (
              <p
                key={i}
                className={
                  i === 0
                    ? "font-display text-[1.55rem] leading-[1.3] text-carvao text-pretty md:text-[2rem]"
                    : "max-w-[68ch] text-[1.125rem] font-normal leading-[1.8] text-carvao-2 text-pretty"
                }
              >
                {p}
              </p>
            ))}
          </div>
        </div>

        <div id="como-e-lida" className="mt-20 scroll-mt-32 border-t border-border pt-14 md:mt-24 md:pt-16">
          <p className="caps-label">Responsividade Biológica™</p>
          <h2 data-reveal className="display-md mt-5 max-w-2xl text-carvao text-balance">
            Como esta área é <em>lida</em> na consulta
          </h2>
          <p data-reveal style={{ ["--d" as string]: "100ms" }} className="mt-4 max-w-2xl leading-relaxed text-cinza">
            Esta área não é avaliada isoladamente. A pergunta central é como o seu organismo está respondendo aos
            desafios — e o que ajuda a recuperar essa capacidade.
          </p>
          <ol data-stagger className="mt-10 grid gap-3 sm:grid-cols-2">
            {LENSES.map((l, i) => (
              <li
                key={l.title}
                style={{ ["--i" as string]: i }}
                className={`flex flex-col rounded-xl p-5 md:p-6 ${l.filled ? "bg-linho" : "border border-[#cfc4b6]"}`}
              >
                <span aria-hidden="true" className="caps-label tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-xl font-bold text-carvao md:text-2xl">{l.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-cinza">{l.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <aside className="lg:col-span-4">
        <div className="space-y-4 lg:sticky lg:top-28">
          <nav aria-label="Nesta página" className="hidden rounded-2xl border border-[#cfc4b6] bg-papel/60 p-3 lg:block">
            <p className="caps-label px-3 pb-3 pt-3">Nesta página</p>
            <ol className="space-y-0.5">
              {nav.map((n, i) => (
                <li key={n.id}>
                  <a
                    href={`#${n.id}`}
                    className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-cinza transition-colors hover:bg-linho hover:text-carvao"
                  >
                    <span
                      aria-hidden="true"
                      className="grid size-5 shrink-0 place-items-center rounded-full border border-[#cfc4b6] text-[0.62rem] tabular-nums"
                    >
                      {i + 1}
                    </span>
                    {n.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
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
  );
}
