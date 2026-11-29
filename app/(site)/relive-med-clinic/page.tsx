import Image from "next/image";
import { Breadcrumb, simpleCrumbs } from "@/components/layout/Breadcrumb";
import { PageHero } from "@/components/layout/PageHero";
import { ClinicCard } from "@/components/institutional/ClinicCard";
import { InstHeading } from "@/components/institutional/InstHeading";
import { ReliveCard } from "@/components/institutional/ReliveCard";
import { ButtonLink } from "@/components/ui/Button";
import { CtaBand } from "@/components/ui/CtaBand";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { JsonLd } from "@/components/seo/JsonLd";
import { clinicNode, graph, ids, webPageNode, websiteNode } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";
import { clinic } from "@/lib/site";

const PATH = "/relive-med-clinic";

export const metadata = buildMetadata({
  title: "Relive Med Clinic | Onde a Dra. Marcela atende",
  description:
    "A Relive Med Clinic, em Campinas, é o espaço fundado pela Dra. Marcela Verbena para avaliação médica, saúde metabólica, composição corporal e vitalidade.",
  path: PATH,
  ogTitle: "Relive Med Clinic",
  ogDescription: "O espaço onde a visão de medicina da Dra. Marcela Verbena ganha forma.",
  // O original usa o logotipo declarando 1200×630; aqui as dimensões reais do arquivo local.
  image: { url: "/images/relive-logo.jpg", width: 941, height: 961, alt: "Logotipo Relive Med Clinic" },
});

type Pillar = {
  title: string;
  label: string;
  body: string;
  slot: { id: string; suggestion: string; alt: string; tone: "cream" | "sand" };
};

/** Ambiente · Filosofia · Estrutura — textos do original, cada um com sua foto sugerida. */
const pillars: Pillar[] = [
  {
    title: "Ambiente",
    label: "Espaço",
    body: "Um espaço projetado para escuta longa, avaliação criteriosa e continuidade de cuidado — o contrário da consulta apressada.",
    slot: {
      id: "relive-recepcao",
      suggestion:
        "Recepção da Relive com poltronas, plantas e luz natural entrando pela janela; sem pessoas ou com recepcionista ao fundo desfocada; plano aberto horizontal, lente 24–35 mm, tons claros.",
      alt: "Recepção da Relive Med Clinic, em Campinas, com ambiente claro e acolhedor",
      tone: "cream",
    },
  },
  {
    title: "Filosofia",
    label: "Cuidado",
    body: "Integrar áreas antes tratadas de forma isolada, colocando o paciente — e a sua história — no centro da decisão clínica.",
    slot: {
      id: "relive-consultorio",
      suggestion:
        "Consultório da Dra. Marcela: mesa de madeira, duas cadeiras frente a frente, estante com livros; luz suave da tarde, enquadramento a partir da porta, sem pacientes.",
      alt: "Consultório da Dra. Marcela Verbena na Relive Med Clinic",
      tone: "sand",
    },
  },
  {
    title: "Estrutura",
    label: "Tecnologia",
    body: "A clínica reúne estrutura física e tecnológica que dá suporte a avaliações, acompanhamento e tratamentos individualizados. Detalhes sobre tecnologias e serviços específicos podem ser confirmados diretamente com a equipe da Relive.",
    slot: {
      id: "relive-sala-avaliacao",
      suggestion:
        "Sala de avaliação da Relive, limpa e organizada, com maca e equipamento de avaliação corporal ao fundo, sem marcas visíveis; luz difusa, plano médio, tons neutros.",
      alt: "Sala de avaliação da Relive Med Clinic com estrutura para atendimento individualizado",
      tone: "cream",
    },
  },
];

const details = [
  {
    id: "relive-detalhe-luz",
    suggestion: "Detalhe de luz natural atravessando cortina de linho sobre poltrona da recepção; close, tons claros, profundidade de campo rasa.",
    alt: "Detalhe da recepção da Relive Med Clinic com luz natural",
  },
  {
    id: "relive-detalhe-plantas",
    suggestion: "Vaso com planta e livros sobre aparador de madeira no corredor da clínica; luz lateral suave, enquadramento vertical.",
    alt: "Detalhe decorativo com planta e livros no corredor da Relive Med Clinic",
  },
  {
    id: "relive-detalhe-logo-parede",
    suggestion: "Logotipo da Relive aplicado na parede da recepção, em plano fechado levemente diagonal; luz quente, fundo neutro.",
    alt: "Logotipo da Relive Med Clinic na parede da recepção",
  },
  {
    id: "relive-detalhe-cha",
    suggestion: "Xícara de chá e copo d'água servidos na mesinha da sala de espera; close em luz natural da manhã, tons claros.",
    alt: "Mesa da sala de espera da Relive Med Clinic com chá servido",
  },
];

