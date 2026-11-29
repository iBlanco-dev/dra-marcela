import Image from "next/image";
import Link from "next/link";
import { Breadcrumb, simpleCrumbs } from "@/components/layout/Breadcrumb";
import { PageHero } from "@/components/layout/PageHero";
import { PortraitFrame, SpinningSeal } from "@/components/institutional/PortraitFrame";
import { PullQuote } from "@/components/institutional/PullQuote";
import { Timeline, type TimelineItem } from "@/components/institutional/Timeline";
import { CountUp } from "@/components/ui/CountUp";
import { CtaBand } from "@/components/ui/CtaBand";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JsonLd } from "@/components/seo/JsonLd";
import { clinicNode, graph, ids, physicianNode, webPageNode, websiteNode } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";
import { doctor } from "@/lib/site";

const PATH = "/sobre";

export const metadata = buildMetadata({
  title: "Dra. Marcela Verbena | Médica e Fundadora da Relive",
  description:
    "Conheça a trajetória, a visão médica e os conceitos desenvolvidos pela Dra. Marcela Verbena, fundadora da Relive Med Clinic.",
  path: PATH,
  ogTitle: "Sobre a Dra. Marcela Verbena",
  ogDescription: "Formada em Medicina em 2005 pela UNIMES. Fundadora da Relive Med Clinic.",
  // O original usa marcela-stool.png declarando 1200×630; aqui as dimensões reais.
  image: { url: "/images/marcela-stool.png", width: 1086, height: 1448, alt: "Retrato da Dra. Marcela Verbena" },
});

const chapters: TimelineItem[] = [
  {
    title: "Formação médica",
    marker: String(doctor.graduationYear),
    body: "Formada em Medicina em 2005 pela Universidade Metropolitana de Santos — UNIMES. Inscrita no CRM-SP sob o número 121036.",
  },
  {
    title: "Início da carreira",
    body: "Os primeiros anos foram marcados pela escuta de pacientes com sintomas persistentes, dificuldade de emagrecimento, perda de energia e queda de vitalidade — sinais que não se explicavam por um único exame.",
  },
  {
    title: "Evolução da visão clínica",
    body: "A prática clínica levou Marcela a integrar áreas antes tratadas de forma isolada: metabolismo, hormônios, sono, composição corporal, recuperação, comportamento e ambiente.",
  },
  {
    title: "Fundação da Relive",
    body: "A Relive Med Clinic nasceu como o lugar onde essa forma de olhar para o paciente pôde ganhar estrutura, tecnologia e continuidade.",
  },
  {
    title: "Construção da Responsividade Biológica™",
    body: "A pergunta que orientou toda a trajetória — o que determina a capacidade do organismo de responder? — deu origem a uma estrutura conceitual autoral que hoje organiza sua leitura clínica.",
  },
  {
    title: "Atuação atual",
    body: "Realiza atendimentos presenciais na Relive Med Clinic, em Campinas, com foco em avaliação médica individualizada, saúde metabólica, composição corporal, saúde hormonal e longevidade.",
  },
  {
    title: "Visão de futuro",
    body: "Ampliar a Responsividade Biológica™ como referência de linguagem em saúde, longevidade e recuperação funcional.",
  },
  {
    title: "Compromisso com ciência e individualização",
    body: "Cada paciente é uma história. Nenhum protocolo substitui a escuta, o raciocínio clínico e o acompanhamento contínuo.",
  },
];

const credentials = [
  { k: "Graduação", v: "Medicina — Universidade Metropolitana de Santos (UNIMES), 2005" },
  { k: "Registro", v: doctor.crm },
  ...doctor.credentials.map((c) => ({ k: "Pós-graduação", v: c.replace(/^Pós-graduação em /, "") })),
  { k: "Atuação", v: "Fundadora e diretora médica da Relive Med Clinic, Campinas" },
];

