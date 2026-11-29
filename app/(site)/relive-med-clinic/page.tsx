import Image from "next/image";
import { Breadcrumb, simpleCrumbs } from "@/components/layout/Breadcrumb";
import { PageHero } from "@/components/layout/PageHero";
import { ContactList } from "@/components/institutional/ContactList";
import { GlassChip } from "@/components/institutional/GlassChip";
import { MapPanel } from "@/components/institutional/MapPanel";
import { tone, type InstTone } from "@/components/institutional/tones";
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

type Pillar = {
  title: string;
  body: string;
  textTone: InstTone;
  /** Ordem/tamanho no bento: imagem e texto (colunas de 6). */
  imageSpan: string;
  textSpan: string;
  imageFirst: boolean;
  slot: { id: string; suggestion: string; alt: string; aspect: string; tone: "cream" | "sage" | "moss" | "clay" | "blush" };
};

/** Ambiente · Filosofia · Estrutura — textos do original, cada um com sua foto sugerida. */
const pillars: Pillar[] = [
  {
    title: "Ambiente",
    body: "Um espaço projetado para escuta longa, avaliação criteriosa e continuidade de cuidado — o contrário da consulta apressada.",
    textTone: "sage",
    imageSpan: "md:col-span-4",
    textSpan: "md:col-span-2",
    imageFirst: true,
    slot: {
      id: "relive-recepcao",
      suggestion:
        "Recepção da Relive com poltronas, plantas e luz natural entrando pela janela; sem pessoas ou com recepcionista ao fundo desfocada; plano aberto horizontal, lente 24–35 mm, tons claros.",
      alt: "Recepção da Relive Med Clinic, em Campinas, com ambiente claro e acolhedor",
      aspect: "16/10",
      tone: "cream",
    },
  },
  {
    title: "Filosofia",
    body: "Integrar áreas antes tratadas de forma isolada, colocando o paciente — e a sua história — no centro da decisão clínica.",
    textTone: "moss",
    imageSpan: "md:col-span-3",
    textSpan: "md:col-span-3",
    imageFirst: false,
    slot: {
      id: "relive-consultorio",
      suggestion:
        "Consultório da Dra. Marcela: mesa de madeira, duas cadeiras frente a frente, estante com livros; luz suave da tarde, enquadramento a partir da porta, sem pacientes.",
      alt: "Consultório da Dra. Marcela Verbena na Relive Med Clinic",
      aspect: "4/3",
      tone: "blush",
    },
  },
  {
    title: "Estrutura",
    body: "A clínica reúne estrutura física e tecnológica que dá suporte a avaliações, acompanhamento e tratamentos individualizados. Detalhes sobre tecnologias e serviços específicos podem ser confirmados diretamente com a equipe da Relive.",
    textTone: "blush",
    imageSpan: "md:col-span-4",
    textSpan: "md:col-span-2",
    imageFirst: true,
    slot: {
      id: "relive-sala-avaliacao",
      suggestion:
        "Sala de avaliação da Relive, limpa e organizada, com maca e equipamento de avaliação corporal ao fundo, sem marcas visíveis; luz difusa, plano médio, tons neutros.",
      alt: "Sala de avaliação da Relive Med Clinic com estrutura para atendimento individualizado",
      aspect: "16/10",
      tone: "moss",
    },
  },
];

