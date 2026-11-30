import { Check, MapPin } from "lucide-react";
import { Breadcrumb, simpleCrumbs } from "@/components/layout/Breadcrumb";
import { PageHero } from "@/components/layout/PageHero";
import { WhatsAppGlyph } from "@/components/layout/WhatsAppGlyph";
import { ClinicAddress } from "@/components/institutional/ClinicAddress";
import { ContactList } from "@/components/institutional/ContactList";
import { Faq, type FaqItem } from "@/components/institutional/Faq";
import { GlassChip } from "@/components/institutional/GlassChip";
import { MapPanel } from "@/components/institutional/MapPanel";
import { tone, type InstTone } from "@/components/institutional/tones";
import { InstagramIcon } from "@/components/icons/InstagramIcon";
import { ButtonLink } from "@/components/ui/Button";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { JsonLd } from "@/components/seo/JsonLd";
import { clinicNode, faqNode, graph, ids, physicianNode, webPageNode, websiteNode } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";
import { clinic, whatsappUrl } from "@/lib/site";

const PATH = "/agendar";

export const metadata = buildMetadata({
  title: "Agendar Consulta | Dra. Marcela Verbena",
  description:
    "Solicite agendamento com a Dra. Marcela Verbena na Relive Med Clinic, em Campinas. Atendimento presencial e avaliação individualizada.",
  path: PATH,
  ogTitle: "Agendar consulta com a Dra. Marcela Verbena",
  ogDescription: "Atendimento presencial na Relive Med Clinic, em Campinas.",
});

const WHATSAPP_TEXT = "Olá! Gostaria de receber informações sobre a consulta com a Dra. Marcela Verbena.";

/** Texto novo — docs/redesign/copy-institucional.md. */
const howTo: { t: string; b: string; tone: InstTone }[] = [
  { t: "Envie uma mensagem", b: "Fale com a equipe da Relive pelo WhatsApp. A mensagem inicial já vem pronta.", tone: "forest" },
  { t: "Receba as orientações", b: "A equipe retorna com disponibilidade de agenda e as informações da primeira consulta.", tone: "sage" },
  { t: "Confirme data e horário", b: "O atendimento é realizado mediante agendamento prévio.", tone: "blush" },
  { t: "Consulta presencial", b: "Na Relive Med Clinic, em Nova Campinas — com tempo para escutar sua história.", tone: "paper" },
];

const toBring = [
  "Documento de identificação com foto.",
  "Exames laboratoriais e de imagem recentes que você já tiver, de preferência em ordem de data.",
  "Lista dos medicamentos, suplementos e doses que usa hoje.",
  "Relatórios, receitas ou resumos de tratamentos anteriores, se houver.",
  "Suas anotações: sintomas, como está o sono, a rotina e as dúvidas que quer levar à consulta.",
];

const faq: FaqItem[] = [
  {
    q: "O atendimento é presencial?",
    a: "Sim. As consultas com a Dra. Marcela Verbena são presenciais, na Relive Med Clinic, em Campinas, e realizadas mediante agendamento prévio.",
  },
  {
    q: "Como é feito o agendamento?",
    a: "Diretamente com a equipe da Relive Med Clinic, pelo WhatsApp. Ela informa a disponibilidade de agenda e envia as orientações para a primeira consulta.",
  },
  {
    q: "Como é a primeira consulta?",
    a: "É uma avaliação médica individualizada, que começa pela escuta da sua história, dos sintomas, da rotina e das tentativas anteriores, e integra exames e outros dados clínicos.",
  },
  {
    q: "Preciso fazer exames antes?",
    a: "Não é preciso providenciar exames por conta própria. Se você já tiver exames recentes, leve-os. A necessidade de novos exames é avaliada individualmente, em consulta.",
  },
  {
    q: "Onde encontro informações sobre valores?",
    a: "Valores, formas de pagamento e disponibilidade são informados pela equipe da Relive no contato pelo WhatsApp.",
  },
  {
    q: "Posso tirar dúvidas clínicas pelo WhatsApp?",
    a: "O WhatsApp da Relive é um canal de agendamento e informações administrativas. Questões clínicas são avaliadas em consulta, com a atenção que merecem.",
  },
  {
    q: "A consulta garante resultado?",
    a: "Não. Cada organismo responde de forma diferente. A proposta é uma avaliação criteriosa e um plano individualizado, revisto ao longo do acompanhamento.",
  },
];

