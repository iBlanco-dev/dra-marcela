import { MapPin, MessageCircle } from "lucide-react";
import { Breadcrumb, simpleCrumbs } from "@/components/layout/Breadcrumb";
import { PageHero } from "@/components/layout/PageHero";
import { ClinicAddress } from "@/components/institutional/ClinicAddress";
import { ContactList } from "@/components/institutional/ContactList";
import { Faq, type FaqItem } from "@/components/institutional/Faq";
import { MapPanel } from "@/components/institutional/MapPanel";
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
const howTo = [
  { t: "Envie uma mensagem", b: "Fale com a equipe da Relive pelo WhatsApp. A mensagem inicial já vem pronta." },
  { t: "Receba as orientações", b: "A equipe retorna com disponibilidade de agenda e as informações da primeira consulta." },
  { t: "Confirme data e horário", b: "O atendimento é realizado mediante agendamento prévio." },
  { t: "Consulta presencial", b: "Na Relive Med Clinic, em Nova Campinas — com tempo para escutar sua história." },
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
        aside={
          <ImageSlot
            id="agendar-recepcao-boas-vindas"
            suggestion="Balcão da recepção da Relive com celular mostrando conversa de WhatsApp desfocada e agenda de papel ao lado; luz natural suave, plano fechado, tons bege e dourado."
            alt="Recepção da Relive Med Clinic, onde a equipe organiza o agendamento das consultas"
            aspect="4/5"
            tone="champagne"
            frameClassName="frame-arch"
            className="mx-auto max-w-sm"
          />
        }
      >
        <div className="intro-fade flex flex-wrap items-center gap-x-6 gap-y-4" style={{ ["--d" as string]: "260ms" }}>
          <ButtonLink href={whatsappUrl(WHATSAPP_TEXT)} external>
            Abrir WhatsApp {clinic.phone}
          </ButtonLink>
          <a
            href={clinic.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="link-grow flex items-center gap-2 text-sm text-foreground"
          >
            <InstagramIcon size={14} /> @{clinic.instagram}
          </a>
        </div>
      </PageHero>

      {/* Como agendar */}
      <section className="container-editorial mt-10 md:mt-16">
        <SectionHeading index="01" eyebrow="Como agendar" title="Quatro passos, sem complicação." />
        <div className="relative mt-14">
          <svg
            data-draw
            aria-hidden="true"
            viewBox="0 0 1200 20"
            preserveAspectRatio="none"
            className="absolute inset-x-0 top-[1.15rem] hidden h-5 w-full lg:block"
            fill="none"
          >
            <path className="draw-path" style={{ ["--len" as string]: 1200 }} d="M0 10 H1200" stroke="var(--gold)" strokeWidth="1" />
          </svg>
          <ol data-stagger className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {howTo.map((s, i) => (
              <li key={s.t} style={{ ["--i" as string]: i }}>
                <span
                  aria-hidden="true"
                  className={`grid h-10 w-10 place-items-center rounded-full border font-serif text-lg ${i === 0 ? "border-graphite bg-graphite text-primary-foreground" : "border-gold bg-background text-cocoa"}`}
                >
                  {i + 1}
                </span>
                <h3 className="mt-6 font-serif text-2xl text-foreground">{s.t}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{s.b}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* WhatsApp + atendimento presencial */}
      <section className="container-editorial mt-24 md:mt-32">
        <div className="grid gap-6 lg:grid-cols-12">
          <div data-reveal className="grain grain-dark relative overflow-hidden rounded-sm bg-graphite p-8 text-primary-foreground md:p-12 lg:col-span-7">
            <div className="relative z-[2]">
              <p className="eyebrow text-champagne/70">Fale conosco</p>
              <h2 className="mt-4 font-serif text-4xl md:text-5xl">WhatsApp da Relive</h2>
              <p className="mt-4 max-w-md text-lg text-primary-foreground/75">
                Envie uma mensagem — nossa equipe retorna com as informações da consulta.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <ButtonLink href={whatsappUrl(WHATSAPP_TEXT)} variant="light" external>
                  <MessageCircle size={16} aria-hidden="true" /> Abrir WhatsApp {clinic.phone}
                </ButtonLink>
              </div>
            </div>
            <MessageCircle
              aria-hidden="true"
              strokeWidth={0.6}
              className="pointer-events-none absolute -bottom-10 -right-10 h-64 w-64 text-champagne/10"
            />
          </div>
          <div data-reveal style={{ ["--d" as string]: "120ms" }} className="rounded-sm border border-border p-8 md:p-12 lg:col-span-5">
            <p className="eyebrow">Atendimento presencial</p>
            <h2 className="mt-4 font-serif text-3xl text-foreground">{clinic.name}</h2>
            <p className="mt-4 flex items-start gap-3 text-muted-foreground">
              <MapPin size={18} className="mt-1 shrink-0 text-gold" aria-hidden="true" />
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

      {/* O que levar */}
      <section className="mt-24 md:mt-32">
        <div className="grain bg-sand">
          <div className="container-editorial relative z-[2] grid gap-12 py-20 md:py-28 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading index="02" eyebrow="Primeira consulta" title="O que levar no dia." />
              <p data-reveal className="mt-6 max-w-md leading-relaxed text-muted-foreground">
                Nada disso é obrigatório — é o que ajuda a consulta a aproveitar melhor o tempo. A equipe confirma as orientações no
                agendamento.
              </p>
            </div>
            <ol data-stagger className="lg:col-span-7">
              {toBring.map((item, i) => (
                <li
                  key={item}
                  style={{ ["--i" as string]: i }}
                  className="flex gap-6 border-b border-cocoa/15 py-5 text-lg leading-relaxed text-foreground first:border-t"
                >
                  <span aria-hidden="true" className="numeral-outline w-10 shrink-0 text-4xl leading-none">
                    {i + 1}
                  </span>
                  {item}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Como chegar */}
      <section className="container-editorial mt-24 md:mt-32">
        <SectionHeading index="03" eyebrow="Como chegar" title="Nova Campinas, Campinas." />
        <div className="mt-12">
          <MapPanel>
            <p className="eyebrow text-champagne/70">{clinic.name}</p>
            <div className="mt-6">
              <ContactList dark whatsappText={WHATSAPP_TEXT} />
            </div>
          </MapPanel>
        </div>
      </section>

      {/* Perguntas frequentes */}
      <section className="container-editorial mt-24 md:mt-32">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading index="04" eyebrow="Dúvidas frequentes" title="Antes de agendar." />
          </div>
          <div className="lg:col-span-8">
            <Faq items={faq} />
            <p className="mt-8 text-sm text-muted-foreground">
              Ficou outra dúvida?{" "}
              <a href={whatsappUrl(WHATSAPP_TEXT)} target="_blank" rel="noopener noreferrer" className="gold-underline text-foreground">
                Fale com a equipe da Relive
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