export default function ReliveMedClinicPage() {
  return (
    <>
      <JsonLd
        data={graph(
          clinicNode(),
          websiteNode(),
          webPageNode({ path: PATH, name: "Relive Med Clinic", extra: { about: { "@id": ids.clinic } } }),
        )}
      />
      <Breadcrumb items={simpleCrumbs("Relive Med Clinic", PATH)} />
      <PageHero
        variant="dark"
        image={{
          src: "/images/relive-fachada.webp",
          alt: "Fachada da Relive Med Clinic na Rua Sir Alexander Fleming, Nova Campinas, Campinas",
        }}
        eyebrow="Onde atendo"
        title={
          <>
            A Relive é o lugar onde minha visão de medicina <em>ganhou forma.</em>
          </>
        }
        lead="A Relive Med Clinic foi fundada pela Dra. Marcela Verbena como um espaço dedicado à avaliação médica, à saúde metabólica, à composição corporal, à vitalidade e à construção de uma vida mais funcional."
      >
        <ButtonLink href="/agendar" variant="light">
          Agendar consulta
        </ButtonLink>
        <ButtonLink href={clinic.externalSiteUrl} variant="ghost-light" external>
          Conheça o site da Relive
        </ButtonLink>
      </PageHero>

      <div className="inst-page pb-4">
        {/* A clínica — cards com foto no topo */}
        <section aria-labelledby="relive-clinica" className="container-editorial pt-20 md:pt-28">
          <InstHeading
            id="relive-clinica"
            eyebrow="A clínica"
            title={
              <>
                Um espaço pensado <em>para o tempo da escuta.</em>
              </>
            }
          />
          <ul data-stagger className="mt-14 grid gap-4 border-t border-[#d9cfc2] pt-10 md:grid-cols-3 md:gap-5">
            {pillars.map((p, i) => (
              <li key={p.title} style={{ ["--i" as string]: i }}>
                <ReliveCard
                  label={p.label}
                  tag="Relive Med Clinic"
                  title={p.title}
                  photo={
                    <ImageSlot
                      id={p.slot.id}
                      suggestion={p.slot.suggestion}
                      alt={p.slot.alt}
                      aspect="4/3"
                      tone={p.slot.tone}
                      sizes="(min-width: 768px) 33vw, 100vw"
                      frameClassName="rounded-none"
                    />
                  }
                >
                  <p>{p.body}</p>
                </ReliveCard>
              </li>
            ))}
          </ul>

          {/* Detalhes — linha de fotos pequenas */}
          <div
            data-stagger
            className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5"
            aria-label="Detalhes da clínica"
            role="group"
          >
            {details.map((d, i) => (
              <div key={d.id} style={{ ["--i" as string]: i }}>
                <ImageSlot
                  id={d.id}
                  suggestion={d.suggestion}
                  alt={d.alt}
                  aspect="4/5"
                  tone={i % 2 ? "sand" : "cream"}
                  sizes="(min-width: 768px) 25vw, 50vw"
                  frameClassName="inst-photo"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Extensão do site da clínica — bloco escuro com o logo creme */}
        <section aria-labelledby="relive-site" className="inst-dark mt-24 md:mt-32">
          <Image
            src="/images/relive-logo-creme.png"
            alt=""
            aria-hidden="true"
            width={480}
            height={311}
            sizes="900px"
            className="inst-watermark -bottom-[12%] -right-[8%] w-[min(70rem,110vw)] max-w-none"
          />
          <div className="container-editorial grid gap-12 py-20 md:py-28 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div className="lg:col-span-5">
              <Image
                src="/images/relive-logo-creme.png"
                alt="Logotipo Relive Med Clinic"
                width={480}
                height={311}
                sizes="(min-width: 768px) 240px, 180px"
                className="h-auto w-44 md:w-60"
              />
              <p className="inst-label mt-8">reliveclinic.com.br</p>
            </div>
            <div className="lg:col-span-7">
              <h2
                id="relive-site"
                data-reveal
                className="font-sans text-[clamp(1.9rem,3.6vw,3.2rem)] font-light leading-[1.15] tracking-[-0.01em] text-creme"
              >
                O espaço onde a visão de medicina da Dra. Marcela Verbena ganha forma.
              </h2>
              <p data-reveal style={{ ["--d" as string]: "120ms" }} className="inst-italic mt-6 max-w-xl text-[clamp(1.2rem,1.7vw,1.45rem)] leading-snug text-taupe-claro">
                Tecnologias e protocolos da clínica estão no site da Relive.
              </p>
              <div data-reveal style={{ ["--d" as string]: "200ms" }} className="mt-10 flex flex-wrap gap-3">
                <ButtonLink href={clinic.externalSiteUrl} variant="light" external>
                  Conheça o site da Relive
                </ButtonLink>
                <ButtonLink href={clinic.instagramUrl} variant="ghost-light" external>
                  @{clinic.instagram}
                </ButtonLink>
              </div>
            </div>
          </div>
        </section>

        {/* Onde estamos — cartão da clínica no padrão "Duas casas" */}
        <section aria-labelledby="relive-onde" className="container-editorial mt-24 md:mt-32">
          <InstHeading
            id="relive-onde"
            eyebrow="Onde estamos"
            title={
              <>
                Nova Campinas, <em>Campinas.</em>
              </>
            }
          />
          <div className="mt-14">
            <ClinicCard />
          </div>
        </section>

        <CtaBand eyebrow="Atendimento presencial" primaryLabel="Agendar consulta" />
      </div>
    </>
  );
}