export default function SobrePage() {
  return (
    <>
      <JsonLd
        data={graph(
          physicianNode(),
          webPageNode({
            path: PATH,
            name: "Sobre a Dra. Marcela Verbena",
            type: "ProfilePage",
            extra: { about: { "@id": ids.doctor }, mainEntity: { "@id": ids.doctor } },
          }),
          websiteNode(),
          clinicNode(),
        )}
      />
      <Breadcrumb items={simpleCrumbs("Sobre", PATH)} />
      <PageHero
        eyebrow="Sobre Marcela Verbena"
        title={
          <>
            Mais do que tratar doenças, quero <em>compreender</em> como o corpo responde.
          </>
        }
        lead="Médica — CRM-SP 121036 · Fundadora e diretora médica da Relive Med Clinic."
        aside={
          <PortraitFrame
            src="/images/marcela-stool.png"
            alt="Retrato da Dra. Marcela Verbena"
            width={1086}
            height={1448}
            preload
            objectPosition="50% 15%"
            sizes="(min-width: 1024px) 420px, 90vw"
            badge={<SpinningSeal text="Médica · CRM-SP 121036 · Campinas · " className="absolute -bottom-6 -left-4 md:-left-10" />}
          />
        }
      >
        <ul className="intro-fade flex flex-wrap gap-x-8 gap-y-3 text-sm text-muted-foreground" style={{ ["--d" as string]: "260ms" }}>
          <li className="flex items-center gap-2">
            <span aria-hidden="true" className="h-px w-6 bg-gold" /> Medicina · UNIMES · 2005
          </li>
          <li className="flex items-center gap-2">
            <span aria-hidden="true" className="h-px w-6 bg-gold" /> Relive Med Clinic · Campinas
          </li>
        </ul>
      </PageHero>

      {/* Biografia editorial */}
      <section className="container-editorial mt-10 md:mt-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p data-reveal="fade" className="eyebrow flex items-center gap-3">
              <span className="text-gold">01</span>
              <span aria-hidden="true" className="h-px w-8 bg-gold/60" />
              Biografia
            </p>
            <p data-reveal className="mt-6 font-serif text-3xl leading-tight text-foreground md:text-4xl">
              Uma médica que aprendeu a olhar para o que os exames isolados não explicam.
            </p>
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-muted-foreground lg:col-span-7 lg:col-start-6">
            <p
              data-reveal
              className="first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-7xl first-letter:leading-[0.8] first-letter:text-cocoa"
            >
              A Dra. Marcela Verbena é médica, formada em Medicina em 2005 pela Universidade Metropolitana de Santos — UNIMES, inscrita no
              CRM-SP sob o número 121036.
            </p>
            <p data-reveal>É fundadora e diretora médica da Relive Med Clinic, localizada em Campinas.</p>
            <p data-reveal>
              Sua trajetória clínica foi marcada pelo acompanhamento de pacientes que apresentavam sintomas persistentes, dificuldade de
              emagrecimento, perda de energia, alterações hormonais e redução de qualidade de vida, mesmo após diferentes tentativas de
              tratamento.
            </p>
          </div>
        </div>
      </section>

      {/* Números institucionais */}
      <section aria-label="Fatos institucionais" className="container-editorial mt-20">
        <dl data-stagger className="grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-border bg-border lg:grid-cols-4">
          <div style={{ ["--i" as string]: 0 }} className="bg-background p-6 md:p-8">
            <dt className="eyebrow text-[0.65rem]">Formada em Medicina</dt>
            <dd className="mt-3 font-serif text-5xl text-foreground md:text-6xl">
              <CountUp to={doctor.graduationYear} />
            </dd>
          </div>
          <div style={{ ["--i" as string]: 1 }} className="bg-background p-6 md:p-8">
            <dt className="eyebrow text-[0.65rem]">Pós-graduações</dt>
            <dd className="mt-3 font-serif text-5xl text-foreground md:text-6xl">
              <CountUp to={doctor.credentials.length} duration={900} />
            </dd>
          </div>
          <div style={{ ["--i" as string]: 2 }} className="bg-background p-6 md:p-8">
            <dt className="eyebrow text-[0.65rem]">Áreas de atuação</dt>
            <dd className="mt-3 font-serif text-5xl text-foreground md:text-6xl">
              <CountUp to={13} duration={1200} />
            </dd>
          </div>
          <div style={{ ["--i" as string]: 3 }} className="bg-graphite p-6 text-primary-foreground md:p-8">
            <dt className="eyebrow text-[0.65rem] text-champagne/70">Registro</dt>
            <dd className="mt-4 font-serif text-3xl md:text-4xl">CRM-SP 121036</dd>
          </div>
        </dl>
      </section>

      {/* A pergunta (citação) */}
      <div className="mt-24 md:mt-32">
        <PullQuote cite="A pergunta que orienta a trajetória">
          Essa experiência a levou a formular uma pergunta: o que determina a capacidade do organismo de responder?
        </PullQuote>
      </div>

      <section className="container-editorial mt-20 md:mt-28">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <p data-reveal className="text-xl leading-relaxed text-muted-foreground lg:col-span-7">
            A partir dessa investigação, desenvolveu o conceito de{" "}
            <Link href="/responsividade-biologica" className="gold-underline text-foreground">
              Responsividade Biológica™
            </Link>
            , utilizado como uma lente para observar a interação entre metabolismo, recuperação, sono, saúde hormonal, músculos,
            comportamento e ambiente.
          </p>
          <ul data-stagger className="flex flex-wrap gap-2 lg:col-span-5" aria-label="Dimensões observadas">
            {["Metabolismo", "Recuperação", "Sono", "Saúde hormonal", "Músculos", "Comportamento", "Ambiente"].map((t, i) => (
              <li
                key={t}
                style={{ ["--i" as string]: i }}
                className="rounded-full border border-gold/50 px-4 py-2 text-xs uppercase tracking-[0.18em] text-cocoa"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Trajetória — linha do tempo + foto fixa */}
      <section className="container-editorial mt-28 md:mt-40">
        <SectionHeading index="02" eyebrow="Trajetória" title="Capítulos que constroem uma médica." />
        <div className="mt-16 grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Timeline items={chapters} />
          </div>
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28">
              <div data-reveal="mask" className="frame-arch overflow-hidden">
                <Image
                  src="/images/marcela-office.jpg"
                  alt="Dra. Marcela em atividade clínica"
                  width={1080}
                  height={1920}
                  sizes="(min-width: 1240px) 460px, 38vw"
                  className="parallax-y aspect-[3/4] h-auto w-full scale-110 object-cover"
                  style={{ ["--py" as string]: "-5%" }}
                />
              </div>
              <p data-reveal="fade" className="mt-5 max-w-sm text-sm italic leading-relaxed text-muted-foreground">
                Estudo, escuta e raciocínio clínico: a rotina por trás de cada avaliação.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Formação e credenciais */}
      <section className="mt-28 md:mt-40">
        <div className="grain bg-sand">
          <div className="container-editorial relative z-[2] grid gap-12 py-20 md:py-28 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading index="03" eyebrow="Formação e registro" title="Credenciais, com transparência." />
              <p data-reveal className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground">
                Pós-graduações lato sensu são formação complementar e não equivalem a título de especialista (RQE).
              </p>
            </div>
            <dl className="lg:col-span-7" data-stagger>
              {credentials.map((c, i) => (
                <div
                  key={c.v}
                  style={{ ["--i" as string]: i }}
                  className="grid gap-2 border-b border-cocoa/15 py-5 first:border-t sm:grid-cols-[10rem_1fr] sm:gap-8"
                >
                  <dt className="eyebrow pt-1 text-[0.65rem] text-gold">{c.k}</dt>
                  <dd className="font-serif text-xl text-foreground md:text-2xl">{c.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Colagem — bastidores */}
      <section className="container-editorial mt-28 md:mt-40">
        <SectionHeading index="04" eyebrow="Bastidores" title="Entre o consultório, o estudo e a escuta." />
        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-12 md:gap-6">
          <div data-reveal="mask" className="col-span-2 md:col-span-5 md:row-span-2">
            <div className="frame-arch overflow-hidden">
              <Image
                src="/images/marcela-portrait.jpg"
                alt="Retrato editorial da Dra. Marcela Verbena"
                width={1280}
                height={1920}
                sizes="(min-width: 768px) 40vw, 100vw"
                className="aspect-[3/4] h-auto w-full object-cover"
              />
            </div>
          </div>
          <div data-reveal style={{ ["--d" as string]: "120ms" }} className="col-span-1 md:col-span-4 md:mt-16">
            <ImageSlot
              id="sobre-estudo-mesa"
              suggestion="Close das mãos da Dra. Marcela anotando em caderno sobre a mesa do consultório, com artigos científicos e caneta dourada; luz natural lateral, lente 50 mm, fundo desfocado."
              alt="Mãos da Dra. Marcela Verbena fazendo anotações clínicas sobre a mesa do consultório"
              aspect="4/5"
              tone="champagne"
              frameClassName="rounded-sm"
            />
          </div>
          <div data-reveal style={{ ["--d" as string]: "200ms" }} className="col-span-1 md:col-span-3">
            <ImageSlot
              id="sobre-detalhe-jaleco"
              suggestion="Detalhe do jaleco branco com bordado do nome e estetoscópio apoiado na cadeira; tons neutros, luz suave da janela, enquadramento vertical fechado."
              alt="Detalhe do jaleco da Dra. Marcela Verbena com estetoscópio"
              aspect="3/4"
              tone="sand"
              frameClassName="frame-oval"
            />
          </div>
          <div data-reveal style={{ ["--d" as string]: "260ms" }} className="col-span-2 md:col-span-7">
            <ImageSlot
              id="sobre-conversa-consulta"
              suggestion="Dra. Marcela conversando com paciente na mesa do consultório da Relive, paciente de costas e não identificável; plano médio horizontal, luz natural, clima de escuta atenta."
              alt="Dra. Marcela Verbena conversando com uma paciente durante consulta na Relive Med Clinic"
              aspect="16/9"
              tone="cocoa"
              frameClassName="rounded-sm"
            />
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Próximo passo"
        title="Uma consulta pensada para escutar sua história — não apenas seus exames."
        primaryLabel="Agendar consulta"
      />
    </>
  );
}
