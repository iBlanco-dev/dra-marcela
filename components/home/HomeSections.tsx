import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  ArrowUpRight,
  BadgeCheck,
  BatteryLow,
  Dumbbell,
  Flower2,
  Footprints,
  Info,
  Layers,
  RefreshCcw,
  Scale,
  Waypoints,
} from "lucide-react";
import type { Area } from "@/lib/content";
import { AreaMotif } from "@/components/areas/AreaMotif";
import { areaTheme } from "@/components/areas/theme";
import { ButtonLink } from "@/components/ui/Button";
import { CountUp } from "@/components/ui/CountUp";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { ResponseCurve } from "@/components/ui/ResponseCurve";
import {
  consultationSteps,
  evaluationItems,
  pad2,
  responsivenessVerbs,
  symptomGroups,
  thoughts,
} from "./data";

const d = (ms: number): CSSProperties => ({ ["--d" as string]: `${ms}ms` });
const idx = (i: number): CSSProperties => ({ ["--i" as string]: i });

/* -------------------------------------------------------------------------- */
/* Um novo olhar + O que mudou no seu corpo? (lista compacta de sintomas)      */
/* -------------------------------------------------------------------------- */
const symptomIcons = {
  metabolismo: Scale,
  musculo: Dumbbell,
  hormonios: Flower2,
  energia: BatteryLow,
} as const;

export function NewLookSection() {
  return (
    <section id="novo-olhar" className="container-editorial mt-24 scroll-mt-28 md:mt-32">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
        <div className="lg:col-span-7">
          <p data-reveal="fade" className="tag tag-dot">
            Um novo olhar
          </p>
          <h2 data-reveal style={d(80)} className="display-lg mt-6 text-balance">
            Talvez você não esteja fazendo tudo <em className="text-clay">errado</em>.
          </h2>
        </div>
        <div className="lg:col-span-5">
          <p data-reveal style={d(160)} className="lead text-pretty">
            Você pode estar seguindo a dieta, treinando, usando medicamentos e tentando melhorar seu sono. Ainda assim, o
            peso não muda, a energia não volta e o corpo parece cada vez menos responsivo.
          </p>
        </div>
      </div>

      <p
        data-reveal
        style={d(200)}
        className="card-clay home-statement mt-12 px-7 py-8 font-display text-2xl leading-snug tracking-[-0.03em] text-balance md:mt-16 md:px-12 md:py-12 md:text-4xl"
      >
        Meu trabalho começa pela investigação daquilo que pode estar interferindo nessa resposta.
      </p>
    </section>
  );
}

