import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BatteryLow, Dumbbell, Flower2, Info, Scale } from "lucide-react";
import type { Area } from "@/lib/content";
import { CountUp } from "@/components/ui/CountUp";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { Marquee } from "@/components/ui/Marquee";
import { ResponseCurve } from "@/components/ui/ResponseCurve";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  consultationSteps,
  evaluationItems,
  marqueeThemes,
  pad2,
  responsivenessVerbs,
  symptomGroups,
  thoughts,
} from "./data";

const d = (ms: number): CSSProperties => ({ ["--d" as string]: `${ms}ms` });
const idx = (i: number): CSSProperties => ({ ["--i" as string]: i });

/* -------------------------------------------------------------------------- */
/* Faixa rolante de temas                                                      */
/* -------------------------------------------------------------------------- */
export function ThemesMarquee() {
  return (
    <section aria-label="Temas que a Dra. Marcela investiga" className="border-y border-border py-6 md:py-8">
      <Marquee
        duration={42}
        items={marqueeThemes.map((t, i) => (
          <span
            key={t}
            className={`font-serif text-3xl md:text-5xl ${i % 2 ? "italic text-cocoa" : "text-foreground"}`}
          >
            {t}
          </span>
        ))}
      />
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Um novo olhar (texto original) + foto sugerida                              */
/* -------------------------------------------------------------------------- */
export function NewLookSection() {
  return (
    <section id="novo-olhar" className="container-editorial mt-24 scroll-mt-28 md:mt-36">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="relative lg:col-span-5">
          <div data-reveal="mask" className="overflow-hidden rounded-sm">
            <ImageSlot
              id="home-novo-olhar"
              tone="sand"
              aspect="4/5"
              suggestion="Mulher de 45–55 anos, de perfil junto a uma janela ampla, luz natural lateral da manhã, roupa clara; olhar pensativo, sem pose."
              alt="Mulher madura de perfil junto à janela, em luz natural da manhã, em um momento de reflexão sobre a própria saúde"
            />
          </div>
          <span
            aria-hidden="true"
            className="numeral-outline pointer-events-none absolute -right-4 -top-10 text-[8rem] leading-none md:-right-10 md:text-[11rem]"
          >
            ?
          </span>
        </div>

        <div className="lg:col-span-7">
          <SectionHeading eyebrow="Um novo olhar" title="Talvez você não esteja fazendo tudo errado." />
          <p data-reveal style={d(200)} className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty">
            Você pode estar seguindo a dieta, treinando, usando medicamentos e tentando melhorar seu sono. Ainda assim, o
            peso não muda, a energia não volta e o corpo parece cada vez menos responsivo.
          </p>
          <p
            data-reveal
            style={d(300)}
            className="mt-10 max-w-2xl border-l border-gold pl-6 font-serif text-2xl italic leading-snug text-foreground md:text-3xl"
          >
            Meu trabalho começa pela investigação daquilo que pode estar interferindo nessa resposta.
          </p>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* O que mudou no seu corpo? — sintomas agrupados por tema                     */
/* -------------------------------------------------------------------------- */
const groupIcons = {
  metabolismo: Scale,
  musculo: Dumbbell,
  hormonios: Flower2,
  energia: BatteryLow,
} as const;

export function SymptomsSection() {
  return (
    <section className="grain mt-24 bg-champagne/60 md:mt-36">
      <div className="container-editorial relative z-[2] py-20 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <SectionHeading
            eyebrow="Sintomas que se acumulam"
            title="O que mudou no seu corpo?"
            lead="Sinais que parecem isolados costumam caminhar juntos. Reconhecer quais deles fazem parte da sua rotina já é um ponto de partida para a consulta."
          />
          <p data-reveal="fade" aria-hidden="true" className="font-serif text-[6rem] leading-none text-cocoa/15 md:text-[9rem]">
            12
          </p>
        </div>

        <div data-stagger className="mt-14 grid gap-px overflow-hidden rounded-sm bg-cocoa/15 sm:grid-cols-2 lg:grid-cols-4">
          {symptomGroups.map((g, i) => {
            const Icon = groupIcons[g.key];
            return (
              <div key={g.key} style={idx(i)} className="symptom-group group bg-bone/70 p-7 md:p-8">
                <div className="flex items-center justify-between">
                  <Icon size={22} strokeWidth={1.2} aria-hidden="true" className="text-gold transition-transform duration-700 group-hover:-rotate-6" />
                  <span className="eyebrow text-[0.62rem]">{pad2(i)}</span>
                </div>
                <h3 className="mt-8 font-serif text-2xl text-foreground">{g.title}</h3>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <li key={s} className="symptom-chip">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Responsividade Biológica™ — curva + sequência de verbos                     */
/* -------------------------------------------------------------------------- */
export function ConceptSection() {
  return (
    <section className="container-editorial mt-24 md:mt-36">
      <div className="grid items-end gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <SectionHeading
            eyebrow="Conceito autoral"
            title={
              <>
                Um corpo saudável é um corpo capaz de <em className="italic text-cocoa">responder</em>.
              </>
            }
          />
          <p data-reveal style={d(200)} className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            A <strong className="font-medium text-foreground">Responsividade Biológica™</strong> é a capacidade do
            organismo de responder aos desafios da vida, adaptar-se a eles, recuperar-se após eles e encontrar o caminho
            de volta ao equilíbrio.
          </p>
        </div>
        <div className="relative mx-auto w-full max-w-[340px] lg:col-span-5 lg:mr-0">
          <div aria-hidden="true" className="frame-oval absolute inset-0 -translate-x-4 translate-y-4 border border-gold/50" />
          <div data-reveal="scale" className="frame-oval relative aspect-[3/4] bg-sand">
            <Image
              src="/images/marcela-stool.png"
              alt="Dra. Marcela Verbena sentada em uma banqueta, em ensaio editorial de fundo claro"
              width={1086}
              height={1448}
              sizes="340px"
              className="h-full w-full object-cover object-[50%_20%]"
            />
          </div>
        </div>
      </div>

      {/* A curva como peça central */}
      <div className="relative mt-16 md:mt-20">
        <ResponseCurve labels className="hidden w-full md:block" />
        <ResponseCurve className="w-full md:hidden" />
      </div>

      <ol data-stagger className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-6">
        {responsivenessVerbs.map((v, i) => (
          <li key={v} style={idx(i)} className="verb-step relative pt-6">
            <span aria-hidden="true" className="verb-step__dot" />
            <span aria-hidden="true" className="numeral-outline block text-5xl leading-none">
              {pad2(i)}
            </span>
            <span className="mt-3 block font-serif text-xl leading-tight text-foreground">{v}</span>
          </li>
        ))}
      </ol>

      <div className="mt-14 flex flex-col gap-8 border-t border-border pt-8 md:flex-row md:items-start md:justify-between">
        <Link
          href="/responsividade-biologica"
          className="group inline-flex shrink-0 items-center gap-2 text-sm text-foreground"
        >
          <span className="link-grow">Entenda o conceito completo</span>
          <ArrowRight size={14} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
        </Link>
        <p className="flex max-w-xl gap-3 text-xs italic leading-relaxed text-muted-foreground">
          <Info size={14} aria-hidden="true" className="mt-0.5 shrink-0 not-italic text-gold" />
          A Responsividade Biológica™ é uma estrutura conceitual autoral de organização clínica e educação em saúde. Não
          representa uma especialidade médica, um diagnóstico oficial, um exame validado ou garantia de resultado.
        </p>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Avaliação — órbita de 12 dimensões                                          */
/* -------------------------------------------------------------------------- */
function orbitPos(i: number, total: number, r = 41): CSSProperties {
  const a = (i / total) * Math.PI * 2 - Math.PI / 2;
  const x = 50 + r * Math.cos(a);
  const y = 50 + r * Math.sin(a);
  return { ["--x" as string]: `${x.toFixed(2)}%`, ["--y" as string]: `${y.toFixed(2)}%`, ["--i" as string]: i };
}

export function EvaluationSection() {
  const total = evaluationItems.length;
  return (
    <section className="grain mt-24 bg-sand md:mt-36">
      <div className="container-editorial relative z-[2] py-20 md:py-28">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Avaliação" title="A medicina não deve olhar apenas para o que você tem." />
            <p data-reveal style={d(200)} className="mt-6 font-serif text-2xl italic text-cocoa md:text-3xl">
              Ela também precisa compreender como seu corpo responde.
            </p>
            <p data-reveal style={d(300)} className="mt-8 max-w-md text-base leading-relaxed text-muted-foreground">
              Na avaliação, estas doze dimensões são lidas em conjunto — porque nenhuma delas, sozinha, explica como você
              está.
            </p>
          </div>

          <div className="relative lg:col-span-7">
            {/* Anéis e raios decorativos (só a partir de md) */}
            <svg
              data-draw
              viewBox="0 0 100 100"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 hidden h-full w-full md:block"
              fill="none"
            >
              <circle cx="50" cy="50" r="41" stroke="var(--gold)" strokeOpacity="0.45" strokeWidth="0.15" />
              <circle cx="50" cy="50" r="28" stroke="var(--gold)" strokeOpacity="0.3" strokeWidth="0.15" strokeDasharray="0.4 1.2" />
              <circle
                cx="50"
                cy="50"
                r="16"
                className="draw-path"
                style={{ ["--len" as string]: 101 }}
                stroke="var(--gold)"
                strokeWidth="0.25"
              />
              {evaluationItems.map((_, i) => {
                const a = (i / total) * Math.PI * 2 - Math.PI / 2;
                return (
                  <line
                    key={i}
                    className="draw-path"
                    style={{ ["--len" as string]: 26, ["--d" as string]: `${300 + i * 60}ms` }}
                    x1={50 + 16 * Math.cos(a)}
                    y1={50 + 16 * Math.sin(a)}
                    x2={50 + 37 * Math.cos(a)}
                    y2={50 + 37 * Math.sin(a)}
                    stroke="var(--gold)"
                    strokeOpacity="0.5"
                    strokeWidth="0.12"
                  />
                );
              })}
            </svg>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 hidden w-[26%] -translate-x-1/2 -translate-y-1/2 text-center md:block"
            >
              <span className="eyebrow block text-[0.6rem]">12 dimensões</span>
              <span className="mt-1 block font-serif text-2xl italic leading-tight text-cocoa lg:text-3xl">uma só pessoa</span>
            </div>

            <ol data-stagger className="orbit" aria-label="O que é considerado na avaliação">
              {evaluationItems.map((item, i) => (
                <li key={item} style={orbitPos(i, total)} className="orbit__item">
                  <span className="orbit__label group">
                    <span aria-hidden="true" className="orbit__dot" />
                    <span className="eyebrow block text-[0.6rem] text-gold">{pad2(i)}</span>
                    <span className="block font-serif text-lg leading-tight text-foreground">{item}</span>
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
/* Como funciona a primeira consulta (texto novo)                              */
/* -------------------------------------------------------------------------- */
export function ConsultationSection() {
  return (
    <section className="container-editorial mt-24 md:mt-36">
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              eyebrow="Primeira consulta"
              title="Como funciona a primeira consulta"
              lead="Um encontro pensado para compreender o contexto antes de qualquer conduta."
            />
            <div data-reveal="mask" className="mt-10 hidden overflow-hidden lg:block">
              <ImageSlot
                id="home-consultorio"
                tone="champagne"
                aspect="4/3"
                frameClassName="rounded-sm"
                suggestion="Mesa do consultório na Relive: caderno aberto, caneta e exames impressos; duas cadeiras frente a frente; luz natural suave da janela, lente 35 mm, sem pessoas."
                alt="Mesa do consultório da Relive Med Clinic preparada para uma consulta, com caderno, exames e duas cadeiras frente a frente"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <ol className="relative">
          <span aria-hidden="true" className="absolute bottom-6 left-[1.6rem] top-6 w-px bg-gradient-to-b from-gold/70 via-gold/30 to-transparent md:left-[2.2rem]" />
          {consultationSteps.map((s, i) => (
            <li
              key={s.title}
              data-reveal
              style={d(i * 90)}
              className="relative grid grid-cols-[3.2rem_1fr] gap-6 border-b border-border py-10 first:pt-2 last:border-0 md:grid-cols-[4.4rem_1fr] md:gap-10"
            >
              <span
                aria-hidden="true"
                className="relative z-[1] flex h-[3.2rem] w-[3.2rem] items-center justify-center rounded-full border border-gold/60 bg-background font-serif text-xl text-cocoa md:h-[4.4rem] md:w-[4.4rem] md:text-2xl"
              >
                {pad2(i)}
              </span>
              <div className="pt-1 md:pt-3">
                <h3 className="font-serif text-2xl text-foreground md:text-3xl">{s.title}</h3>
                <p className="mt-3 max-w-lg text-base leading-relaxed text-muted-foreground">{s.text}</p>
              </div>
            </li>
          ))}
          </ol>
          <p className="pt-8 text-sm text-muted-foreground">
            A duração, os exames solicitados e o plano variam conforme cada caso.{" "}
            <Link href="/agendar" className="link-grow text-foreground">
              Veja como agendar
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Áreas de interesse                                                          */
/* -------------------------------------------------------------------------- */
type AreaCard = Pick<Area, "slug" | "title" | "short">;

const featuredAreas: Record<
  string,
  { tone: "champagne" | "cocoa" | "olive"; suggestion: string; alt: string }
> = {
  "emagrecimento-e-saude-metabolica": {
    tone: "champagne",
    suggestion:
      "Prato equilibrado e colorido sobre mesa de linho clara, vista de cima, luz natural difusa; sem balança nem fita métrica.",
    alt: "Refeição equilibrada e colorida sobre mesa de linho clara, em luz natural",
  },
  "menopausa-e-saude-da-mulher": {
    tone: "cocoa",
    suggestion:
      "Mulher de 50 e poucos anos caminhando ao ar livre ao entardecer, plano médio, luz dourada lateral, expressão serena.",
    alt: "Mulher na faixa dos 50 anos caminhando ao ar livre ao entardecer, com expressão serena",
  },
  "composicao-corporal": {
    tone: "olive",
    suggestion:
      "Detalhe de mãos femininas segurando halteres leves em estúdio claro, luz suave, foco no movimento — sem exposição do corpo.",
    alt: "Mãos femininas segurando halteres leves durante um exercício de força, em ambiente claro",
  },
};

export function AreasSection({ areas }: { areas: AreaCard[] }) {
  const featured = areas.filter((a) => featuredAreas[a.slug]).slice(0, 3);
  const rest = areas.filter((a) => !featured.includes(a));
  const indexOf = (a: AreaCard) => areas.indexOf(a);

  return (
    <section className="container-editorial mt-24 md:mt-36">
      <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          eyebrow="Áreas de interesse e acompanhamento"
          title="Minhas principais áreas de interesse clínico."
        />
        <Link href="/areas-de-atuacao" className="group inline-flex items-center gap-2 text-sm text-foreground">
          <span className="link-grow">Ver todas as áreas</span>
          <ArrowRight size={14} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      <ul data-stagger className="grid gap-8 md:grid-cols-3">
        {featured.map((a, i) => {
          const f = featuredAreas[a.slug];
          return (
            <li key={a.slug} style={idx(i)} className={i === 1 ? "md:mt-16" : ""}>
              <Link href={`/areas/${a.slug}`} className="group block">
                <div className="img-zoom overflow-hidden rounded-sm">
                  <ImageSlot
                    id={`home-area-${a.slug}`}
                    tone={f.tone}
                    aspect="4/5"
                    suggestion={f.suggestion}
                    alt={f.alt}
                    sizes="(min-width: 768px) 33vw, 100vw"
                  />
                </div>
                <div className="mt-6 flex items-start gap-4">
                  <span aria-hidden="true" className="numeral-outline text-4xl leading-none">
                    {pad2(indexOf(a))}
                  </span>
                  <div>
                    <h3 className="font-serif text-2xl leading-tight text-foreground">
                      <span className="link-grow">{a.title}</span>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{a.short}</p>
                  </div>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>

      <ul data-stagger className="mt-16 grid border-t border-border sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((a, i) => (
          <li key={a.slug} style={idx(i)} className="border-b border-border sm:odd:border-r lg:border-r lg:[&:nth-child(3n)]:border-r-0">
            <Link href={`/areas/${a.slug}`} className="area-row group flex h-full flex-col gap-3 p-6 md:p-8">
              <span className="flex items-center justify-between">
                <span aria-hidden="true" className="eyebrow text-[0.62rem] text-gold">
                  {pad2(indexOf(a))}
                </span>
                <ArrowUpRight
                  size={16}
                  aria-hidden="true"
                  className="text-muted-foreground transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                />
              </span>
              <h3 className="font-serif text-2xl leading-tight text-foreground">{a.title}</h3>
              <p className="area-row__short text-sm leading-relaxed text-muted-foreground">{a.short}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Sobre                                                                       */
/* -------------------------------------------------------------------------- */
export function AboutSection({ areaCount, articleCount }: { areaCount: number; articleCount: number }) {
  return (
    <section className="container-editorial mt-24 md:mt-36">
      <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="relative lg:col-span-5">
          <div data-reveal="mask" className="relative aspect-[4/5] overflow-hidden rounded-sm bg-sand">
            <Image
              src="/images/marcela-office.jpg"
              alt="Dra. Marcela Verbena estudando no consultório da Relive Med Clinic"
              width={1080}
              height={1920}
              sizes="(min-width: 1240px) 470px, (min-width: 1024px) 38vw, 100vw"
              className="parallax-y absolute inset-x-0 -top-[7.5%] h-[115%] w-full object-cover object-[50%_35%]"
              style={{ ["--py" as string]: "-5%" }}
            />
          </div>
          <div className="absolute -bottom-10 -right-4 w-[42%] md:-right-10" data-reveal="right" style={d(250)}>
            <ImageSlot
              id="home-sobre-detalhe"
              tone="graphite"
              aspect="1/1"
              frameClassName="frame-oval border-4 border-background"
              showCaption={false}
              suggestion="Detalhe das mãos da Dra. Marcela fazendo anotações em um caderno, estetoscópio ao lado; luz natural, close-up, fundo desfocado."
              alt="Mãos da Dra. Marcela Verbena fazendo anotações em um caderno, com estetoscópio ao lado"
            />
          </div>
        </div>

        <div className="lg:col-span-7">
          <SectionHeading
            eyebrow="Conheça a Dra. Marcela"
            title="Uma médica com uma pergunta que orientou toda a sua trajetória."
          />
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted-foreground">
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

          <dl data-stagger className="mt-12 grid grid-cols-3 gap-6 border-y border-border py-8">
            <div style={idx(0)}>
              <dt className="sr-only">Ano de formação em Medicina</dt>
              <dd className="font-serif text-4xl text-foreground md:text-5xl">
                <CountUp to={2005} duration={1800} />
              </dd>
              <dd className="mt-2 text-xs leading-snug text-muted-foreground">Formada em Medicina pela UNIMES</dd>
            </div>
            <div style={idx(1)}>
              <dt className="sr-only">Áreas de interesse clínico</dt>
              <dd className="font-serif text-4xl text-foreground md:text-5xl">
                <CountUp to={areaCount} />
              </dd>
              <dd className="mt-2 text-xs leading-snug text-muted-foreground">Áreas de interesse clínico</dd>
            </div>
            <div style={idx(2)}>
              <dt className="sr-only">Artigos publicados</dt>
              <dd className="font-serif text-4xl text-foreground md:text-5xl">
                <CountUp to={articleCount} />
              </dd>
              <dd className="mt-2 text-xs leading-snug text-muted-foreground">Artigos de educação em saúde</dd>
            </div>
          </dl>

          <Link href="/sobre" className="group mt-10 inline-flex items-center gap-2 text-sm text-foreground">
            <span className="link-grow">Conheça minha história</span>
            <ArrowRight size={14} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Meu pensamento — bloco grafite                                              */
/* -------------------------------------------------------------------------- */
export function ThoughtsSection() {
  return (
    <section className="grain grain-dark relative mt-24 overflow-hidden bg-graphite text-primary-foreground md:mt-36">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 right-4 font-serif text-[22rem] leading-none text-gold/10 md:right-16"
      >
        &ldquo;
      </span>
      <div className="container-editorial relative z-[2] py-20 md:py-32">
        <SectionHeading
          dark
          eyebrow="Meu pensamento"
          title="Ideias que orientam a forma como eu escuto, avalio e acompanho."
        />
        <ul className="mt-16 space-y-12 md:mt-20 md:space-y-16">
          {thoughts.map((t, i) => {
            const right = i % 2 === 1;
            return (
              <li
                key={t}
                data-reveal={right ? "right" : "left"}
                style={d(60)}
                className={`thought flex max-w-3xl items-baseline gap-5 border-t border-primary-foreground/15 pt-6 md:gap-8 ${right ? "md:ml-auto" : ""}`}
              >
                <span aria-hidden="true" className="eyebrow shrink-0 text-gold-soft">
                  {pad2(i)}
                </span>
                <p
                  className={`font-serif italic leading-[1.1] text-balance ${i === 0 ? "text-4xl md:text-6xl" : "text-3xl md:text-[2.75rem]"}`}
                >
                  {t}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