const details = [
  {
    id: "relive-detalhe-luz",
    suggestion: "Detalhe de luz natural atravessando cortina de linho sobre poltrona da recepção; close, tons claros, profundidade de campo rasa.",
    alt: "Detalhe da recepção da Relive Med Clinic com luz natural",
    tone: "cream" as const,
  },
  {
    id: "relive-detalhe-plantas",
    suggestion: "Vaso com planta e livros sobre aparador de madeira no corredor da clínica; luz lateral suave, enquadramento vertical.",
    alt: "Detalhe decorativo com planta e livros no corredor da Relive Med Clinic",
    tone: "sage" as const,
  },
  {
    id: "relive-detalhe-logo-parede",
    suggestion: "Logotipo da Relive aplicado na parede da recepção, em plano fechado levemente diagonal; luz quente, fundo neutro.",
    alt: "Logotipo da Relive Med Clinic na parede da recepção",
    tone: "clay" as const,
  },
  {
    id: "relive-detalhe-cha",
    suggestion: "Xícara de chá e copo d'água servidos na mesinha da sala de espera; close em luz natural da manhã, tons claros.",
    alt: "Mesa da sala de espera da Relive Med Clinic com chá servido",
    tone: "blush" as const,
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
        asideCard={false}
        aside={
          <div className="relative mx-auto max-w-md">
            <div className="card-soft relative grid aspect-square place-items-center overflow-hidden bg-paper p-10">
              <span aria-hidden="true" className="orb orb-sage -left-16 -top-16 h-64 w-64 opacity-40" />
              <span aria-hidden="true" className="orb orb-blush -bottom-20 -right-16 h-64 w-64 opacity-50" />
              <Image
                src="/images/relive-logo.jpg"
                alt="Logotipo Relive Med Clinic"
                width={941}
                height={961}
                sizes="240px"
                preload
                loading="eager"
                fetchPriority="high"
                className="relative h-48 w-auto rounded-[1.25rem] mix-blend-multiply md:h-56"
              />
            </div>
            <GlassChip dark dot className="absolute -bottom-4 left-6">
              {clinic.address.neighborhood} · {clinic.address.city}/{clinic.address.state}
            </GlassChip>
          </div>
        }
      >
        <ButtonLink href={clinic.externalSiteUrl} variant="outline" external>
          Conheça o site da Relive
        </ButtonLink>
      </PageHero>

      {/* Galeria em bento: fachada + Ambiente · Filosofia · Estrutura */}
      <section className="container-editorial mt-16 md:mt-24">
        <div className="mb-10 md:mb-14">
          <SectionHeading
            eyebrow="A clínica"
            title={
              <>
                Um espaço pensado para o tempo da <em className="text-clay">escuta</em>.
              </>
            }
          />
        </div>
        <div className="bento">
          <div data-reveal="scale" className="relative md:col-span-6" aria-label="Fachada da clínica" role="group">
            <ImageSlot
              id="relive-fachada"
              suggestion="Fachada da Relive Med Clinic na Rua Sir Alexander Fleming, 686, com o letreiro legível; fim de tarde (golden hour), céu limpo, enquadramento horizontal frontal, lente 24 mm, sem carros na frente."
              alt="Fachada da Relive Med Clinic na Rua Sir Alexander Fleming, Nova Campinas, Campinas"
              aspect="21/9"
              tone="sage"
              sizes="(min-width: 1320px) 1240px, 100vw"
              frameClassName="rounded-[1.75rem] md:rounded-[2.5rem]"
            />
            <GlassChip className="absolute right-4 top-4 md:right-6 md:top-6">Rua Sir Alexander Fleming, 686</GlassChip>
          </div>

          {pillars.map((p) => {
            const t = tone[p.textTone];
            const image = (
              <div key={`${p.title}-img`} data-reveal="scale" className={p.imageSpan}>
                <ImageSlot
                  id={p.slot.id}
                  suggestion={p.slot.suggestion}
                  alt={p.slot.alt}
                  aspect={p.slot.aspect}
                  tone={p.slot.tone}
                  sizes="(min-width: 768px) 66vw, 100vw"
                />
              </div>
            );
            const text = (
              <article key={`${p.title}-txt`} data-reveal className={`${t.card} flex flex-col rounded-[1.75rem] p-8 md:p-10 ${p.textSpan}`}>
                <span aria-hidden="true" className={`h-3 w-3 rounded-full ${t.dark ? "bg-clay-soft" : "bg-clay"}`} />
                <h2 className="display-md mt-auto pt-10">{p.title}</h2>
                <p className={`mt-4 text-lg leading-relaxed ${t.muted}`}>{p.body}</p>
              </article>
            );
            return p.imageFirst ? [image, text] : [text, image];
          })}
        </div>

        {/* Detalhes — linha de fotos pequenas */}
        <div data-stagger className="mt-[clamp(0.75rem,1.4vw,1.25rem)] grid grid-cols-2 gap-[clamp(0.75rem,1.4vw,1.25rem)] md:grid-cols-4" aria-label="Detalhes da clínica" role="group">
          {details.map((d, i) => (
            <div key={d.id} style={{ ["--i" as string]: i }}>
              <ImageSlot
                id={d.id}
                suggestion={d.suggestion}
                alt={d.alt}
                aspect="4/5"
                tone={d.tone}
                sizes="(min-width: 768px) 25vw, 50vw"
                frameClassName="rounded-[1.5rem]"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Visita — mapa em painel com cartão de vidro */}
      <section className="container-editorial mt-24 md:mt-32">
        <div className="mb-10 md:mb-12">
          <SectionHeading
            eyebrow="Como chegar"
            title={
              <>
                Nova Campinas, <em className="text-clay">Campinas</em>.
              </>
            }
          />
        </div>
        <MapPanel>
          <p className="tag tag-dot">{clinic.name}</p>
          <div className="mt-6">
            <ContactList />
          </div>
          <div className="mt-8">
            <ButtonLink href={clinic.mapEmbedUrl.replace("&output=embed", "")} variant="primary" external>
              Abrir no Google Maps
            </ButtonLink>
          </div>
        </MapPanel>
      </section>

      <CtaBand eyebrow="Atendimento presencial" primaryLabel="Agendar consulta" />
    </>
  );
}
