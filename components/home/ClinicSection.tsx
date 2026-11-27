import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, MessageCircle } from "lucide-react";
import { InstagramIcon } from "@/components/icons/InstagramIcon";
import { clinic, whatsappUrl } from "@/lib/site";

export function ClinicSection() {
  return (
    <section className="container-editorial mt-28 md:mt-40">
      <div className="grid lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5">
          <p className="eyebrow">Onde atendo</p>
          <h2 className="mt-5 font-serif text-3xl md:text-5xl leading-tight">{clinic.name}</h2>
          <Image
            src="/images/relive-logo.jpg"
            alt="Logotipo Relive Med Clinic"
            width={941}
            height={961}
            sizes="80px"
            className="mt-6 h-20 w-auto"
          />
          <ul className="mt-8 space-y-4 text-base">
            <li className="flex gap-3 text-muted-foreground">
              <MapPin size={18} className="mt-1 shrink-0 text-gold" />
              <span>
                {clinic.address.street}
                <br />
                {clinic.address.neighborhood} — {clinic.address.city}/{clinic.address.state}
              </span>
            </li>
            <li className="flex gap-3">
              <MessageCircle size={18} className="mt-1 shrink-0 text-gold" />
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
          <Link
            href="/relive-med-clinic"
            className="mt-8 inline-flex items-center gap-2 text-sm text-foreground gold-underline"
          >
            Conheça a clínica <ArrowRight size={14} />
          </Link>
        </div>
        <div className="lg:col-span-7">
          <div className="aspect-[4/3] w-full overflow-hidden rounded-sm border border-border">
            <iframe
              title="Mapa Relive Med Clinic"
              src={clinic.mapEmbedUrl}
              className="w-full h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
