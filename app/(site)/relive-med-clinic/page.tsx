import Image from "next/image";
import { Breadcrumb, simpleCrumbs } from "@/components/layout/Breadcrumb";
import { PageHero } from "@/components/layout/PageHero";
import { ContactList } from "@/components/institutional/ContactList";
import { MapPanel } from "@/components/institutional/MapPanel";
import { ButtonLink } from "@/components/ui/Button";
import { CtaBand } from "@/components/ui/CtaBand";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { SectionHeading } from "@/components/ui/SectionHeading";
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

/** Ambiente · Filosofia · Estrutura — textos do original, cada um com sua foto sugerida. */
const pillars = [
  {
    title: "Ambiente",
    body: "Um espaço projetado para escuta longa, avaliação criteriosa e continuidade de cuidado — o contrário da consulta apressada.",
    slot: {
      id: "relive-recepcao",
      suggestion:
        "Recepção da Relive com poltronas, plantas e luz natural entrando pela janela; sem pessoas ou com recepcionista ao fundo desfocada; plano aberto horizontal, lente 24–35 mm, tons claros.",
      alt: "Recepção da Relive Med Clinic, em Campinas, com ambiente claro e acolhedor",
      tone: "sand" as const,
    },
  },
  {
    title: "Filosofia",
    body: "Integrar áreas antes tratadas de forma isolada, colocando o paciente — e a sua história — no centro da decisão clínica.",
    slot: {
      id: "relive-consultorio",
      suggestion:
        "Consultório da Dra. Marcela: mesa de madeira, duas cadeiras frente a frente, estante com livros; luz suave da tarde, enquadramento a partir da porta, sem pacientes.",
      alt: "Consultório da Dra. Marcela Verbena na Relive Med Clinic",
      tone: "champagne" as const,
    },
  },
  {
    title: "Estrutura",
    body: "A clínica reúne estrutura física e tecnológica que dá suporte a avaliações, acompanhamento e tratamentos individualizados. Detalhes sobre tecnologias e serviços específicos podem ser confirmados diretamente com a equipe da Relive.",
    slot: {
      id: "relive-sala-avaliacao",
      suggestion:
        "Sala de avaliação da Relive, limpa e organizada, com maca e equipamento de avaliação corporal ao fundo, sem marcas visíveis; luz difusa, plano médio, tons neutros.",
      alt: "Sala de avaliação da Relive Med Clinic com estrutura para atendimento individualizado",
      tone: "cocoa" as const,
    },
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
        eyebrow="Onde atendo"
        title={
          <>
            A Relive é o lugar onde minha visão de medicina <em>ganhou forma</em>.
          </>
        }
        lead="A Relive Med Clinic foi fundada pela Dra. Marcela Verbena como um espaço dedicado à avaliação médica, à saúde metabólica, à composição corporal, à vitalidade e à construção de uma vida mais funcional."
        aside={
          <div className="grain relative mx-auto max-w-sm rounded-sm bg-champagne/60 p-10">
            <div className="relative z-[2] flex flex-col items-center text-center">
              <Image
                src="/images/relive-logo.jpg"
                alt="Logotipo Relive Med Clinic"
                width={941}
                height={961}
                sizes="176px"
                className="h-44 w-auto rounded-sm mix-blend-multiply"
              />
              <p className="eyebrow mt-6 text-[0.65rem] text-cocoa/80">
                {clinic.address.neighborhood} · {clinic.address.city}/{clinic.address.state}
              </p>
            </div>
          </div>
        }
      >
        <div className="intro-fade flex flex-wrap gap-4" style={{ ["--d" as string]: "260ms" }}>
          <ButtonLink href={clinic.externalSiteUrl} variant="outline" external>
            Conheça o site da Relive
          </ButtonLink>
        </div>
      </PageHero>

      {/* Fachada — faixa larga */}
      <section className="container-editorial mt-8 md:mt-12" aria-label="Fachada da clínica">
        <div data-reveal="mask" className="img-zoom overflow-hidden rounded-sm">
          <ImageSlot
            id="relive-fachada"
            suggestion="Fachada da Relive Med Clinic na Rua Sir Alexander Fleming, 686, com o letreiro legível; fim de tarde (golden hour), céu limpo, enquadramento horizontal frontal, lente 24 mm, sem carros na frente."
            alt="Fachada da Relive Med Clinic na Rua Sir Alexander Fleming, Nova Campinas, Campinas"
            aspect="21/9"
            tone="champagne"
            sizes="(min-width: 1240px) 1192px, 100vw"
          />
        </div>
      </section>

      {/* Ambiente · Filosofia · Estrutura — linhas alternadas com fotos */}
      <section className="container-editorial mt-24 md:mt-32">
        <SectionHeading index="01" eyebrow="A clínica" title="Um espaço pensado para o tempo da escuta." />
        <div className="mt-16 space-y-20 md:space-y-28">
          {pillars.map((p, i) => {
            const flip = i % 2 === 1;
            return (
              <article key={p.title} className="grid gap-10 md:grid-cols-12 md:items-center">
                <div
                  data-reveal={flip ? "right" : "left"}
                  className={`img-zoom overflow-hidden md:col-span-7 ${flip ? "md:order-2 md:col-start-6 md:row-start-1" : ""}`}
                >
                  <ImageSlot
                    id={p.slot.id}
                    suggestion={p.slot.suggestion}
                    alt={p.slot.alt}
                    aspect={i === 1 ? "4/5" : "4/3"}
                    tone={p.slot.tone}
                    frameClassName={i === 1 ? "frame-arch" : "rounded-sm"}
                  />
                </div>
                <div className={`md:col-span-5 ${flip ? "md:order-1 md:col-start-1 md:row-start-1" : ""}`}>
                  <span aria-hidden="true" className="numeral-outline block text-7xl leading-none md:text-8xl">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 data-reveal className="mt-4 font-serif text-3xl text-foreground md:text-4xl">
                    {p.title}
                  </h2>
                  <p data-reveal style={{ ["--d" as string]: "120ms" }} className="mt-4 text-lg leading-relaxed text-muted-foreground">
                    {p.body}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Detalhes — pequena galeria */}
      <section className="container-editorial mt-24 md:mt-32" aria-label="Detalhes da clínica">
        <div data-stagger className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          <div style={{ ["--i" as string]: 0 }} className="md:mt-12">
            <ImageSlot
              id="relive-detalhe-luz"
              suggestion="Detalhe de luz natural atravessando cortina de linho sobre poltrona da recepção; close, tons bege, profundidade de campo rasa."
              alt="Detalhe da recepção da Relive Med Clinic com luz natural"
              aspect="3/4"
              tone="sand"
              frameClassName="rounded-sm"
              sizes="(min-width: 768px) 25vw, 50vw"
            />
          </div>
          <div style={{ ["--i" as string]: 1 }}>
            <ImageSlot
              id="relive-detalhe-plantas"
              suggestion="Vaso com planta e livros sobre aparador de madeira no corredor da clínica; luz lateral suave, enquadramento vertical."
              alt="Detalhe decorativo com planta e livros no corredor da Relive Med Clinic"
              aspect="3/4"
              tone="olive"
              frameClassName="frame-arch"
              sizes="(min-width: 768px) 25vw, 50vw"
            />
          </div>
          <div style={{ ["--i" as string]: 2 }} className="md:mt-12">
            <ImageSlot
              id="relive-detalhe-logo-parede"
              suggestion="Logotipo da Relive aplicado na parede da recepção, em plano fechado levemente diagonal; luz quente, fundo neutro."
              alt="Logotipo da Relive Med Clinic na parede da recepção"
              aspect="3/4"
              tone="champagne"
              frameClassName="rounded-sm"
              sizes="(min-width: 768px) 25vw, 50vw"
            />
          </div>
          <div style={{ ["--i" as string]: 3 }}>
            <ImageSlot
              id="relive-detalhe-cha"
              suggestion="Xícara de chá e copo d'água servidos na mesinha da sala de espera; close em luz natural da manhã, tons claros."
              alt="Mesa da sala de espera da Relive Med Clinic com chá servido"
              aspect="3/4"
              tone="cocoa"
              frameClassName="rounded-sm"
              sizes="(min-width: 768px) 25vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* Visita — mapa + cartão */}
      <section className="container-editorial mt-24 md:mt-32">
        <SectionHeading index="02" eyebrow="Como chegar" title="Nova Campinas, Campinas." />
        <div className="mt-12">
          <MapPanel>
            <p className="eyebrow text-champagne/70">{clinic.name}</p>
            <div className="mt-6">
              <ContactList dark />
            </div>
            <div className="mt-8">
              <ButtonLink href={clinic.mapEmbedUrl.replace("&output=embed", "")} variant="ghost-light" external>
                Abrir no Google Maps
              </ButtonLink>
            </div>
          </MapPanel>
        </div>
      </section>

      <CtaBand eyebrow="Atendimento presencial" primaryLabel="Agendar consulta" />
    </>
  );
}
