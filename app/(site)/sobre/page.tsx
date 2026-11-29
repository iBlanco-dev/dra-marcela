import Image from "next/image";
import Link from "next/link";
import { Breadcrumb, simpleCrumbs } from "@/components/layout/Breadcrumb";
import { PageHero } from "@/components/layout/PageHero";
import { ChapterRail, type Chapter } from "@/components/institutional/ChapterRail";
import { GlassChip } from "@/components/institutional/GlassChip";
import { PortraitCard } from "@/components/institutional/PortraitCard";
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

const chapters: Chapter[] = [
  {
    title: "Formação médica",
    marker: String(doctor.graduationYear),
    tone: "clay",
    body: "Formada em Medicina em 2005 pela Universidade Metropolitana de Santos — UNIMES. Inscrita no CRM-SP sob o número 121036.",
  },
  {
    title: "Início da carreira",
    tone: "paper",
    body: "Os primeiros anos foram marcados pela escuta de pacientes com sintomas persistentes, dificuldade de emagrecimento, perda de energia e queda de vitalidade — sinais que não se explicavam por um único exame.",
  },
  {
    title: "Evolução da visão clínica",
    tone: "sage",
    body: "A prática clínica levou Marcela a integrar áreas antes tratadas de forma isolada: metabolismo, hormônios, sono, composição corporal, recuperação, comportamento e ambiente.",
  },
  {
    title: "Fundação da Relive",
    tone: "moss",
    body: "A Relive Med Clinic nasceu como o lugar onde essa forma de olhar para o paciente pôde ganhar estrutura, tecnologia e continuidade.",
  },
  {
    title: "Construção da Responsividade Biológica™",
    tone: "blush",
    body: "A pergunta que orientou toda a trajetória — o que determina a capacidade do organismo de responder? — deu origem a uma estrutura conceitual autoral que hoje organiza sua leitura clínica.",
  },
  {
    title: "Atuação atual",
    tone: "paper",
    body: "Realiza atendimentos presenciais na Relive Med Clinic, em Campinas, com foco em avaliação médica individualizada, saúde metabólica, composição corporal, saúde hormonal e longevidade.",
  },
  {
    title: "Visão de futuro",
    tone: "sage",
    body: "Ampliar a Responsividade Biológica™ como referência de linguagem em saúde, longevidade e recuperação funcional.",
  },
  {
    title: "Compromisso com ciência e individualização",
    tone: "clay",
    body: "Cada paciente é uma história. Nenhum protocolo substitui a escuta, o raciocínio clínico e o acompanhamento contínuo.",
  },
];

const credentials = [
  { k: "Graduação", v: "Medicina — Universidade Metropolitana de Santos (UNIMES), 2005" },
  { k: "Registro", v: doctor.crm },
  ...doctor.credentials.map((c) => ({ k: "Pós-graduação", v: c.replace(/^Pós-graduação em /, "") })),
  { k: "Atuação", v: "Fundadora e diretora médica da Relive Med Clinic, Campinas" },
];