export default function AgendarPage() {
  const wa = whatsappUrl(WHATSAPP_TEXT);
  return (
    <>
      <JsonLd
        data={graph(
          physicianNode(),
          clinicNode(),
          websiteNode(),
          webPageNode({
            path: PATH,
            name: "Agendar Consulta — Dra. Marcela Verbena",
            type: "ContactPage",
            extra: { about: { "@id": ids.clinic } },
          }),
          faqNode(faq.map((f) => ({ question: f.q, answer: f.a }))),
        )}
      />
      <Breadcrumb items={simpleCrumbs("Agendar Consulta", PATH)} />
      <PageHero
        eyebrow="Agendar consulta"
        title={
          <>
            Uma avaliação médica pensada para <em>escutar sua história</em>.
          </>
        }
        lead="O agendamento é feito diretamente pela equipe da Relive Med Clinic, via WhatsApp."
        asideCard={false}
        aside={
          <div className="relative mx-auto max-w-md">
            <ImageSlot
              id="agendar-recepcao-boas-vindas"
              suggestion="Balcão da recepção da Relive com celular mostrando conversa de WhatsApp desfocada e agenda de papel ao lado; luz natural suave, plano fechado, tons claros."
              alt="Recepção da Relive Med Clinic, onde a equipe organiza o agendamento das consultas"
              aspect="4/5"
              tone="sage"
              frameClassName="rounded-[2rem] md:rounded-[2.5rem]"
              showCaption={false}
              sizes="(min-width: 1024px) 28rem, 90vw"
              preload
            />
            <div className="absolute inset-x-4 top-4 flex flex-wrap gap-2">
              <GlassChip dot>Atendimento presencial</GlassChip>
              <GlassChip>Mediante agendamento prévio</GlassChip>
            </div>
            <div className="glass absolute inset-x-4 bottom-4 rounded-[1.5rem] p-5 text-forest">
              <p className="text-sm font-medium">{clinic.name}</p>
              <p className="mt-1 flex items-start gap-2 text-sm text-forest/80">
                <MapPin size={15} aria-hidden="true" className="mt-0.5 shrink-0" />
                <ClinicAddress />
              </p>
            </div>
          </div>
        }
      >
        <div className="flex flex-col items-start gap-5">
          <a href={wa} target="_blank" rel="noopener noreferrer" className="inst-wa-cta group">
            <span aria-hidden="true" className="inst-wa-cta__icon">
              <WhatsAppGlyph size={26} />
            </span>
            <span className="flex flex-col text-left">
              <span className="text-sm font-medium text-cream">Abrir WhatsApp</span>
              <span className="text-2xl font-medium tracking-tight md:text-3xl">{clinic.phone}</span>
            </span>
          </a>
          <a
            href={clinic.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="tag gap-2 px-4 py-2.5 text-sm transition-colors hover:bg-moss hover:text-cream"
          >
            <InstagramIcon size={14} /> @{clinic.instagram}
          </a>
        </div>
      </PageHero>

      {/* Como agendar — cards numerados */}
      <section className="container-editorial mt-16 md:mt-24">
        <SectionHeading
          eyebrow="Como agendar"
          title={
            <>
              Quatro passos, sem <em className="text-clay">complicação</em>.
            </>
          }
        />
        <ol data-stagger className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {howTo.map((s, i) => {
            const t = tone[s.tone];
            return (
              <li key={s.t} style={{ ["--i" as string]: i }} className={`${t.card} flex min-h-[17rem] flex-col rounded-[1.75rem] p-7`}>
                <span
                  aria-hidden="true"
                  className={`grid h-14 w-14 place-items-center rounded-full font-display text-2xl ${t.dark ? "bg-clay text-cream" : "bg-forest text-cream"}`}
                >
                  {i + 1}
                </span>
                <h3 className="display-md mt-auto pt-10">{s.t}</h3>
                <p className={`mt-3 leading-relaxed ${t.muted}`}>{s.b}</p>
              </li>
            );
          })}
        </ol>
      </section>

      {/* WhatsApp + atendimento presencial */}
      <section className="container-editorial mt-6 md:mt-8">
        <div className="bento">
          <div data-reveal className="section-dark relative overflow-hidden rounded-[1.75rem] p-8 md:col-span-4 md:p-12">
            <span aria-hidden="true" className="orb orb-clay -bottom-24 -right-16 h-80 w-80 opacity-50" />
            <WhatsAppGlyph size={220} className="pointer-events-none absolute -bottom-12 -right-10 text-cream/[0.07]" />
            <div className="relative">
              <span className="tag tag-dark tag-dot">Fale conosco</span>
              <h2 className="display-lg mt-6">WhatsApp da Relive</h2>
              <p className="mt-4 max-w-md text-lg text-cream/80">Envie uma mensagem — nossa equipe retorna com as informações da consulta.</p>
              <div className="mt-10 flex flex-wrap gap-4">
                <ButtonLink href={wa} variant="clay" external>
                  <WhatsAppGlyph size={16} /> Abrir WhatsApp {clinic.phone}
                </ButtonLink>
              </div>
            </div>
          </div>
          <div data-reveal style={{ ["--d" as string]: "120ms" }} className="card-soft flex flex-col p-8 md:col-span-2 md:p-10">
            <span className="tag self-start">Atendimento presencial</span>
            <h2 className="display-md mt-6 text-forest">{clinic.name}</h2>
            <p className="mt-4 flex items-start gap-3 text-forest/80">
              <MapPin size={18} className="mt-1 shrink-0 text-clay" aria-hidden="true" />
              <ClinicAddress />
            </p>
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
              Após o contato pelo WhatsApp, nossa equipe fornecerá todas as informações sobre disponibilidade de agenda, orientações para a
              primeira consulta, localização da clínica e documentação necessária. Cada atendimento é individualizado e realizado mediante
              agendamento prévio.
            </p>
          </div>
        </div>
      </section>

      {/* O que levar — checklist */}
      <section className="container-editorial mt-24 md:mt-32">
        <div className="card-sage relative overflow-hidden p-6 md:p-12 lg:p-16">
          <span aria-hidden="true" className="orb orb-blush -left-24 -top-24 h-80 w-80 opacity-60" />
          <div className="relative grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Primeira consulta"
                title={
                  <>
                    O que levar no <em>dia</em>.
                  </>
                }
                lead="Nada disso é obrigatório — é o que ajuda a consulta a aproveitar melhor o tempo. A equipe confirma as orientações no agendamento."
              />
            </div>
            <ul data-stagger className="card-soft space-y-2 p-4 md:p-6 lg:col-span-7" aria-label="Checklist da primeira consulta">
              {toBring.map((item, i) => (
                <li key={item} style={{ ["--i" as string]: i }} className="flex items-start gap-4 rounded-[1.25rem] bg-mist/70 p-4 text-lg leading-relaxed text-forest">
                  <span aria-hidden="true" className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-moss text-cream">
                    <Check size={16} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Como chegar */}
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
            <ContactList whatsappText={WHATSAPP_TEXT} />
          </div>
        </MapPanel>
      </section>

      {/* Perguntas frequentes */}
      <section className="container-editorial mt-24 md:mt-32">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                eyebrow="Dúvidas frequentes"
                title={
                  <>
                    Antes de <em className="text-clay">agendar</em>.
                  </>
                }
              />
              <p className="mt-8 text-forest/80">
                Ficou outra dúvida?{" "}
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-forest underline decoration-clay decoration-2 underline-offset-4"
                >
                  Fale com a equipe da Relive
                </a>
                .
              </p>
            </div>
          </div>
          <div className="lg:col-span-8">
            <Faq items={faq} />
          </div>
        </div>
      </section>
    </>
  );
}
