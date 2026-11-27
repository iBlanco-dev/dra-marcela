import Image from "next/image";
import { ExternalLink, MapPin, MessageCircle } from "lucide-react";
import { Breadcrumb, simpleCrumbs } from "@/components/layout/Breadcrumb";
import { PageHero } from "@/components/layout/PageHero";
import { ClinicAddress } from "@/components/institutional/ClinicAddress";
import { InstagramIcon } from "@/components/icons/InstagramIcon";
import { JsonLd } from "@/components/seo/JsonLd";
import { clinicNode, graph, ids, webPageNode, websiteNode } from "@/lib/seo/jsonld";
import { buildMetadata } from "@/lib/seo/metadata";
import { clinic, whatsappUrl } from "@/lib/site";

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
      />
      <section className="container-editorial grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <Image
            src="/images/relive-logo.jpg"
            alt="Logotipo Relive Med Clinic"
            width={941}
            height={961}
            sizes="112px"
            className="h-28 w-auto"
          />
          <ul className="mt-8 space-y-4 text-base">
            <li className="flex gap-3 text-muted-foreground">
              <MapPin size={18} className="mt-1 shrink-0 text-gold" aria-hidden="true" />
              <ClinicAddress />
            </li>
            <li className="flex gap-3">
              <MessageCircle size={18} className="mt-1 shrink-0 text-gold" aria-hidden="true" />
              <a href={whatsappUrl()} className="text-foreground gold-underline">
                WhatsApp {clinic.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <InstagramIcon size={18} className="mt-1 shrink-0 text-gold" />
              <a href={clinic.instagramUrl} className="text-foreground">
                @{clinic.instagram}
              </a>
            </li>
          </ul>
          <a
            href={clinic.externalSiteUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full border border-graphite px-6 py-3 text-xs uppercase tracking-widest text-foreground hover:bg-graphite hover:text-primary-foreground transition-colors"
          >
            Conheça o site da Relive <ExternalLink size={14} aria-hidden="true" />
          </a>
        </div>
        <div className="lg:col-span-7 space-y-8">
          <div>
            <h2 className="font-serif text-3xl">Ambiente</h2>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              Um espaço projetado para escuta longa, avaliação criteriosa e continuidade de cuidado — o contrário da consulta apressada.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-3xl">Filosofia</h2>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              Integrar áreas antes tratadas de forma isolada, colocando o paciente — e a sua história — no centro da decisão clínica.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-3xl">Estrutura</h2>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              A clínica reúne estrutura física e tecnológica que dá suporte a avaliações, acompanhamento e tratamentos individualizados.
              Detalhes sobre tecnologias e serviços específicos podem ser confirmados diretamente com a equipe da Relive.
            </p>
          </div>
          <div className="aspect-[16/10] w-full overflow-hidden rounded-sm border border-border">
            <iframe
              title="Mapa Relive Med Clinic"
              src={clinic.mapEmbedUrl}
              className="w-full h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
