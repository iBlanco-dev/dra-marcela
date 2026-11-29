import { InstagramIcon } from "@/components/icons/InstagramIcon";
import { WhatsAppGlyph } from "@/components/layout/WhatsAppGlyph";
import { clinic, whatsappUrl } from "@/lib/site";

/** WhatsApp + Instagram da Relive em linhas finas (usado no cartão da clínica). */
export function ContactList({ whatsappText }: { whatsappText?: string }) {
  return (
    <ul className="divide-y divide-[#d9cfc2] border-y border-[#d9cfc2] text-[0.95rem]">
      <li>
        <a
          href={whatsappUrl(whatsappText)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 py-3 text-carvao-2 transition-colors hover:text-taupe"
        >
          <WhatsAppGlyph size={15} />
          <span className="inst-label !tracking-[0.2em]">WhatsApp</span>
          <span className="ml-auto font-normal">{clinic.phone}</span>
        </a>
      </li>
      <li>
        <a
          href={clinic.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 py-3 text-carvao-2 transition-colors hover:text-taupe"
        >
          <InstagramIcon size={15} />
          <span className="inst-label !tracking-[0.2em]">Instagram</span>
          <span className="ml-auto font-normal">@{clinic.instagram}</span>
        </a>
      </li>
    </ul>
  );
}