const dimensions = ["Metabolismo", "Recuperação", "Sono", "Saúde hormonal", "Músculos", "Comportamento", "Ambiente"];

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
        variant="dark"
        eyebrow="Sobre Marcela Verbena"
        title={
          <>
            Mais do que tratar doenças, quero <em>compreender</em> como o corpo responde.
          </>
        }
        lead="Médica — CRM-SP 121036 · Fundadora e diretora médica da Relive Med Clinic."
        asideCard={false}
        aside={
          <PortraitCard
            src="/images/marcela-stool.png"
            alt="Retrato da Dra. Marcela Verbena"
            width={1086}
            height={1448}
            preload
            objectPosition="50% 15%"
            sizes="(min-width: 1024px) 460px, 92vw"
            topChip={
              <GlassChip dark dot>
                CRM-SP 121036
              </GlassChip>
            }
            chips={
              <>
                <GlassChip>Medicina · UNIMES · 2005</GlassChip>
                <GlassChip>Relive Med Clinic · Campinas</GlassChip>
              </>
            }
          />
        }
      />

      {/* Biografia em bento: texto + retrato + fatos */}
      <section aria-labelledby="sobre-bio" className="container-editorial mt-16 md:mt-24">
        <div className="bento">
          <div data-reveal className="card-soft flex flex-col p-8 md:col-span-4 md:p-12">
            <span className="tag tag-dot self-start">Biografia</span>
            <h2 id="sobre-bio" className="display-lg mt-6 text-balance text-forest">
              Uma médica que aprendeu a olhar para o que os exames isolados <em className="text-clay">não explicam</em>.
            </h2>
            <div className="mt-8 grid gap-5 text-lg leading-relaxed text-muted-foreground md:grid-cols-2 md:gap-8">
              <p>
                A Dra. Marcela Verbena é médica, formada em Medicina em 2005 pela Universidade Metropolitana de Santos — UNIMES, inscrita no
                CRM-SP sob o número 121036.
              </p>
              <div className="space-y-5">
                <p>É fundadora e diretora médica da Relive Med Clinic, localizada em Campinas.</p>
                <p>
                  Sua trajetória clínica foi marcada pelo acompanhamento de pacientes que apresentavam sintomas persistentes, dificuldade de
                  emagrecimento, perda de energia, alterações hormonais e redução de qualidade de vida, mesmo após diferentes tentativas de
                  tratamento.
                </p>
              </div>
            </div>
          </div>
          <div data-reveal="scale" style={{ ["--d" as string]: "120ms" }} className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] md:col-span-2 md:aspect-auto md:min-h-[28rem]">
            <Image
              src="/images/marcela-portrait.jpg"
              alt="Retrato editorial da Dra. Marcela Verbena"
              width={1280}
              height={1920}
              sizes="(min-width: 1240px) 420px, (min-width: 768px) 33vw, 100vw"
              className="absolute inset-0 h-full w-full object-cover"
              style={{ objectPosition: "50% 18%" }}
            />
            <GlassChip className="absolute bottom-4 left-4">Escuta antes de prescrever</GlassChip>
          </div>
        </div>

        <dl aria-label="Fatos institucionais" data-stagger className="bento mt-[clamp(0.75rem,1.4vw,1.25rem)]">
          <div style={{ ["--i" as string]: 0 }} className="card-sage p-7 md:col-span-2 md:p-9">
            <dt className="text-sm font-medium text-forest/75">Formada em Medicina</dt>
            <dd className="display-xl mt-6 text-forest">
              <CountUp to={doctor.graduationYear} />
            </dd>
          </div>
          <div style={{ ["--i" as string]: 1 }} className="card-blush p-7 md:col-span-1 md:p-9">
            <dt className="text-sm font-medium text-forest/75">Pós-graduações</dt>
            <dd className="display-xl mt-6 text-forest">
              <CountUp to={doctor.credentials.length} duration={900} />
            </dd>
          </div>
          <div style={{ ["--i" as string]: 2 }} className="card-moss p-7 md:col-span-1 md:p-9">
            <dt className="text-sm font-medium text-cream/75">Áreas de atuação</dt>
            <dd className="display-xl mt-6">
              <CountUp to={13} duration={1200} />
            </dd>
          </div>
          <div style={{ ["--i" as string]: 3 }} className="relative overflow-hidden rounded-[1.75rem] bg-forest p-7 text-cream md:col-span-2 md:p-9">
            <span aria-hidden="true" className="ring absolute -right-10 -top-10 h-44 w-44 opacity-70" style={{ ["--p" as string]: 72, ["--w" as string]: "5px" }} />
            <dt className="relative text-sm font-medium text-cream/75">Registro</dt>
            <dd className="display-lg relative mt-6">CRM-SP 121036</dd>
          </div>
        </dl>
      </section>

      {/* A pergunta — statement em terracota + a lente */}
      <section aria-label="A pergunta que orienta a trajetória" className="container-editorial mt-24 md:mt-32">
        <div className="bento">
          <figure data-reveal className="card-clay relative overflow-hidden p-8 md:col-span-4 md:p-14">
            <span aria-hidden="true" className="orb orb-blush -right-24 -top-24 h-72 w-72" />
            <blockquote className="relative">
              <p className="display-lg text-balance">
                Essa experiência a levou a formular uma pergunta: o que determina a capacidade do organismo de responder?
              </p>
            </blockquote>
            <figcaption className="tag relative mt-10 bg-forest text-cream">A pergunta que orienta a trajetória</figcaption>
          </figure>
          <div data-reveal style={{ ["--d" as string]: "120ms" }} className="card-moss flex flex-col p-8 md:col-span-2 md:p-10">
            <p className="text-lg leading-relaxed text-cream/85">
              A partir dessa investigação, desenvolveu o conceito de{" "}
              <Link href="/responsividade-biologica" className="font-medium text-cream underline decoration-clay-soft decoration-2 underline-offset-4">
                Responsividade Biológica™
              </Link>
              , utilizado como uma lente para observar a interação entre metabolismo, recuperação, sono, saúde hormonal, músculos,
              comportamento e ambiente.
            </p>
            <ul className="mt-auto flex flex-wrap gap-2 pt-8" aria-label="Dimensões observadas">
              {dimensions.map((t) => (
                <li key={t} className="tag tag-dark">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Trajetória — rail de capítulos num painel escuro */}
      <section className="panel-bleed section-dark relative mt-24 md:mt-32">
        <span aria-hidden="true" className="orb orb-sage left-[-10%] top-[-20%] h-[28rem] w-[28rem] opacity-30" />
        <div className="container-editorial relative py-20 md:py-28">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <SectionHeading
                dark
                eyebrow="Trajetória"
                title={
                  <>
                    Capítulos que constroem uma <em className="text-clay-soft">médica</em>.
                  </>
                }
              />
            </div>
            <div data-reveal="scale" className="relative overflow-hidden rounded-[1.75rem] lg:col-span-5">
              <Image
                src="/images/marcela-office.jpg"
                alt="Dra. Marcela em atividade clínica"
                width={1080}
                height={1920}
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="aspect-[16/10] h-auto w-full object-cover"
                style={{ objectPosition: "50% 35%" }}
              />
              <p className="glass absolute inset-x-3 bottom-3 rounded-[1.25rem] px-5 py-3 text-sm leading-snug text-forest">
                Estudo, escuta e raciocínio clínico: a rotina por trás de cada avaliação.
              </p>
            </div>
          </div>
          <div className="mt-12">
            <ChapterRail items={chapters} label="Capítulos da trajetória (role para o lado)" />
            <p aria-hidden="true" className="mt-5 text-sm text-cream/60 md:hidden">
              Deslize para o lado →
            </p>
          </div>
        </div>
      </section>

      {/* Formação e credenciais em pílulas */}
      <section className="container-editorial mt-24 md:mt-32">
        <div className="bento">
          <div className="card-sage flex flex-col p-8 md:col-span-2 md:p-10">
            <SectionHeading
              eyebrow="Formação e registro"
              title={
                <>
                  Credenciais, com <em>transparência</em>.
                </>
              }
            />
            <p data-reveal className="mt-auto pt-8 text-sm leading-relaxed text-forest/80">
              Pós-graduações lato sensu são formação complementar e não equivalem a título de especialista (RQE).
            </p>
          </div>
          <dl data-stagger className="card-soft flex flex-wrap content-start gap-3 p-6 md:col-span-4 md:p-10">
            {credentials.map((c, i) => (
              <div key={c.v} style={{ ["--i" as string]: i }} className="rounded-[1.5rem] bg-mist px-6 py-4">
                <dt className="text-xs font-medium text-[oklch(48%_0.035_75)]">{c.k}</dt>
                <dd className="mt-1 text-lg font-medium leading-snug text-forest md:text-xl">{c.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Bastidores — bento de fotos */}
      <section aria-labelledby="sobre-bastidores" className="container-editorial mt-24 md:mt-32">
        <div className="bento">
          <div className="card-blush flex flex-col justify-between p-8 md:col-span-2 md:p-10">
            <span className="tag self-start">Bastidores</span>
            <h2 id="sobre-bastidores" className="display-md mt-10 text-balance text-forest">
              Entre o consultório, o estudo e a <em>escuta</em>.
            </h2>
          </div>
          <div data-reveal="scale" className="md:col-span-4">
            <ImageSlot
              id="sobre-conversa-consulta"
              suggestion="Dra. Marcela conversando com paciente na mesa do consultório da Relive, paciente de costas e não identificável; plano médio horizontal, luz natural, clima de escuta atenta."
              alt="Dra. Marcela Verbena conversando com uma paciente durante consulta na Relive Med Clinic"
              aspect="16/9"
              tone="moss"
              sizes="(min-width: 768px) 66vw, 100vw"
            />
          </div>
          <div data-reveal="scale" className="md:col-span-3">
            <ImageSlot
              id="sobre-estudo-mesa"
              suggestion="Close das mãos da Dra. Marcela anotando em caderno sobre a mesa do consultório, com artigos científicos ao lado; luz natural lateral, lente 50 mm, fundo desfocado."
              alt="Mãos da Dra. Marcela Verbena fazendo anotações clínicas sobre a mesa do consultório"
              aspect="4/3"
              tone="cream"
              sizes="(min-width: 768px) 50vw, 100vw"
            />
          </div>
          <div data-reveal="scale" style={{ ["--d" as string]: "120ms" }} className="md:col-span-3">
            <ImageSlot
              id="sobre-detalhe-jaleco"
              suggestion="Detalhe do jaleco branco com bordado do nome e estetoscópio apoiado na cadeira; tons neutros, luz suave da janela, enquadramento horizontal fechado."
              alt="Detalhe do jaleco da Dra. Marcela Verbena com estetoscópio"
              aspect="4/3"
              tone="sage"
              sizes="(min-width: 768px) 50vw, 100vw"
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
