import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Area } from "@/lib/content";
import { AreaMotif } from "@/components/areas/AreaMotif";
import { areaTheme, GROUP_TITLE } from "@/components/areas/theme";
import { ButtonLink } from "@/components/ui/Button";
import { CountUp } from "@/components/ui/CountUp";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { AreasFilter } from "./AreasFilter";
import { consultationSteps, evaluationItems, pad2, responsivenessVerbs, symptoms, thoughts } from "./data";

const d = (ms: number): CSSProperties => ({ ["--d" as string]: `${ms}ms` });
const idx = (i: number): CSSProperties => ({ ["--i" as string]: i });

/* -------------------------------------------------------------------------- */
/* Bloco escuro: "Um novo olhar" + sintomas circulados à mão                  */
/* (eco do calendário de círculos desenhados do Relive Black November)         */
/* -------------------------------------------------------------------------- */

/** Três traçados "à mão" (laço que passa do ponto inicial), alternados entre os sintomas. */
const circlePaths = [
  "M24 14 C 70 2, 150 4, 184 20 C 204 32, 196 62, 160 72 C 116 82, 52 80, 20 66 C -2 56, 4 24, 34 12 C 48 7, 60 6, 74 6",
  "M168 12 C 120 0, 50 4, 18 22 C -4 36, 6 64, 46 73 C 96 82, 158 78, 186 62 C 204 50, 198 22, 160 12 C 150 10, 140 9, 126 9",
  "M40 10 C 90 0, 164 6, 190 30 C 204 46, 186 70, 140 76 C 92 82, 30 78, 10 56 C -4 40, 12 16, 52 9 C 60 8, 68 7, 78 7",
];

