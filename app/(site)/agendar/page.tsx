import { MapPin, MessageCircle } from "lucide-react";
import { Breadcrumb, simpleCrumbs } from "@/components/layout/Breadcrumb";
import { PageHero } from "@/components/layout/PageHero";
import { ClinicAddress } from "@/components/institutional/ClinicAddress";
import { InstagramIcon } from "@/components/icons/InstagramIcon";
import { JsonLd } from "@/components/seo/JsonLd";
import { clinicNode, graph, ids, physicianNode, webPageNode, websiteNode } from "@/lib/seo/jsonld";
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
      />
      <section className="container-editorial grid lg:grid-cols-2 gap-10">
        <div className="rounded-sm border border-border bg-secondary/40 p-8">
          <p className="eyebrow">Fale conosco</p>
          <h2 className="mt-4 font-serif text-3xl">WhatsApp da Relive</h2>
          <p className="mt-3 text-muted-foreground">Envie uma mensagem — nossa equipe retorna com as informações da consulta.</p>
          <a
            href={whatsappUrl(WHATSAPP_TEXT)}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-graphite px-7 py-4 text-xs uppercase tracking-[0.2em] text-primary-foreground hover:bg-cocoa transition-colors"
          >
            <MessageCircle size={16} aria-hidden="true" /> Abrir WhatsApp {clinic.phone}
          </a>
          <a href={clinic.instagramUrl} className="mt-4 flex items-center gap-2 text-sm text-foreground gold-underline w-fit">
            <InstagramIcon size={14} /> @{clinic.instagram}
          </a>
        </div>
        <div className="rounded-sm border border-border p-8">
          <p className="eyebrow">Atendimento presencial</p>
          <h2 className="mt-4 font-serif text-3xl">{clinic.name}</h2>
          <p className="mt-3 flex items-start gap-3 text-muted-foreground">
            <MapPin size={18} className="mt-1 shrink-0 text-gold" aria-hidden="true" />
            <ClinicAddress />
          </p>
          <p className="mt-6 text-sm text-muted-foreground leading-relaxed">
            Após o contato pelo WhatsApp, nossa equipe fornecerá todas as informações sobre disponibilidade de agenda, orientações para a
            primeira consulta, localização da clínica e documentação necessária. Cada atendimento é individualizado e realizado mediante
            agendamento prévio.
          </p>
        </div>
      </section>
    </>
  );
}