export function SymptomsSection() {
  return (
    <section aria-labelledby="sintomas-title" className="container-editorial mt-24 md:mt-32">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <p data-reveal="fade" className="tag tag-dot">
              Sintomas que se acumulam
            </p>
            <h2 id="sintomas-title" data-reveal style={d(80)} className="display-xl mt-6 text-balance">
              O que mudou no seu <em className="text-clay">corpo</em>?
            </h2>
            <p data-reveal style={d(160)} className="mt-6 max-w-md text-base leading-relaxed text-muted-foreground">
              Sinais que parecem isolados costumam caminhar juntos. Reconhecer quais deles fazem parte da sua rotina já é
              um ponto de partida para a consulta.
            </p>
            <Link
              href="/agendar"
              data-reveal
              style={d(220)}
              className="card-clay group mt-8 flex max-w-md items-center justify-between gap-6 px-6 py-5"
            >
              <span className="font-display text-xl leading-tight tracking-[-0.03em] text-balance">
                Reconhece algum destes sinais?
                <span className="mt-1 block font-sans text-sm font-medium tracking-normal text-cream/80">
                  Agendar uma avaliação
                </span>
              </span>
              <span aria-hidden="true" className="arrow-dot shrink-0 bg-cream! text-forest!">
                <ArrowUpRight size={16} />
              </span>
            </Link>
          </div>
        </div>

        <ul className="card-soft divide-y divide-forest/10 px-5 md:px-8 lg:col-span-7">
          {symptomGroups.map((g, i) => {
            const Icon = symptomIcons[g.key];
            return (
              <li
                key={g.key}
                data-reveal
                style={d(120 + i * 80)}
                className="grid gap-4 py-6 sm:grid-cols-[13rem_1fr] sm:items-start md:py-7"
              >
                <h3 className="flex items-center gap-3 text-lg leading-tight">
                  <span
                    aria-hidden="true"
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-forest/[0.06] text-moss"
                  >
                    <Icon size={18} strokeWidth={1.6} />
                  </span>
                  {g.title}
                </h3>
                <ul className="flex flex-wrap gap-2 sm:pt-1.5">
                  {g.items.map((s) => (
                    <li key={s} className="rounded-full bg-mist px-3.5 py-1.5 text-sm text-forest">
                      {s}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Responsividade Biológica™ — afirmação + verbos em grade compacta             */
/* -------------------------------------------------------------------------- */
const verbIcons = [Activity, Waypoints, RefreshCcw, Layers, Scale, Footprints];
const verbCards = [
  "bg-paper text-forest",
  "bg-mist text-forest",
  "bg-moss text-cream",
  "bg-clay-soft text-forest",
  "bg-sage text-forest",
  "bg-clay text-cream",
];

export function ConceptSection() {
  return (
    <section aria-labelledby="conceito-title" className="home-concept panel-bleed section-moss relative isolate mt-24 md:mt-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <span className="orb orb-clay -left-[10%] top-[30%] h-[26rem] w-[26rem] opacity-40" />
      </div>
      <div className="container-editorial grid gap-10 py-14 md:py-20 lg:grid-cols-12 lg:items-center lg:gap-14">
        <div className="lg:col-span-6">
          <p data-reveal="fade" className="tag tag-dark tag-dot">
            Conceito autoral
          </p>
          <h2 id="conceito-title" data-reveal style={d(80)} className="display-lg mt-5 text-balance">
            Um corpo saudável é um corpo capaz de <em className="text-clay-soft">responder</em>.
          </h2>
          <p data-reveal style={d(160)} className="mt-5 max-w-xl leading-relaxed text-cream/75 md:text-lg">
            A <strong className="font-medium text-cream">Responsividade Biológica™</strong> é a capacidade do organismo
            de responder aos desafios da vida, adaptar-se a eles, recuperar-se após eles e encontrar o caminho de volta
            ao equilíbrio.
          </p>
          <ResponseCurve tone="light" className="mt-6 w-full max-w-md opacity-80" />
          <div data-reveal style={d(220)} className="mt-6">
            <ButtonLink href="/responsividade-biologica" variant="light">
              Entenda o conceito completo
            </ButtonLink>
          </div>
        </div>

        <div className="lg:col-span-6">
          <ol aria-label="O que a Responsividade Biológica™ descreve" className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {responsivenessVerbs.map((v, i) => {
              const Icon = verbIcons[i];
              return (
                <li
                  key={v}
                  data-reveal
                  style={d(120 + i * 60)}
                  className={`flex min-h-[8.5rem] flex-col justify-between gap-5 rounded-[1.25rem] p-4 md:p-5 ${verbCards[i]}`}
                >
                  <span className="flex items-center justify-between">
                    <span aria-hidden="true" className="text-xs font-medium opacity-90">
                      {pad2(i)}
                    </span>
                    <span aria-hidden="true" className="relative grid h-9 w-9 place-items-center">
                      <span
                        className="ring absolute inset-0"
                        style={{ ["--p" as string]: Math.round(((i + 1) / responsivenessVerbs.length) * 100), ["--w" as string]: "2px" }}
                      />
                      <Icon size={15} strokeWidth={1.6} />
                    </span>
                  </span>
                  <span className="block font-display text-xl leading-tight tracking-[-0.03em] md:text-[1.3rem] xl:text-2xl">{v}</span>
                </li>
              );
            })}
          </ol>

          <p className="mt-5 flex gap-3 rounded-[1.25rem] bg-cream/[0.07] p-4 text-xs leading-relaxed text-cream/70">
            <Info size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-clay-soft" />
            A Responsividade Biológica™ é uma estrutura conceitual autoral de organização clínica e educação em saúde. Não
            representa uma especialidade médica, um diagnóstico oficial, um exame validado ou garantia de resultado.
          </p>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Avaliação — 12 dimensões em lista editorial de 2 colunas (painel sálvia)     */
/* -------------------------------------------------------------------------- */
export function EvaluationSection() {
  return (
    <section aria-labelledby="avaliacao-title" className="panel-bleed relative isolate mt-6 bg-sage-soft md:mt-8">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <span className="orb orb-blush -right-[8%] -top-[20%] h-[28rem] w-[28rem]" />
      </div>
      <div className="container-editorial grid items-center gap-14 py-20 md:py-28 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p data-reveal="fade" className="tag tag-dot">
            Avaliação
          </p>
          <h2 id="avaliacao-title" data-reveal style={d(80)} className="display-lg mt-6 text-balance">
            A medicina não deve olhar apenas para o que você <em className="text-[oklch(48%_0.035_75)]">tem</em>.
          </h2>
          <p data-reveal style={d(160)} className="mt-6 font-accent text-3xl italic leading-tight text-moss md:text-4xl">
            Ela também precisa compreender como seu corpo responde.
          </p>
          <p data-reveal style={d(240)} className="mt-8 max-w-md text-base leading-relaxed text-muted-foreground">
            Na avaliação, estas doze dimensões são lidas em conjunto — porque nenhuma delas, sozinha, explica como você
            está.
          </p>
        </div>

        <div className="lg:col-span-7">
          {/* 01–06 na 1ª coluna, 07–12 na 2ª; filete (animado, .eval-row::before) no topo de cada
              item e borda fixa na base de cada coluna. Animação em app/v2.css (.eval-row). */}
          <ol
            aria-label="O que é considerado na avaliação"
            className="grid sm:grid-flow-col sm:grid-cols-2 sm:grid-rows-6 sm:gap-x-10 sm:[&>li:nth-child(6)]:border-b"
          >
            {evaluationItems.map((item, i) => (
              <li
                key={item}
                data-reveal="fade"
                style={d(80 + i * 50)}
                className="eval-row relative flex items-center gap-4 border-forest/15 py-3.5 last:border-b md:py-4"
              >
                <span aria-hidden="true" className="block w-9 shrink-0 overflow-hidden">
                  <span className="eval-row__num block font-display text-2xl tabular-nums tracking-[-0.04em]">
                    {pad2(i)}
                  </span>
                </span>
                <span className="eval-row__label text-lg leading-snug text-forest">{item}</span>
              </li>
            ))}
          </ol>
          <p data-reveal style={d(720)} className="mt-6 flex flex-wrap items-baseline gap-x-3 text-forest">
            <span className="font-display text-2xl tracking-[-0.04em]">12 dimensões</span>
            <span className="font-accent text-2xl italic text-moss">uma só pessoa</span>
          </p>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Como funciona a primeira consulta                                           */
/* -------------------------------------------------------------------------- */
const stepCards = ["card-soft", "card-sage", "card-blush", "card-moss"];

export function ConsultationSection() {
  return (
    <section aria-labelledby="consulta-title" className="container-editorial mt-24 md:mt-32">
      <div className="max-w-3xl">
        <p data-reveal="fade" className="tag tag-dot">
          Primeira consulta
        </p>
        <h2 id="consulta-title" data-reveal style={d(80)} className="display-lg mt-6 text-balance">
          Como funciona a <em className="text-clay">primeira</em> consulta
        </h2>
        <p data-reveal style={d(160)} className="lead mt-6 max-w-xl">
          Um encontro pensado para compreender o contexto antes de qualquer conduta.
        </p>
      </div>

      <ol data-stagger className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {consultationSteps.map((s, i) => (
          <li key={s.title} style={idx(i)} className={`${stepCards[i]} lift flex min-h-[18rem] flex-col p-7`}>
            <span
              aria-hidden="true"
              className={`grid h-14 w-14 place-items-center rounded-full font-display text-xl ${i === 3 ? "bg-clay text-cream" : "bg-forest text-cream"}`}
            >
              {pad2(i)}
            </span>
            <h3 className="mt-auto pt-10 text-2xl">{s.title}</h3>
            <p className={`mt-3 text-sm leading-relaxed ${i === 3 ? "text-cream/75" : "text-muted-foreground"}`}>
              {s.text}
            </p>
          </li>
        ))}
      </ol>
      <p className="mt-8 text-sm text-muted-foreground">
        A duração, os exames solicitados e o plano variam conforme cada caso.{" "}
        <Link href="/agendar" className="font-medium text-forest underline decoration-clay underline-offset-4 hover:decoration-2">
          Veja como agendar
        </Link>
        .
      </p>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Áreas de interesse — trilho horizontal de cards altos                       */
/* -------------------------------------------------------------------------- */
type AreaCard = Pick<Area, "slug" | "title" | "short">;

const featuredAreas: Record<string, { tone: "sage" | "clay" | "blush"; suggestion: string; alt: string }> = {
  "emagrecimento-e-saude-metabolica": {
    tone: "sage",
    suggestion:
      "Prato equilibrado e colorido sobre mesa de linho clara, vista de cima, luz natural difusa; sem balança nem fita métrica.",
    alt: "Refeição equilibrada e colorida sobre mesa de linho clara, em luz natural",
  },
  "menopausa-e-saude-da-mulher": {
    tone: "clay",
    suggestion:
      "Mulher de 50 e poucos anos caminhando ao ar livre ao entardecer, plano médio, luz quente lateral, expressão serena.",
    alt: "Mulher caminhando sorridente em uma trilha arborizada ao entardecer",
  },
  "composicao-corporal": {
    tone: "blush",
    suggestion:
      "Detalhe de mãos femininas segurando halteres leves em estúdio claro, luz suave, foco no movimento — sem exposição do corpo.",
    alt: "Mão feminina segurando um halter leve durante um exercício de força, em ambiente claro",
  },
  "massa-muscular": {
    tone: "sage",
    suggestion:
      "Mão de mulher segurando a alça de um kettlebell sobre piso de madeira clara, luz de janela, estúdio minimalista.",
    alt: "Mão de mulher segurando um kettlebell sobre piso de madeira clara",
  },
};

const railTones = [
  { card: "bg-sage-soft", panel: "bg-paper text-clay" },
  { card: "bg-blush", panel: "bg-moss text-sage" },
  { card: "bg-clay-soft", panel: "bg-paper text-clay" },
  { card: "bg-sage-soft", panel: "bg-clay-soft text-moss" },
  { card: "bg-moss text-cream", panel: "bg-forest text-clay-soft" },
];

export function AreasSection({ areas }: { areas: AreaCard[] }) {
  return (
    <section aria-labelledby="areas-title" className="mt-24 md:mt-32">
      <div className="container-editorial flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <p data-reveal="fade" className="tag tag-dot">
            Áreas de interesse e acompanhamento
          </p>
          <h2 id="areas-title" data-reveal style={d(80)} className="display-lg mt-6 text-balance">
            Minhas principais áreas de interesse <em className="text-clay">clínico</em>.
          </h2>
        </div>
        <ButtonLink href="/areas-de-atuacao" variant="outline">
          Ver todas as áreas
        </ButtonLink>
      </div>

      <div className="container-editorial mt-12">
        <ul data-stagger className="rail home-rail">
          {areas.map((a, i) => {
            const f = featuredAreas[a.slug];
            const tone = railTones[i % railTones.length];
            const dark = tone.card.includes("text-cream");
            return (
              <li key={a.slug} style={idx(Math.min(i, 5))}>
                <Link
                  href={`/areas/${a.slug}`}
                  className={`group lift flex h-full flex-col rounded-[1.75rem] p-3 ${tone.card}`}
                >
                  <div className="img-zoom overflow-hidden rounded-[1.4rem]">
                    {f ? (
                      <ImageSlot
                        id={`home-area-${a.slug}`}
                        tone={f.tone}
                        aspect="4/5"
                        frameClassName="rounded-[1.4rem]"
                        sizes="(min-width: 768px) 32vw, 78vw"
                        suggestion={f.suggestion}
                        alt={f.alt}
                      />
                    ) : (
                      <div aria-hidden="true" className={`relative aspect-[4/5] ${tone.panel}`}>
                        <div data-slot-art className="absolute inset-0">
                          <AreaMotif motif={areaTheme(a.slug).motif} className="absolute inset-0 h-full w-full opacity-80" />
                        </div>
                        <span className="absolute left-5 top-5 font-display text-6xl tracking-[-0.05em] opacity-90">
                          {pad2(i)}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col gap-3 px-3 pb-3 pt-6">
                    <h3 className="text-2xl leading-tight">{a.title}</h3>
                    <p className={`line-clamp-3 text-sm leading-relaxed ${dark ? "text-cream/70" : "text-muted-foreground"}`}>
                      {a.short}
                    </p>
                    <span aria-hidden="true" className={`arrow-dot mt-auto self-end ${dark ? "bg-cream! text-forest!" : ""}`}>
                      <ArrowUpRight size={16} />
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Sobre — foto grande + fatos em números                                      */
/* -------------------------------------------------------------------------- */
export function AboutSection({ areaCount, articleCount }: { areaCount: number; articleCount: number }) {
  return (
    <section aria-labelledby="sobre-title" className="mt-24 bg-mist md:mt-32">
      {/* Largura total: foto encostada na borda esquerda, texto alinhado ao container à direita. */}
      <div className="grid lg:grid-cols-[5fr_7fr]">
        <div data-reveal="mask" className="relative min-h-[17rem] overflow-hidden bg-moss [--mask-bg:var(--mist)] sm:min-h-[22rem] lg:min-h-full">
          <Image
            src="/images/marcela-office.jpg"
            alt="Dra. Marcela Verbena estudando no consultório da Relive Med Clinic"
            width={1080}
            height={1920}
            sizes="(min-width: 1024px) 42vw, 100vw"
            className="absolute inset-0 h-full w-full object-cover object-[50%_35%]"
          />
          <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-forest/60 to-transparent" />
          <span className="glass absolute bottom-6 left-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-forest md:left-10">
            <BadgeCheck size={14} aria-hidden="true" className="text-moss" />
            Médica · CRM-SP 121036
          </span>
        </div>

        <div className="flex flex-col justify-center px-[clamp(1.25rem,3vw,2.5rem)] py-10 md:py-14 lg:pl-12 lg:pr-[max(2.5rem,calc((100vw-1320px)/2+2.5rem))] xl:pl-16">
          <p data-reveal="fade" className="tag tag-dot self-start">
            Conheça a Dra. Marcela
          </p>
          <h2 id="sobre-title" data-reveal style={d(80)} className="display-md mt-5 max-w-[24ch] text-balance md:text-[2.4rem]">
            Uma médica com uma pergunta que orientou toda a sua <em className="text-clay">trajetória</em>.
          </h2>
          <div className="mt-5 max-w-[72ch] space-y-3 text-[0.95rem] leading-relaxed text-muted-foreground">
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
          <div className="mt-6">
            <ButtonLink href="/sobre">Conheça minha história</ButtonLink>
          </div>

          <dl data-stagger className="mt-7 grid grid-cols-3 gap-2 sm:gap-3">
            {[
              { to: 2005, label: "Ano de formação em Medicina", text: "Formada em Medicina pela UNIMES", card: "card-soft", dur: 1800 },
              { to: areaCount, label: "Áreas de interesse clínico", text: "Áreas de interesse clínico", card: "card-clay", dur: 1600 },
              { to: articleCount, label: "Artigos publicados", text: "Artigos de educação em saúde", card: "card-moss", dur: 1600 },
            ].map((f, i) => (
              <div key={f.label} style={idx(i)} className={`${f.card} flex flex-col justify-between p-3 sm:p-4`}>
                <dt className="sr-only">{f.label}</dt>
                <dd className="font-display text-2xl tracking-[-0.05em] sm:text-3xl">
                  <CountUp to={f.to} duration={f.dur} />
                </dd>
                <dd className={`mt-1.5 text-xs leading-snug sm:text-sm ${f.card === "card-soft" ? "text-forest/75" : "text-cream/90"}`}>
                  {f.text}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Meu pensamento — painel escuro com frases em letreiro                       */
/* -------------------------------------------------------------------------- */
export function ThoughtsSection() {
  return (
    <section aria-labelledby="pensamento-title" className="panel-bleed section-dark relative isolate mt-24 md:mt-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <span className="orb orb-sage -bottom-[30%] right-[10%] h-[30rem] w-[30rem] opacity-30" />
      </div>
      <div className="container-editorial grid gap-10 py-14 md:py-16 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div data-reveal="mask" className="relative overflow-hidden rounded-[1.75rem] [--mask-bg:var(--forest)] lg:col-span-4">
          <Image
            src="/images/marcela-stool.png"
            alt="Retrato da Dra. Marcela Verbena, de terno claro, sentada em um banco alto"
            width={1086}
            height={1448}
            sizes="(min-width: 1024px) 30vw, 100vw"
            className="aspect-[4/3] h-auto w-full object-cover object-[50%_18%] lg:aspect-[3/4]"
          />
        </div>

        <div className="lg:col-span-8">
          <p data-reveal="fade" className="tag tag-dark tag-dot">
            Meu pensamento
          </p>
          <h2 id="pensamento-title" data-reveal style={d(80)} className="display-md mt-5 max-w-3xl text-balance md:text-[2.6rem]">
            Ideias que orientam a forma como eu escuto, avalio e <em className="text-clay-soft">acompanho</em>.
          </h2>
          <ul className="mt-7 grid gap-x-8 sm:grid-cols-2">
            {thoughts.map((t, i) => (
              <li
                key={t}
                data-reveal
                style={d(160 + i * 60)}
                className="flex gap-4 border-t border-cream/15 py-3.5 md:py-4"
              >
                <span aria-hidden="true" className="mt-1 shrink-0 text-xs tabular-nums text-clay-soft">
                  {pad2(i)}
                </span>
                <span
                  className={`font-display text-lg leading-snug tracking-[-0.03em] text-balance md:text-[1.35rem] ${i % 2 ? "text-sage" : "text-cream"}`}
                >
                  {t}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