export function NewLookSection() {
  return (
    <section
      id="novo-olhar"
      aria-labelledby="novo-olhar-title"
      className="home-dark grain grain-dark relative isolate scroll-mt-28 bg-carvao text-creme"
    >
      <div className="container-editorial relative z-[2] grid gap-16 border-t border-creme/10 py-20 md:py-28 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <p data-reveal="fade" className="eyebrow !text-taupe-claro">
            Um novo olhar
          </p>
          <h2
            id="novo-olhar-title"
            data-reveal
            style={d(80)}
            className="mt-8 font-sans text-[clamp(2.3rem,4.4vw,3.6rem)] !font-light leading-[1.12] !tracking-[-0.01em] text-balance text-creme"
          >
            Talvez você não esteja fazendo tudo errado.
          </h2>
          <p data-reveal style={d(160)} className="mt-8 max-w-md text-base font-light leading-relaxed text-creme/70 md:text-lg">
            Você pode estar seguindo a dieta, treinando, usando medicamentos e tentando melhorar seu sono. Ainda assim, o
            peso não muda, a energia não volta e o corpo parece cada vez menos responsivo.
          </p>
          <p
            data-reveal
            style={d(240)}
            className="mt-8 max-w-md font-accent text-2xl italic leading-snug text-taupe-claro md:text-[1.75rem]"
          >
            Meu trabalho começa pela investigação daquilo que pode estar interferindo nessa resposta.
          </p>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <div className="flex items-end justify-between gap-6 border-b border-creme/15 pb-5">
            <div>
              <p className="text-[0.7rem] font-medium uppercase tracking-[0.28em] text-taupe-claro">
                Sintomas que se acumulam
              </p>
              <h2 id="sintomas-title" className="mt-3 font-sans text-2xl !font-light uppercase !tracking-[0.28em] text-creme md:text-3xl">
                O que mudou no seu <em className="normal-case !tracking-normal">corpo</em>?
              </h2>
            </div>
            <span aria-hidden="true" className="shrink-0 font-sans text-xl font-light tracking-[0.12em] text-creme/50">
              {symptoms.length}/{symptoms.length}
            </span>
          </div>

          <ul data-draw className="home-circles mt-8 grid grid-cols-2 gap-x-3 gap-y-4 sm:grid-cols-3">
            {symptoms.map((s, i) => (
              <li key={s} className="home-circle relative grid min-h-[5.25rem] place-items-center px-5 py-4 text-center">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 200 80"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
                >
                  <path
                    d={circlePaths[i % circlePaths.length]}
                    pathLength={1}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                    style={d(120 + i * 90)}
                  />
                </svg>
                <span className="relative text-[0.95rem] font-light leading-snug text-creme md:text-base">{s}</span>
              </li>
            ))}
          </ul>

          <p className="mt-8 max-w-lg text-sm font-light leading-relaxed text-creme/60">
            Sinais que parecem isolados costumam caminhar juntos. Reconhecer quais deles fazem parte da sua rotina já é
            um ponto de partida para a consulta.
          </p>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Responsividade Biológica™ — título + lista numerada fina                    */
/* -------------------------------------------------------------------------- */
export function ConceptSection() {
  return (
    <section aria-labelledby="conceito-title" className="container-editorial pt-24 md:pt-32">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <p data-reveal="fade" className="eyebrow">
            Conceito autoral
          </p>
          <h2 id="conceito-title" data-reveal style={d(80)} className="home-title mt-8 text-balance">
            Um corpo saudável é um corpo capaz de <em>responder</em>.
          </h2>
          <p data-reveal style={d(160)} className="mt-8 max-w-xl text-lg font-light leading-relaxed text-cinza">
            A <strong className="font-medium text-carvao">Responsividade Biológica™</strong> é a capacidade do organismo
            de responder aos desafios da vida, adaptar-se a eles, recuperar-se após eles e encontrar o caminho de volta ao
            equilíbrio.
          </p>
          <div data-reveal style={d(220)} className="mt-10">
            <ButtonLink href="/responsividade-biologica">Entenda o conceito completo</ButtonLink>
          </div>
        </div>

        <div className="lg:col-span-6">
          <ol data-stagger aria-label="O que a Responsividade Biológica™ descreve" className="border-t border-border">
            {responsivenessVerbs.map((v, i) => (
              <li
                key={v}
                style={idx(i)}
                className="flex items-baseline gap-6 border-b border-border py-5 md:gap-10 md:py-6"
              >
                <span aria-hidden="true" className="w-8 shrink-0 text-sm font-medium tabular-nums text-cinza">
                  {pad2(i)}.
                </span>
                <span className="font-display text-[clamp(1.6rem,2.8vw,2.4rem)] font-semibold leading-tight text-carvao">
                  {v}
                </span>
              </li>
            ))}
          </ol>

          <p className="mt-10 rounded-2xl border border-border p-6 text-sm font-light leading-relaxed text-cinza">
            <span className="mb-2 block text-[0.68rem] font-medium uppercase tracking-[0.24em] text-[#5e574e]">
              Nota
            </span>
            A Responsividade Biológica™ é uma estrutura conceitual autoral de organização clínica e educação em saúde. Não
            representa uma especialidade médica, um diagnóstico oficial, um exame validado ou garantia de resultado.
          </p>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Avaliação — card creme com caixas internas (contorno / linho)               */
/* -------------------------------------------------------------------------- */
export function EvaluationSection() {
  return (
    <section aria-labelledby="avaliacao-title" className="container-editorial pt-24 md:pt-32">
      <div className="home-card p-6 md:p-12 lg:p-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p data-reveal="fade" className="eyebrow">
              Avaliação
            </p>
            <h2 id="avaliacao-title" data-reveal style={d(80)} className="home-title mt-8 text-balance">
              A medicina não deve olhar apenas para o que você <em>tem</em>.
            </h2>
          </div>
          <p
            data-reveal
            style={d(160)}
            className="font-accent text-2xl italic leading-snug text-cinza md:text-3xl lg:col-span-5"
          >
            Ela também precisa compreender como seu corpo responde.
          </p>
        </div>

        <ol data-stagger aria-label="O que é considerado na avaliação" className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
          {evaluationItems.map((item, i) => (
            <li
              key={item}
              style={idx(i % 8)}
              className={`rounded-xl px-4 py-4 md:px-5 ${i % 2 ? "bg-linho" : "border border-border bg-papel"}`}
            >
              <span aria-hidden="true" className="block text-[0.68rem] font-medium uppercase tracking-[0.24em] text-[#5e574e]">
                {pad2(i)}
              </span>
              <span className="mt-1.5 block text-base font-normal text-carvao">{item}</span>
            </li>
          ))}
        </ol>

        <p className="mt-8 max-w-xl text-sm font-light leading-relaxed text-cinza">
          Na avaliação, estas doze dimensões são lidas em conjunto — porque nenhuma delas, sozinha, explica como você está.
        </p>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Como funciona a primeira consulta — cards creme numerados                   */
/* -------------------------------------------------------------------------- */
export function ConsultationSection() {
  return (
    <section aria-labelledby="consulta-title" className="container-editorial pt-24 md:pt-32">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-6">
          <p data-reveal="fade" className="eyebrow">
            Primeira consulta
          </p>
          <h2 id="consulta-title" data-reveal style={d(80)} className="home-title mt-8 text-balance">
            Como funciona a <em>primeira consulta</em>
          </h2>
          <p data-reveal style={d(160)} className="mt-6 max-w-md text-lg font-light leading-relaxed text-cinza">
            Um encontro pensado para compreender o contexto antes de qualquer conduta.
          </p>
        </div>
        <div data-reveal="mask" className="lg:col-span-6">
          <ImageSlot
            id="home-consultorio"
            tone="sand"
            aspect="16/10"
            frameClassName="rounded-2xl shadow-[0_30px_60px_-35px_rgb(34_33_30/0.45)]"
            sizes="(min-width: 1320px) 620px, (min-width: 1024px) 48vw, 100vw"
            suggestion="Mesa do consultório na Relive: caderno aberto, caneta e exames impressos; duas cadeiras frente a frente; luz natural suave da janela, lente 35 mm, sem pessoas; tons neutros quentes."
            alt="Mesa do consultório da Relive Med Clinic preparada para uma consulta, com caderno, exames e duas cadeiras frente a frente"
          />
        </div>
      </div>

      <ol data-stagger className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {consultationSteps.map((s, i) => (
          <li key={s.title} style={idx(i)} className="home-card flex flex-col p-6 md:p-7">
            <span className="flex items-center justify-between gap-3">
              <span className="text-[0.68rem] font-medium uppercase tracking-[0.26em] text-[#5e574e]">Etapa</span>
              <span aria-hidden="true" className="home-pill">
                {pad2(i)}
              </span>
            </span>
            <h3 className="mt-10 text-2xl font-bold text-carvao">{s.title}</h3>
            <p className="mt-3 text-[0.95rem] font-light leading-relaxed text-cinza">{s.text}</p>
          </li>
        ))}
      </ol>
      <p className="mt-8 text-sm font-light text-cinza">
        A duração, os exames solicitados e o plano variam conforme cada caso.{" "}
        <Link href="/agendar" className="font-normal text-carvao underline decoration-taupe underline-offset-4 hover:decoration-2">
          Veja como agendar
        </Link>
        .
      </p>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Áreas de interesse — catálogo com filtros em pílula ("30 dias, muitos cuidados") */
/* -------------------------------------------------------------------------- */
type AreaCard = Pick<Area, "slug" | "title" | "short">;

const featuredAreas: Record<string, { tone: "cream" | "sand" | "graphite"; suggestion: string; alt: string }> = {
  "emagrecimento-e-saude-metabolica": {
    tone: "cream",
    suggestion:
      "Prato equilibrado sobre mesa de linho cru, vista de cima, luz natural difusa, paleta neutra (creme, bege, verde discreto do alimento); sem balança nem fita métrica.",
    alt: "Refeição equilibrada sobre mesa de linho clara, em luz natural",
  },
  "menopausa-e-saude-da-mulher": {
    tone: "graphite",
    suggestion:
      "Mulher de 50 e poucos anos caminhando ao ar livre ao entardecer, plano médio, luz quente lateral, expressão serena; tratamento de cor dessaturado e quente.",
    alt: "Mulher na faixa dos 50 anos caminhando ao ar livre ao entardecer, com expressão serena",
  },
  "composicao-corporal": {
    tone: "sand",
    suggestion:
      "Detalhe de mãos femininas segurando halteres leves em estúdio claro de paredes bege, luz suave, foco no gesto — sem exposição do corpo.",
    alt: "Mãos femininas segurando halteres leves durante um exercício de força, em ambiente claro",
  },
};

const neutralMotif = {
  ["--m1" as string]: "var(--taupe-claro)",
  ["--m2" as string]: "var(--creme-2)",
  ["--m3" as string]: "var(--carvao-2)",
} as CSSProperties;

export function AreasSection({ areas }: { areas: AreaCard[] }) {
  const items = areas.map((a) => ({ ...a, group: areaTheme(a.slug).group }));
  const groups = [...new Set(items.map((a) => a.group))].map((g) => ({
    id: g,
    title: GROUP_TITLE[g],
    count: items.filter((a) => a.group === g).length,
  }));

  return (
    <section aria-labelledby="areas-title" className="container-editorial pt-24 md:pt-32">
      <div className="flex flex-wrap items-end justify-between gap-8">
        <div className="max-w-3xl">
          <p data-reveal="fade" className="eyebrow">
            Áreas de interesse e acompanhamento
          </p>
          <h2 id="areas-title" data-reveal style={d(80)} className="home-title mt-8 text-balance">
            Minhas principais áreas de interesse <em>clínico</em>.
          </h2>
        </div>
        <ButtonLink href="/areas-de-atuacao" variant="outline">
          Ver todas as áreas
        </ButtonLink>
      </div>

      <AreasFilter total={items.length} groups={groups}>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((a, i) => {
            const f = featuredAreas[a.slug];
            return (
              <li key={a.slug} data-group={a.group} className="min-w-0">
                <Link href={`/areas/${a.slug}`} className="home-card group flex h-full flex-col overflow-hidden">
                  <div className="img-zoom overflow-hidden">
                    {f ? (
                      <ImageSlot
                        id={`home-area-${a.slug}`}
                        tone={f.tone}
                        aspect="4/3"
                        frameClassName="rounded-none"
                        sizes="(min-width: 1320px) 420px, (min-width: 1024px) 31vw, (min-width: 640px) 48vw, 100vw"
                        suggestion={f.suggestion}
                        alt={f.alt}
                      />
                    ) : (
                      <div aria-hidden="true" className="relative aspect-[4/3] bg-linho" style={neutralMotif}>
                        <div data-slot-art className="absolute inset-0">
                          <AreaMotif motif={areaTheme(a.slug).motif} className="absolute inset-0 h-full w-full opacity-70" />
                        </div>
                        <span className="absolute bottom-4 left-5 font-display text-5xl font-semibold text-carvao/80">
                          {pad2(i)}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <span className="flex items-center justify-between gap-3">
                      <span className="text-[0.68rem] font-medium uppercase tracking-[0.24em] text-[#5e574e]">
                        {GROUP_TITLE[a.group]}
                      </span>
                      <span aria-hidden="true" className="home-pill">
                        {pad2(i)}
                      </span>
                    </span>
                    <h3 className="mt-5 text-[1.6rem] font-bold leading-tight text-carvao">{a.title}</h3>
                    <p className="mb-7 mt-3 line-clamp-3 text-[0.95rem] font-light leading-relaxed text-cinza">{a.short}</p>
                    <span className="home-wide-btn mt-auto">
                      Conhecer a área
                      <ArrowRight size={14} aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </AreasFilter>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Sobre — foto grande arredondada + texto + caixas de fatos                   */
/* -------------------------------------------------------------------------- */
export function AboutSection({ areaCount, articleCount }: { areaCount: number; articleCount: number }) {
  const facts = [
    { to: 2005, label: "Ano de formação em Medicina", text: "Formada em Medicina pela UNIMES", dur: 1800, filled: false },
    { to: areaCount, label: "Áreas de interesse clínico", text: "Áreas de interesse clínico", dur: 1600, filled: true },
    { to: articleCount, label: "Artigos publicados", text: "Artigos de educação em saúde", dur: 1600, filled: false },
  ];
  return (
    <section aria-labelledby="sobre-title" className="container-editorial pt-24 md:pt-32">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
        <figure className="lg:col-span-5">
          <div
            data-reveal="mask"
            className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-linho shadow-[0_40px_80px_-45px_rgb(34_33_30/0.55)]"
          >
            <Image
              src="/images/marcela-office.jpg"
              alt="Dra. Marcela Verbena estudando no consultório da Relive Med Clinic"
              width={1080}
              height={1920}
              sizes="(min-width: 1320px) 520px, (min-width: 1024px) 40vw, 100vw"
              className="absolute inset-0 h-full w-full object-cover object-[50%_30%]"
            />
          </div>
          <figcaption className="mt-4 text-[0.68rem] font-medium uppercase tracking-[0.24em] text-[#5e574e]">
            Médica · CRM-SP 121036
          </figcaption>
        </figure>

        <div className="lg:col-span-7">
          <p data-reveal="fade" className="eyebrow">
            Conheça a Dra. Marcela
          </p>
          <h2 id="sobre-title" data-reveal style={d(80)} className="home-title mt-8 text-balance">
            Uma médica com uma pergunta que orientou toda a sua <em>trajetória</em>.
          </h2>
          <div className="mt-8 max-w-2xl space-y-4 text-[1.05rem] font-light leading-relaxed text-cinza">
            <p data-reveal style={d(150)}>
              A Dra. Marcela Verbena é médica, formada em 2005 pela Universidade Metropolitana de Santos — UNIMES,
              fundadora e diretora médica da Relive Med Clinic.
            </p>
            <p data-reveal style={d(220)}>
              Ao longo de sua trajetória, passou a investigar por que algumas pessoas respondem bem às mudanças de
              alimentação, exercício e tratamentos, enquanto outras permanecem estagnadas mesmo se esforçando.
            </p>
            <p data-reveal style={d(290)}>
              Essa inquietação deu origem à Responsividade Biológica™, estrutura conceitual que integra metabolismo,
              recuperação, saúde hormonal, sono, músculos, inflamação, comportamento e estilo de vida.
            </p>
          </div>

          <dl data-stagger className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {facts.map((f, i) => (
              <div
                key={f.label}
                style={idx(i)}
                className={`rounded-xl px-5 py-5 ${f.filled ? "bg-linho" : "border border-border bg-papel"}`}
              >
                <dt className="sr-only">{f.label}</dt>
                <dd className="font-display text-4xl font-semibold text-carvao">
                  <CountUp to={f.to} duration={f.dur} />
                </dd>
                <dd className="mt-2 text-sm font-light leading-snug text-cinza">{f.text}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-10">
            <ButtonLink href="/sobre">Conheça minha história</ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Meu pensamento — lista numerada fina, frases em Playfair itálico            */
/* -------------------------------------------------------------------------- */
export function ThoughtsSection() {
  return (
    <section aria-labelledby="pensamento-title" className="container-editorial pt-24 md:pt-32">
      <div className="border-t border-border pt-16 md:pt-20">
        <p data-reveal="fade" className="eyebrow">
          Meu pensamento
        </p>
        <h2 id="pensamento-title" data-reveal style={d(80)} className="home-title mt-8 max-w-4xl text-balance">
          Ideias que orientam a forma como eu escuto, avalio e <em>acompanho</em>.
        </h2>
        <ol data-stagger className="mt-12 grid gap-x-16 md:grid-cols-2">
          {thoughts.map((t, i) => (
            <li key={t} style={idx(i)} className="flex items-baseline gap-5 border-b border-border py-5">
              <span aria-hidden="true" className="w-7 shrink-0 text-sm font-medium tabular-nums text-cinza">
                {i + 1}.
              </span>
              <span className="font-accent text-[1.45rem] italic leading-snug text-carvao md:text-[1.7rem]">{t}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
