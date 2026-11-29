import { MapPin, MessageCircle } from "lucide-react";
import { InstagramIcon } from "@/components/icons/InstagramIcon";
import { ClinicAddress } from "./ClinicAddress";
import { clinic, whatsappUrl } from "@/lib/site";

/** Endereço + WhatsApp + Instagram da Relive (usado em /relive-med-clinic e /agendar). */
export function ContactList({ dark = false, whatsappText }: { dark?: boolean; whatsappText?: string }) {
  const muted = dark ? "text-primary-foreground/75" : "text-muted-foreground";
  const strong = dark ? "text-primary-foreground" : "text-foreground";
  const icon = dark ? "text-gold-soft" : "text-gold";
  return (
    <ul className="space-y-5 text-base">
      <li className={`flex gap-4 ${muted}`}>
        <MapPin size={18} className={`mt-1 shrink-0 ${icon}`} aria-hidden="true" />
        <ClinicAddress />
      </li>
      <li className="flex gap-4">
        <MessageCircle size={18} className={`mt-1 shrink-0 ${icon}`} aria-hidden="true" />
        <a href={whatsappUrl(whatsappText)} target="_blank" rel="noopener noreferrer" className={`link-grow ${strong}`}>
          WhatsApp {clinic.phone}
        </a>
      </li>
      <li className="flex gap-4">
        <InstagramIcon size={18} className={`mt-1 shrink-0 ${icon}`} />
        <a href={clinic.instagramUrl} target="_blank" rel="noopener noreferrer" className={`link-grow ${strong}`}>
          @{clinic.instagram}
        </a>
      </li>
    </ul>
  );
}
