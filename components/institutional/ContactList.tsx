import { MapPin } from "lucide-react";
import { InstagramIcon } from "@/components/icons/InstagramIcon";
import { WhatsAppGlyph } from "@/components/layout/WhatsAppGlyph";
import { ClinicAddress } from "./ClinicAddress";
import { clinic, whatsappUrl } from "@/lib/site";

/** Endereço + WhatsApp + Instagram da Relive (usado em /relive-med-clinic e /agendar). */
export function ContactList({ dark = false, whatsappText }: { dark?: boolean; whatsappText?: string }) {
  const muted = dark ? "text-cream/80" : "text-forest/80";
  const strong = dark ? "text-cream" : "text-forest";
  const icon = `grid h-9 w-9 shrink-0 place-items-center rounded-full ${dark ? "bg-cream/10 text-clay-soft" : "bg-clay/15 text-[oklch(48%_0.035_75)]"}`;
  return (
    <ul className="space-y-4 text-base">
      <li className={`flex items-center gap-4 ${muted}`}>
        <span className={icon}>
          <MapPin size={16} aria-hidden="true" />
        </span>
        <ClinicAddress />
      </li>
      <li className="flex items-center gap-4">
        <span className={icon}>
          <WhatsAppGlyph size={16} />
        </span>
        <a href={whatsappUrl(whatsappText)} target="_blank" rel="noopener noreferrer" className={`link-grow -my-2 inline-block py-2 font-medium ${strong}`}>
          WhatsApp {clinic.phone}
        </a>
      </li>
      <li className="flex items-center gap-4">
        <span className={icon}>
          <InstagramIcon size={16} />
        </span>
        <a href={clinic.instagramUrl} target="_blank" rel="noopener noreferrer" className={`link-grow -my-2 inline-block py-2 font-medium ${strong}`}>
          @{clinic.instagram}
        </a>
      </li>
    </ul>
  );
}
