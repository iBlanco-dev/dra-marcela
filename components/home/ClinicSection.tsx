import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin, MessageCircle } from "lucide-react";
import { InstagramIcon } from "@/components/icons/InstagramIcon";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { clinic, whatsappUrl } from "@/lib/site";

const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${clinic.address.street}, ${clinic.address.neighborhood}, ${clinic.address.city} - ${clinic.address.state}`,
)}`;

export function ClinicSection() {
  return (
    <section className="container-editorial mt-24 md:mt-36">
      <div className="grid items-end gap-10 lg:grid-cols-12">
        <div className="relative lg:col-span-7">
          <div data-reveal="mask" className="overflow-hidden">
            <ImageSlot
              id="home-clinica-fachada"
              tone="sand"
              aspect="4/3"
              frameClassName="frame-arch"
              sizes="(min-width: 1024px) 60vw, 100vw"
              suggestion="Recepção ou fachada da Relive Med Clinic (Rua Sir Alexander Fleming, 686), em luz natural do fim da manhã; enquadramento horizontal amplo, lente 24–35 mm, sem pacientes."
              alt="Recepção da Relive Med Clinic, em Nova Campinas, com ambiente claro e acolhedor"
            />
          </div>
        </div>

        <div className="relative z-[2] lg:col-span-5 lg:-ml-24 lg:mb-10">
          <div data-reveal="right" className="rounded-sm border border-border bg-background p-8 shadow-[0_30px_60px_-40px_rgba(40,30,20,0.45)] md:p-10">
            <p className="eyebrow flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-gold/60" />
              Onde atendo
            </p>
            <div className="mt-5 flex items-center gap-5">
              <Image
                src="/images/relive-logo.jpg"
                alt="Logotipo Relive Med Clinic"
                width={941}
                height={961}
                sizes="64px"
                className="h-16 w-16 rounded-full object-cover"
              />
              <h2 className="font-serif text-3xl leading-tight md:text-4xl">{clinic.name}</h2>
            </div>

            <ul className="mt-8 space-y-4 text-base">
              <li className="flex gap-3 text-muted-foreground">
                <MapPin size={18} aria-hidden="true" className="mt-1 shrink-0 text-gold" />
                <span>
                  {clinic.address.street}
                  <br />
                  {clinic.address.neighborhood} — {clinic.address.city}/{clinic.address.state}
                </span>
              </li>
              <li className="flex gap-3">
                <MessageCircle size={18} aria-hidden="true" className="mt-1 shrink-0 text-gold" />
                <a href={whatsappUrl()} className="link-grow text-foreground">
                  WhatsApp {clinic.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <InstagramIcon size={18} className="mt-1 shrink-0 text-gold" />
                <a href={clinic.instagramUrl} className="link-grow text-foreground">
                  @{clinic.instagram}
                </a>
              </li>
            </ul>

            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 border-t border-border pt-6 text-sm">
              <Link href="/relive-med-clinic" className="group inline-flex items-center gap-2 text-foreground">
                <span className="link-grow">Conheça a clínica</span>
                <ArrowRight size={14} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-foreground"
              >
                <span className="link-grow">Como chegar</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div data-reveal="fade" className="clinic-map mt-10 aspect-[4/3] w-full overflow-hidden rounded-sm border border-border md:aspect-[21/8]">
        <iframe
          title="Mapa Relive Med Clinic"
          src={clinic.mapEmbedUrl}
          className="h-full w-full"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}
