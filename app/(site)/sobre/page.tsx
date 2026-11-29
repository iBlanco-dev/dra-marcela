import Image from "next/image";
import Link from "next/link";
import { Breadcrumb, simpleCrumbs } from "@/components/layout/Breadcrumb";
import { PageHero } from "@/components/layout/PageHero";
import { InstHeading } from "@/components/institutional/InstHeading";
import { ButtonLink } from "@/components/ui/Button";
import { CountUp } from "@/components/ui/CountUp";
import { CtaBand } from "@/components/ui/CtaBand";
import { ImageSlot } from "@/components/ui/ImageSlot";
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

const chapters: { title: string; body: string; marker?: string }[] = [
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
        image={{ src: "/images/marcela-office.jpg", alt: "Dra. Marcela Verbena em atividade clínica no consultório" }}
        eyebrow="Sobre Marcela Verbena"
        title={
          <>
            Mais do que tratar doenças, <em>quero compreender como o corpo responde.</em>
          </>
        }
        lead="Médica — CRM-SP 121036 · Fundadora e diretora médica da Relive Med Clinic."
        asideCard={false}
        aside={
          <div className="relative mx-auto w-full max-w-sm">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-[0_50px_100px_-50px_rgba(0,0,0,0.8)] ring-1 ring-creme/15">
              <Image
                src="/images/marcela-stool.png"
                alt="Retrato da Dra. Marcela Verbena"
                width={1086}
                height={1448}
                sizes="(min-width: 1024px) 384px, 92vw"
                loading="eager"
                fetchPriority="high"
                className="h-full w-full object-cover"
                style={{ objectPosition: "50% 15%" }}
              />
            </div>
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Credenciais">
              <li className="inst-tag inst-tag--dark">CRM-SP 121036</li>
              <li className="inst-tag inst-tag--dark">Medicina · UNIMES · 2005</li>
              <li className="inst-tag inst-tag--dark">Relive Med Clinic · Campinas</li>
            </ul>
          </div>
        }
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/agendar" variant="light">
            Agendar consulta
          </ButtonLink>
          <ButtonLink href="/abordagem" variant="ghost-light" arrow={false}>
            Minha abordagem
          </ButtonLink>
        </div>
      </PageHero>

      <div className="inst-page pb-4">
        {/* Biografia */}
        <section aria-labelledby="sobre-bio" className="container-editorial pt-20 md:pt-28">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <InstHeading
                id="sobre-bio"
                eyebrow="Biografia"
                title={
                  <>
                    Uma médica que aprendeu a olhar para <em>o que os exames isolados não explicam.</em>
                  </>
                }
              />
              <div data-reveal className="inst-body mt-10 grid gap-6 text-lg md:grid-cols-2 md:gap-10">
                <p>
                  A Dra. Marcela Verbena é médica, formada em Medicina em 2005 pela Universidade Metropolitana de Santos — UNIMES, inscrita
                  no CRM-SP sob o número 121036.
                </p>
                <div className="space-y-6">
                  <p>É fundadora e diretora médica da Relive Med Clinic, localizada em Campinas.</p>
                  <p>
                    Sua trajetória clínica foi marcada pelo acompanhamento de pacientes que apresentavam sintomas persistentes, dificuldade
                    de emagrecimento, perda de energia, alterações hormonais e redução de qualidade de vida, mesmo após diferentes
                    tentativas de tratamento.
                  </p>
                </div>
              </div>
            </div>
            <figure data-reveal="scale" style={{ ["--d" as string]: "120ms" }} className="lg:col-span-5">
              <div className="inst-photo aspect-[4/5]">
                <Image
                  src="/images/marcela-portrait.jpg"
                  alt="Retrato editorial da Dra. Marcela Verbena"
                  width={1280}
                  height={1920}
                  sizes="(min-width: 1320px) 480px, (min-width: 1024px) 38vw, 100vw"
                  className="h-full w-full object-cover"
                  style={{ objectPosition: "50% 18%" }}
                />
              </div>
              <figcaption className="inst-label mt-4">Escuta antes de prescrever</figcaption>
            </figure>
          </div>

          {/* Fatos institucionais */}
          <dl
            aria-label="Fatos institucionais"
            data-stagger
            className="mt-20 grid grid-cols-2 gap-x-6 gap-y-10 border-y border-[#d9cfc2] py-10 md:grid-cols-4 md:py-12"
          >
            {[
              { k: "Formada em Medicina", v: <CountUp to={doctor.graduationYear} /> },
              { k: "Pós-graduações", v: <CountUp to={doctor.credentials.length} duration={900} /> },
              { k: "Áreas de atuação", v: <CountUp to={13} duration={1200} /> },
              { k: "Registro", v: "CRM-SP 121036" },
            ].map((f, i) => (
              <div
                key={f.k}
                style={{ ["--i" as string]: i }}
                className="flex flex-col-reverse gap-3"
              >
                <dt className="inst-label">{f.k}</dt>
                <dd className="font-display text-[clamp(1.7rem,3.2vw,2.8rem)] font-bold leading-none text-carvao">{f.v}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* A pergunta — bloco escuro intermediário */}
        <section aria-labelledby="sobre-pergunta" className="inst-dark mt-24 md:mt-32">
          <div className="container-editorial grid gap-14 py-20 md:py-28 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <p data-reveal="fade" className="eyebrow !text-taupe-claro">
                A pergunta que orienta a trajetória
              </p>
              <h2
                id="sobre-pergunta"
                data-reveal
                className="mt-8 font-sans text-[clamp(1.9rem,3.6vw,3.2rem)] font-light leading-[1.15] tracking-[-0.01em] text-creme"
              >
                Essa experiência a levou a formular uma pergunta: o que determina a capacidade do organismo de responder?
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pt-16">
              <p data-reveal style={{ ["--d" as string]: "120ms" }} className="inst-italic text-[clamp(1.25rem,1.8vw,1.55rem)] leading-snug text-taupe-claro">
                A partir dessa investigação, desenvolveu o conceito de{" "}
                <Link
                  href="/responsividade-biologica"
                  className="text-creme underline decoration-taupe decoration-1 underline-offset-[5px] transition-colors hover:decoration-creme"
                >
                  Responsividade Biológica™
                </Link>
                , utilizado como uma lente para observar a interação entre metabolismo, recuperação, sono, saúde hormonal, músculos,
                comportamento e ambiente.
              </p>
              <ul data-stagger className="mt-10 flex flex-wrap gap-2" aria-label="Dimensões observadas">
                {dimensions.map((t, i) => (
                  <li key={t} style={{ ["--i" as string]: i }} className="inst-tag">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Trajetória — lista numerada fina + foto */}
        <section aria-labelledby="sobre-trajetoria" className="container-editorial mt-24 md:mt-32">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <InstHeading
                  id="sobre-trajetoria"
                  eyebrow="Trajetória"
                  title={
                    <>
                      Capítulos que constroem <em>uma médica.</em>
                    </>
                  }
                />
                <figure data-reveal="scale" className="mt-10">
                  <div className="inst-photo aspect-[4/3]">
                    <Image
                      src="/images/marcela-office.jpg"
                      alt="Dra. Marcela em atividade clínica"
                      width={1080}
                      height={1920}
                      sizes="(min-width: 1024px) 36vw, 100vw"
                      className="h-full w-full object-cover"
                      style={{ objectPosition: "50% 35%" }}
                    />
                  </div>
                  <figcaption className="inst-body mt-4 text-[0.95rem]">
                    Estudo, escuta e raciocínio clínico: a rotina por trás de cada avaliação.
                  </figcaption>
                </figure>
              </div>
            </div>
            <ol data-stagger className="inst-numlist inst-numlist--lined lg:col-span-7" aria-label="Capítulos da trajetória">
              {chapters.map((c, i) => (
                <li key={c.title} style={{ ["--i" as string]: i }}>
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-3">
                      <h3 className="inst-card-title">{c.title}</h3>
                      {c.marker && <span className="inst-tag">{c.marker}</span>}
                    </div>
                    <p className="inst-body mt-3">{c.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Formação e credenciais */}
        <section aria-labelledby="sobre-credenciais" className="container-editorial mt-24 md:mt-32">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <InstHeading
                id="sobre-credenciais"
                eyebrow="Formação e registro"
                size="md"
                title={
                  <>
                    Credenciais, <em>com transparência.</em>
                  </>
                }
              />
              <p data-reveal className="inst-box inst-box--fill mt-8 text-[0.95rem] leading-relaxed text-cinza">
                Pós-graduações lato sensu são formação complementar e não equivalem a título de especialista (RQE).
              </p>
            </div>
            <dl data-stagger className="inst-card grid gap-0 p-2 sm:grid-cols-2 lg:col-span-7">
              {credentials.map((c, i) => (
                <div
                  key={c.v}
                  style={{ ["--i" as string]: i }}
                  className={`flex flex-col items-start gap-3 p-5 md:p-6 ${i === credentials.length - 1 && credentials.length % 2 === 1 ? "sm:col-span-2" : ""}`}
                >
                  <dt className="inst-tag">{c.k}</dt>
                  <dd className="font-display text-[1.15rem] font-semibold leading-snug text-carvao">{c.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Bastidores */}
        <section aria-labelledby="sobre-bastidores" className="container-editorial mt-24 md:mt-32">
          <InstHeading
            id="sobre-bastidores"
            eyebrow="Bastidores"
            size="md"
            title={
              <>
                Entre o consultório, o estudo <em>e a escuta.</em>
              </>
            }
          />
          <div className="mt-12 grid gap-4 md:grid-cols-3 md:gap-5">
            <div data-reveal="scale">
              <ImageSlot
                id="sobre-conversa-consulta"
                suggestion="Dra. Marcela conversando com paciente na mesa do consultório da Relive, paciente de costas e não identificável; plano médio horizontal, luz natural, clima de escuta atenta."
                alt="Dra. Marcela Verbena conversando com uma paciente durante consulta na Relive Med Clinic"
                aspect="4/3"
                tone="cream"
                sizes="(min-width: 768px) 33vw, 100vw"
                frameClassName="inst-photo"
              />
            </div>
            <div data-reveal="scale" style={{ ["--d" as string]: "80ms" }}>
              <ImageSlot
                id="sobre-estudo-mesa"
                suggestion="Close das mãos da Dra. Marcela anotando em caderno sobre a mesa do consultório, com artigos científicos ao lado; luz natural lateral, lente 50 mm, fundo desfocado."
                alt="Mãos da Dra. Marcela Verbena fazendo anotações clínicas sobre a mesa do consultório"
                aspect="4/3"
                tone="sand"
                sizes="(min-width: 768px) 33vw, 100vw"
                frameClassName="inst-photo"
              />
            </div>
            <div data-reveal="scale" style={{ ["--d" as string]: "160ms" }}>
              <ImageSlot
                id="sobre-detalhe-jaleco"
                suggestion="Detalhe do jaleco branco com bordado do nome e estetoscópio apoiado na cadeira; tons neutros, luz suave da janela, enquadramento horizontal fechado."
                alt="Detalhe do jaleco da Dra. Marcela Verbena com estetoscópio"
                aspect="4/3"
                tone="cream"
                sizes="(min-width: 768px) 33vw, 100vw"
                frameClassName="inst-photo"
              />
            </div>
          </div>
        </section>

        <CtaBand
          eyebrow="Próximo passo"
          title="Uma consulta pensada para escutar sua história — não apenas seus exames."
          primaryLabel="Agendar consulta"
        />
      </div>
    </>
  );
}
