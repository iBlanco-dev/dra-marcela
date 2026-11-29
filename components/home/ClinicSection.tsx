import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { InstagramIcon } from "@/components/icons/InstagramIcon";
import { ButtonLink } from "@/components/ui/Button";
import { clinic, whatsappUrl } from "@/lib/site";

const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${clinic.address.street}, ${clinic.address.neighborhood}, ${clinic.address.city} - ${clinic.address.state}`,
)}`;

/**
 * Onde atendo — padrão "Duas casas em Campinas" do site Relive Black November:
 * título romano + itálico, foto grande arredondada da fachada real e o mapa lado a lado,
 * rótulo caixa-alta, endereço sublinhado, "Ver no mapa ↗" (contorno) + "Agendar aqui" (carvão).
 */
export function ClinicSection() {
  return (
    <section aria-labelledby="clinica-title" className="container-editorial pt-24 md:pt-32">
      <div className="border-t border-border pt-16 md:pt-20">
        <p data-reveal="fade" className="eyebrow">
          Onde atendo
        </p>
        <h2 id="clinica-title" data-reveal style={{ ["--d" as string]: "80ms" }} className="home-title mt-8">
          Relive <em>Med Clinic</em>
        </h2>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <div
            data-reveal="mask"
            className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-linho shadow-[0_40px_80px_-45px_rgb(34_33_30/0.55)]"
          >
            <Image
              src="/images/relive-fachada.webp"
              alt="Fachada da Relive Med Clinic na Rua Sir Alexander Fleming, 686, em Nova Campinas, Campinas"
              width={1600}
              height={1211}
              sizes="(min-width: 1320px) 630px, (min-width: 768px) 50vw, 100vw"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <div className="home-map relative aspect-[4/3] overflow-hidden rounded-2xl bg-linho shadow-[0_40px_80px_-45px_rgb(34_33_30/0.55)]">
            <iframe
              title="Mapa Relive Med Clinic"
              src={clinic.mapEmbedUrl}
              className="absolute inset-0 h-full w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div>
            <p className="text-[0.68rem] font-medium uppercase tracking-[0.24em] text-[#5e574e]">
              {clinic.address.neighborhood} · {clinic.address.city}/{clinic.address.state}
            </p>
            <address className="mt-4 not-italic">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="home-underline text-[1.05rem] font-light leading-[1.9] text-carvao"
              >
                {clinic.address.street}
                <br />
                {clinic.address.neighborhood} — {clinic.address.city}/{clinic.address.state}
              </a>
            </address>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                Ver no mapa
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <ButtonLink href="/agendar" arrow={false}>
                Agendar aqui
              </ButtonLink>
            </div>
          </div>

          <ul className="space-y-3 text-[1.05rem] font-light md:border-l md:border-border md:pl-10">
            <li>
              <a href={whatsappUrl()} className="home-underline text-carvao">
                WhatsApp {clinic.phone}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <InstagramIcon size={16} className="shrink-0 text-cinza" />
              <a href={clinic.instagramUrl} className="home-underline text-carvao">
                @{clinic.instagram}
              </a>
            </li>
            <li className="pt-4">
              <ButtonLink href="/relive-med-clinic" variant="outline">
                Conheça a clínica
              </ButtonLink>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
