import Image from "next/image";
import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { ContactList } from "./ContactList";
import { clinic } from "@/lib/site";

/** CEP da Relive (Rua Sir Alexander Fleming, 686 — Nova Campinas), como publicado no site da clínica. */
const CEP = "13092-140";
/** Link do Google Maps (mesma busca do embed, sem `output=embed`). */
export const clinicMapsUrl = clinic.mapEmbedUrl.replace("&output=embed", "");

/**
 * Cartão da clínica no padrão "Duas casas em Campinas" da Relive (ref. relive-black-3-unidades.jpg):
 * fachada real grande e arredondada, rótulo, "Relive *Med Clinic.*", endereço sublinhado,
 * "Ver no mapa ↗" (contorno) + "Agendar aqui" (carvão). À direita, o mapa e os contatos.
 */
export function ClinicCard({
  label = "Atendimento presencial",
  whatsappText,
  agendarHref = "/agendar",
  agendarExternal = false,
  children,
}: {
  label?: string;
  whatsappText?: string;
  agendarHref?: string;
  agendarExternal?: boolean;
  /** Texto extra abaixo dos contatos (coluna do mapa). */
  children?: ReactNode;
}) {
  const { street, neighborhood, city, state } = clinic.address;
  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-7">
        <div data-reveal="scale" className="inst-photo aspect-[4/3]">
          <Image
            src="/images/relive-fachada.webp"
            alt="Fachada da Relive Med Clinic na Rua Sir Alexander Fleming, 686, em Nova Campinas, Campinas"
            width={1600}
            height={1211}
            sizes="(min-width: 1320px) 740px, (min-width: 1024px) 56vw, 100vw"
            className="h-full w-full object-cover"
          />
        </div>
        <p className="inst-label mt-8">{label}</p>
        <h3 className="mt-4 font-display text-[clamp(2rem,3.6vw,3rem)] font-normal leading-none tracking-[-0.015em] text-carvao">
          Relive <em className="font-display italic">Med Clinic.</em>
        </h3>
        <address className="mt-5 not-italic">
          <a
            href={clinicMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-col items-start gap-1.5 text-[1rem] font-light leading-snug text-cinza transition-colors hover:text-carvao"
          >
            <span className="inst-underline">{street}</span>
            <span className="inst-underline">
              {neighborhood}, {city} · {state}
            </span>
            <span className="inst-underline">CEP {CEP}</span>
          </a>
        </address>
        <div className="mt-7 flex flex-wrap gap-3">
          <ButtonLink href={clinicMapsUrl} variant="outline" external>
            Ver no mapa
          </ButtonLink>
          <ButtonLink href={agendarHref} variant="primary" arrow={false} external={agendarExternal}>
            Agendar aqui
          </ButtonLink>
        </div>
      </div>
      <div className="flex flex-col gap-8 lg:col-span-5">
        <div data-reveal="scale" style={{ ["--d" as string]: "120ms" }} className="inst-photo aspect-[4/3] lg:aspect-auto lg:min-h-[22rem] lg:flex-1">
          <iframe
            title="Mapa da Relive Med Clinic"
            src={clinic.mapEmbedUrl}
            className="absolute inset-0 h-full w-full grayscale-[0.7] sepia-[0.15] transition-[filter] duration-700 hover:grayscale-0 hover:sepia-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <div>
          <ContactList whatsappText={whatsappText} />
          {children && <div className="inst-body mt-6 text-[0.95rem]">{children}</div>}
        </div>
      </div>
    </div>
  );
}
