import Image from "next/image";
import { ArrowUpRight, MapPin } from "lucide-react";
import { WhatsAppGlyph } from "@/components/layout/WhatsAppGlyph";
import { InstagramIcon } from "@/components/icons/InstagramIcon";
import { ButtonLink } from "@/components/ui/Button";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { clinic, whatsappUrl } from "@/lib/site";

const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${clinic.address.street}, ${clinic.address.neighborhood}, ${clinic.address.city} - ${clinic.address.state}`,
)}`;

/** Onde atendo: mapa em card arredondado + card de vidro com os dados + foto sugerida da clínica. */
export function ClinicSection() {
  return (
    <section aria-labelledby="clinica-title" className="container-editorial mt-24 md:mt-32">
      <div className="bento">
        <div className="home-map relative min-h-[26rem] overflow-hidden rounded-[2rem] bg-sage-soft md:col-span-4 md:min-h-[36rem]">
          <iframe
            title="Mapa Relive Med Clinic"
            src={clinic.mapEmbedUrl}
            className="absolute inset-0 h-full w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <span className="glass pointer-events-none absolute left-4 top-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-forest">
            <MapPin size={14} aria-hidden="true" className="text-[oklch(48%_0.035_75)]" />
            {clinic.address.neighborhood} · {clinic.address.city}/{clinic.address.state}
          </span>
        </div>

        <div className="flex flex-col gap-[clamp(0.75rem,1.4vw,1.25rem)] md:col-span-2">
          <div data-reveal="right" className="card-moss relative flex-1 overflow-hidden p-7 md:p-8">
            <p className="tag tag-dark tag-dot">Onde atendo</p>
            <div className="mt-6 flex items-center gap-4">
              <Image
                src="/images/relive-logo.jpg"
                alt="Logotipo Relive Med Clinic"
                width={941}
                height={961}
                sizes="56px"
                className="h-14 w-14 rounded-full object-cover"
              />
              <h2 id="clinica-title" className="display-md">
                {clinic.name}
              </h2>
            </div>

            <ul className="mt-7 space-y-4 text-[0.95rem]">
              <li className="flex gap-3 text-cream/80">
                <MapPin size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-clay-soft" />
                <span>
                  {clinic.address.street}
                  <br />
                  {clinic.address.neighborhood} — {clinic.address.city}/{clinic.address.state}
                </span>
              </li>
              <li className="flex gap-3">
                <WhatsAppGlyph size={18} className="mt-0.5 shrink-0 text-clay-soft" />
                <a href={whatsappUrl()} className="-my-2 inline-block py-2 text-cream underline decoration-cream/30 underline-offset-4 hover:decoration-clay-soft">
                  WhatsApp {clinic.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <InstagramIcon size={18} className="mt-0.5 shrink-0 text-clay-soft" />
                <a
                  href={clinic.instagramUrl}
                  className="-my-2 inline-block py-2 text-cream underline decoration-cream/30 underline-offset-4 hover:decoration-clay-soft"
                >
                  @{clinic.instagram}
                </a>
              </li>
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/relive-med-clinic" variant="light">
                Conheça a clínica
              </ButtonLink>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-dark inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition-colors hover:bg-cream/15"
              >
                Como chegar
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div data-reveal="mask">
            <ImageSlot
              id="home-clinica-fachada"
              tone="cream"
              aspect="4/3"
              sizes="(min-width: 768px) 33vw, 100vw"
              suggestion="Recepção ou fachada da Relive Med Clinic (Rua Sir Alexander Fleming, 686), em luz natural do fim da manhã; enquadramento horizontal amplo, lente 24–35 mm, sem pacientes."
              alt="Recepção da Relive Med Clinic, em Nova Campinas, com ambiente claro e acolhedor"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
