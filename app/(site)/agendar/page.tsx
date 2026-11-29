import { ArrowRight } from "lucide-react";
import { Breadcrumb, simpleCrumbs } from "@/components/layout/Breadcrumb";
import { PageHero } from "@/components/layout/PageHero";
import { WhatsAppGlyph } from "@/components/layout/WhatsAppGlyph";
import { ClinicAddress } from "@/components/institutional/ClinicAddress";
import { ClinicCard } from "@/components/institutional/ClinicCard";
import { Faq, type FaqItem } from "@/components/institutional/Faq";
import { InstHeading } from "@/components/institutional/InstHeading";
import { OutlineCta } from "@/components/institutional/OutlineCta";
import { InnerBox, ReliveCard } from "@/components/institutional/ReliveCard";
import { InstagramIcon } from "@/components/icons/InstagramIcon";
import { ButtonLink } from "@/components/ui/Button";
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
const howTo: { t: string; b: string; tag: string }[] = [
  { t: "Envie uma mensagem", tag: "WhatsApp", b: "Fale com a equipe da Relive pelo WhatsApp. A mensagem inicial já vem pronta." },
  { t: "Receba as orientações", tag: "Equipe Relive", b: "A equipe retorna com disponibilidade de agenda e as informações da primeira consulta." },
  { t: "Confirme data e horário", tag: "Agenda", b: "O atendimento é realizado mediante agendamento prévio." },
  { t: "Consulta presencial", tag: "Campinas", b: "Na Relive Med Clinic, em Nova Campinas — com tempo para escutar sua história." },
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
        variant="dark"
        image={{ src: "/images/marcela-stool.png", alt: "Retrato da Dra. Marcela Verbena" }}
        eyebrow="Agendar consulta"
        title={
          <>
            Uma avaliação médica pensada <em>para escutar sua história.</em>
          </>
        }
        lead="O agendamento é feito diretamente pela equipe da Relive Med Clinic, via WhatsApp."
      >
        <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-light">
          <WhatsAppGlyph size={15} />
          Envie uma mensagem
          <ArrowRight size={14} aria-hidden="true" />
        </a>
        <ButtonLink href={clinic.instagramUrl} variant="ghost-light" external>
          <InstagramIcon size={14} /> @{clinic.instagram}
        </ButtonLink>
        <div className="mt-6 flex w-full flex-wrap justify-center gap-2">
          <span className="inst-tag inst-tag--dark">WhatsApp {clinic.phone}</span>
          <span className="inst-tag inst-tag--dark">Atendimento presencial</span>
          <span className="inst-tag inst-tag--dark">Mediante agendamento prévio</span>
        </div>
      </PageHero>

      <div className="inst-page pb-24 md:pb-36">
        {/* Como agendar — cards Relive */}
        <section aria-labelledby="agendar-como" className="container-editorial pt-20 md:pt-28">
          <InstHeading
            id="agendar-como"
            eyebrow="Como agendar"
            title={
              <>
                Quatro passos, <em>sem complicação.</em>
              </>
            }
          />
          <ol data-stagger className="mt-14 grid gap-4 border-t border-[#d9cfc2] pt-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {howTo.map((s, i) => (
              <li key={s.t} style={{ ["--i" as string]: i }}>
                <ReliveCard
                  label={`Passo ${String(i + 1).padStart(2, "0")}`}
                  tag={s.tag}
                  title={s.t}
                  boxes={
                    i === 0 ? (
                      <InnerBox label="Mensagem inicial">“{WHATSAPP_TEXT}”</InnerBox>
                    ) : i === 3 ? (
                      <InnerBox label={clinic.name} fill>
                        <ClinicAddress />
                      </InnerBox>
                    ) : undefined
                  }
                  footer={
                    i === 0 ? (
                      <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full">
                        <WhatsAppGlyph size={15} />
                        Abrir WhatsApp
                        <ArrowRight size={14} aria-hidden="true" />
                      </a>
                    ) : undefined
                  }
                >
                  <p>{s.b}</p>
                </ReliveCard>
              </li>
            ))}
          </ol>
        </section>

        {/* WhatsApp — caixa contornada fina */}
        <section aria-label="Fale conosco" className="container-editorial mt-16 md:mt-20">
          <OutlineCta
            title="WhatsApp da Relive"
            action={
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                <WhatsAppGlyph size={15} />
                Abrir WhatsApp {clinic.phone}
                <ArrowRight size={14} aria-hidden="true" />
              </a>
            }
          >
            <p>Envie uma mensagem — nossa equipe retorna com as informações da consulta.</p>
          </OutlineCta>
        </section>

        {/* O que levar — lista numerada fina ("Regras gerais.") */}
        <section aria-labelledby="agendar-levar" className="container-editorial mt-16 md:mt-20">
          <div className="grid gap-10 border-t border-[#d9cfc2] pt-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p data-reveal="fade" className="eyebrow">
                Primeira consulta
              </p>
              <h2 id="agendar-levar" data-reveal className="inst-italic mt-6 text-[clamp(1.8rem,3vw,2.6rem)] leading-tight text-carvao">
                O que levar no dia.
              </h2>
              <p data-reveal className="inst-body mt-5 max-w-md">
                Nada disso é obrigatório — é o que ajuda a consulta a aproveitar melhor o tempo. A equipe confirma as orientações no
                agendamento.
              </p>
            </div>
            <ol data-reveal className="inst-numlist text-[1.02rem] font-light leading-relaxed text-cinza lg:col-span-7" aria-label="Checklist da primeira consulta">
              {toBring.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          </div>
        </section>

        {/* Onde estamos — cartão da clínica */}
        <section aria-labelledby="agendar-onde" className="container-editorial mt-24 md:mt-32">
          <InstHeading
            id="agendar-onde"
            eyebrow="Onde estamos"
            title={
              <>
                Nova Campinas, <em>Campinas.</em>
              </>
            }
          />
          <div className="mt-14">
            <ClinicCard agendarHref={wa} agendarExternal whatsappText={WHATSAPP_TEXT}>
              <p>
                Após o contato pelo WhatsApp, nossa equipe fornecerá todas as informações sobre disponibilidade de agenda, orientações para
                a primeira consulta, localização da clínica e documentação necessária. Cada atendimento é individualizado e realizado
                mediante agendamento prévio.
              </p>
            </ClinicCard>
          </div>
        </section>

        {/* Perguntas frequentes */}
        <section aria-labelledby="agendar-faq" className="container-editorial mt-24 md:mt-32">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <InstHeading
                  id="agendar-faq"
                  eyebrow="Dúvidas frequentes"
                  size="md"
                  title={
                    <>
                      Antes <em>de agendar.</em>
                    </>
                  }
                />
                <p className="inst-body mt-8">
                  Ficou outra dúvida?{" "}
                  <a
                    href={wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inst-underline font-normal text-carvao"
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
      </div>
    </>
  );
}
