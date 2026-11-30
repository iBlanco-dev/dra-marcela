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
import { Marquee } from "@/components/ui/Marquee";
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
/* Um novo olhar + O que mudou no seu corpo? (bento de sintomas)               */
/* -------------------------------------------------------------------------- */
const symptomTiles = {
  metabolismo: { Icon: Scale, card: "card-sage", span: "md:col-span-3 md:row-span-2", big: true },
  musculo: { Icon: Dumbbell, card: "card-blush", span: "md:col-span-3", big: false },
  hormonios: { Icon: Flower2, card: "card-moss", span: "md:col-span-3", big: false },
  energia: { Icon: BatteryLow, card: "card-soft", span: "md:col-span-2", big: false },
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
  const [metabolismo, musculo, hormonios, energia] = symptomGroups;
  const tile = (g: (typeof symptomGroups)[number], i: number) => {
    const t = symptomTiles[g.key];
    const dark = t.card === "card-moss";
    return (
      <li
        key={g.key}
        style={idx(i)}
        className={`${t.card} ${t.span} lift flex flex-col justify-between gap-8 p-7 md:p-9`}
      >
        <div className="flex items-start justify-between gap-4">
          <h3 className={t.big ? "display-md" : "text-2xl"}>{g.title}</h3>
          <span
            aria-hidden="true"
            className={`grid h-12 w-12 shrink-0 place-items-center rounded-full ${dark ? "bg-cream/10 text-clay-soft" : "bg-forest/[0.06] text-moss"}`}
          >
            <t.Icon size={22} strokeWidth={1.6} />
          </span>
        </div>
        <ul className={t.big ? "space-y-3" : "flex flex-wrap gap-2"}>
          {g.items.map((s) =>
            t.big ? (
              <li key={s} className="flex items-center gap-3 font-display text-xl tracking-[-0.02em] md:text-3xl">
                <span aria-hidden="true" className="h-2.5 w-2.5 shrink-0 rounded-full bg-clay" />
                {s}
              </li>
            ) : (
              <li
                key={s}
                className={`rounded-full px-4 py-2 text-sm font-medium ${dark ? "bg-cream/10 text-cream" : "bg-paper/70 text-forest"}`}
              >
                {s}
              </li>
            ),
          )}
        </ul>
      </li>
    );
  };

  return (
    <section aria-labelledby="sintomas-title" className="container-editorial mt-24 md:mt-32">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <p data-reveal="fade" className="tag tag-dot">
            Sintomas que se acumulam
          </p>
          <h2 id="sintomas-title" data-reveal style={d(80)} className="display-xl mt-6 text-balance">
            O que mudou no seu <em className="text-clay">corpo</em>?
          </h2>
        </div>
        <p data-reveal style={d(160)} className="max-w-md text-base leading-relaxed text-muted-foreground">
          Sinais que parecem isolados costumam caminhar juntos. Reconhecer quais deles fazem parte da sua rotina já é um
          ponto de partida para a consulta.
        </p>
      </div>

      <ul data-stagger className="bento mt-12 md:mt-16">
        {tile(metabolismo, 0)}
        {tile(musculo, 1)}
        {tile(hormonios, 2)}
        {tile(energia, 3)}
        <li style={idx(4)} className="md:col-span-2">
          <ImageSlot
            id="home-novo-olhar"
            tone="sage"
            aspect="4/5"
            className="h-full md:aspect-auto! md:min-h-full"
            sizes="(min-width: 768px) 33vw, 100vw"
            suggestion="Mulher de 45–55 anos, de perfil junto a uma janela ampla, luz natural lateral da manhã, roupa clara; olhar pensativo, sem pose."
            alt="Mulher madura de perfil junto à janela, em luz natural da manhã, em um momento de reflexão sobre a própria saúde"
          />
        </li>
        <li style={idx(5)} className="md:col-span-2">
          <Link
            href="/agendar"
            className="card-clay group flex h-full min-h-[16rem] flex-col justify-between gap-8 p-7 md:p-9"
          >
            <span className="font-display text-2xl leading-tight tracking-[-0.03em] text-balance md:text-3xl">
              Reconhece algum destes sinais?
            </span>
            <span className="flex items-center justify-between gap-4 text-sm font-medium">
              Agendar uma avaliação
              <span aria-hidden="true" className="arrow-dot bg-cream! text-forest!">
                <ArrowUpRight size={16} />
              </span>
            </span>
          </Link>
        </li>
      </ul>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Responsividade Biológica™ — afirmação fixa + verbos em cards empilhados      */
/* -------------------------------------------------------------------------- */
const verbIcons = [Activity, Waypoints, RefreshCcw, Layers, Scale, Footprints];
const verbCards = [
  "bg-paper text-forest",
  "bg-sage-soft text-forest",
  "bg-blush text-forest",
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
      <div className="container-editorial grid gap-14 py-20 md:py-28 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <div className="lg:sticky lg:top-28">
            <p data-reveal="fade" className="tag tag-dark tag-dot">
              Conceito autoral
            </p>
            <h2 id="conceito-title" data-reveal style={d(80)} className="display-xl mt-6 text-balance">
              Um corpo saudável é um corpo capaz de <em className="text-clay-soft">responder</em>.
            </h2>
            <p data-reveal style={d(160)} className="mt-8 max-w-xl text-lg leading-relaxed text-cream/75">
              A <strong className="font-medium text-cream">Responsividade Biológica™</strong> é a capacidade do organismo
              de responder aos desafios da vida, adaptar-se a eles, recuperar-se após eles e encontrar o caminho de volta
              ao equilíbrio.
            </p>
            <ResponseCurve tone="light" className="mt-10 w-full max-w-xl opacity-80" />
            <div data-reveal style={d(220)} className="mt-8">
              <ButtonLink href="/responsividade-biologica" variant="light">
                Entenda o conceito completo
              </ButtonLink>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <ol aria-label="O que a Responsividade Biológica™ descreve" className="home-stack">
            {responsivenessVerbs.map((v, i) => {
              const Icon = verbIcons[i];
              return (
                <li
                  key={v}
                  style={idx(i)}
                  className={`stack-card flex min-h-[13rem] flex-col justify-between gap-10 rounded-[1.75rem] p-7 shadow-[0_-20px_50px_-30px_rgba(0,0,0,0.55)] md:min-h-[15rem] md:p-9 ${verbCards[i]}`}
                >
                  <span className="flex items-center justify-between">
                    <span aria-hidden="true" className="text-sm font-medium opacity-90">
                      {pad2(i)} / {pad2(responsivenessVerbs.length - 1)}
                    </span>
                    <span aria-hidden="true" className="relative grid h-12 w-12 place-items-center">
                      <span
                        className="ring absolute inset-0"
                        style={{ ["--p" as string]: Math.round(((i + 1) / responsivenessVerbs.length) * 100), ["--w" as string]: "3px" }}
                      />
                      <Icon size={18} strokeWidth={1.6} />
                    </span>
                  </span>
                  <span className="display-lg block">{v}</span>
                </li>
              );
            })}
          </ol>

          <p className="mt-10 flex gap-3 rounded-[1.25rem] bg-cream/[0.07] p-5 text-sm leading-relaxed text-cream/70">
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
/* Avaliação — 12 dimensões em órbita (painel sálvia)                          */
/* -------------------------------------------------------------------------- */
function orbitPos(i: number, total: number, r = 38): CSSProperties {
  const a = (i / total) * Math.PI * 2 - Math.PI / 2;
  return {
    ["--x" as string]: `${(50 + r * Math.cos(a)).toFixed(2)}%`,
    ["--y" as string]: `${(50 + r * Math.sin(a)).toFixed(2)}%`,
  };
}

export function EvaluationSection() {
  const total = evaluationItems.length;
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

        <div data-reveal="fade" className="lg:col-span-7">
          <div className="home-orbit relative mx-auto w-full max-w-[640px]">
            <div aria-hidden="true" className="home-orbit__center">
              <span className="ring absolute inset-0" style={{ ["--p" as string]: 100, ["--w" as string]: "1.5px" }} />
              <span className="ring absolute inset-[18%] opacity-60" style={{ ["--p" as string]: 100, ["--w" as string]: "1px" }} />
              <span className="relative text-center">
                <span className="block font-display text-[clamp(2rem,4.4vw,3rem)] tracking-[-0.05em] text-forest">12 dimensões</span>
                <span className="mt-1 block font-accent text-2xl italic text-moss">uma só pessoa</span>
              </span>
            </div>
            <ol className="home-orbit__list" aria-label="O que é considerado na avaliação">
              {evaluationItems.map((item, i) => (
                <li key={item} style={orbitPos(i, total)}>
                  <span className="home-orbit__pill">
                    <span className="home-orbit__num">{pad2(i)}</span>
                    {item}
                  </span>
                </li>
              ))}
            </ol>
          </div>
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
      <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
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
        <div data-reveal="mask" className="lg:col-span-5">
          <ImageSlot
            id="home-consultorio"
            tone="blush"
            aspect="16/10"
            sizes="(min-width: 1024px) 40vw, 100vw"
            suggestion="Mesa do consultório na Relive: caderno aberto, caneta e exames impressos; duas cadeiras frente a frente; luz natural suave da janela, lente 35 mm, sem pessoas."
            alt="Mesa do consultório da Relive Med Clinic preparada para uma consulta, com caderno, exames e duas cadeiras frente a frente"
          />
        </div>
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
    alt: "Mulher na faixa dos 50 anos caminhando ao ar livre ao entardecer, com expressão serena",
  },
  "composicao-corporal": {
    tone: "blush",
    suggestion:
      "Detalhe de mãos femininas segurando halteres leves em estúdio claro, luz suave, foco no movimento — sem exposição do corpo.",
    alt: "Mãos femininas segurando halteres leves durante um exercício de força, em ambiente claro",
  },
  "massa-muscular": {
    tone: "sage",
    suggestion:
      "Mão de mulher madura segurando a alça de um kettlebell sobre piso de madeira clara, luz de janela, estúdio minimalista.",
    alt: "Mão de uma mulher madura segurando um kettlebell sobre piso de madeira clara",
  },
};

const railTones = [
  { card: "bg-paper", panel: "bg-sage-soft text-moss" },
  { card: "bg-sage-soft", panel: "bg-moss text-sage" },
  { card: "bg-blush", panel: "bg-paper text-clay" },
  { card: "bg-paper", panel: "bg-clay-soft text-moss" },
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
      <div className="grid lg:grid-cols-2">
        <div data-reveal="mask" className="relative min-h-[26rem] overflow-hidden bg-moss [--mask-bg:var(--mist)] sm:min-h-[34rem] lg:min-h-full">
          <Image
            src="/images/marcela-office.jpg"
            alt="Dra. Marcela Verbena estudando no consultório da Relive Med Clinic"
            width={1080}
            height={1920}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="absolute inset-0 h-full w-full object-cover object-[50%_35%]"
          />
          <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-forest/60 to-transparent" />
          <span className="glass absolute bottom-6 left-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-forest md:left-10">
            <BadgeCheck size={14} aria-hidden="true" className="text-moss" />
            Médica · CRM-SP 121036
          </span>
        </div>

        <div className="flex flex-col justify-center px-[clamp(1.25rem,3vw,2.5rem)] py-16 md:py-24 lg:pl-16 lg:pr-[max(2.5rem,calc((100vw-1320px)/2+2.5rem))] xl:pl-24">
          <p data-reveal="fade" className="tag tag-dot self-start">
            Conheça a Dra. Marcela
          </p>
          <h2 id="sobre-title" data-reveal style={d(80)} className="display-md mt-6 max-w-[18ch] text-balance md:text-[2.8rem]">
            Uma médica com uma pergunta que orientou toda a sua <em className="text-clay">trajetória</em>.
          </h2>
          <div className="mt-7 max-w-[58ch] space-y-4 text-base leading-relaxed text-muted-foreground">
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
          <div className="mt-8">
            <ButtonLink href="/sobre">Conheça minha história</ButtonLink>
          </div>

          <dl data-stagger className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-3 md:gap-4">
            {[
              { to: 2005, label: "Ano de formação em Medicina", text: "Formada em Medicina pela UNIMES", card: "card-sage", dur: 1800 },
              { to: areaCount, label: "Áreas de interesse clínico", text: "Áreas de interesse clínico", card: "card-clay", dur: 1600 },
              { to: articleCount, label: "Artigos publicados", text: "Artigos de educação em saúde", card: "card-moss", dur: 1600 },
            ].map((f, i) => (
              <div key={f.label} style={idx(i)} className={`${f.card} flex min-h-[9.5rem] flex-col justify-between p-5`}>
                <dt className="sr-only">{f.label}</dt>
                <dd className="font-display text-4xl tracking-[-0.05em] md:text-[2.6rem]">
                  <CountUp to={f.to} duration={f.dur} />
                </dd>
                <dd className={`mt-3 text-sm leading-snug ${f.card === "card-sage" ? "text-forest/75" : "text-cream/90"}`}>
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
  const rows = [thoughts.slice(0, 4), thoughts.slice(4)];
  const sep = <span aria-hidden="true" className="mx-6 inline-block h-3 w-3 rounded-full bg-clay md:mx-10 md:h-4 md:w-4" />;
  return (
    <section aria-labelledby="pensamento-title" className="home-thoughts panel-bleed section-dark relative isolate mt-24 md:mt-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <span className="orb orb-sage -bottom-[30%] right-[10%] h-[30rem] w-[30rem] opacity-30" />
      </div>
      <div className="container-editorial pb-10 pt-20 md:pt-28">
        <p data-reveal="fade" className="tag tag-dark tag-dot">
          Meu pensamento
        </p>
        <h2 id="pensamento-title" data-reveal style={d(80)} className="display-lg mt-6 max-w-3xl text-balance">
          Ideias que orientam a forma como eu escuto, avalio e <em className="text-clay-soft">acompanho</em>.
        </h2>
      </div>
      <div className="space-y-4 pb-20 md:space-y-6 md:pb-28">
        {rows.map((row, r) => (
          <Marquee
            key={r}
            duration={r ? 60 : 52}
            className={r ? "home-thoughts__row home-thoughts__row--reverse" : "home-thoughts__row"}
            separator={sep}
            items={row.map((t, i) => (
              <span
                key={t}
                className={`font-display text-4xl tracking-[-0.045em] md:text-7xl ${(i + r) % 2 ? "text-sage" : "text-cream"}`}
              >
                {t}
              </span>
            ))}
          />
        ))}
      </div>
    </section>
  );
}
