import { WhatsAppGlyph } from "@/components/layout/WhatsAppGlyph";
import { clinic, whatsappUrl } from "@/lib/site";

/**
 * Botão flutuante do WhatsApp (v2): círculo verde-musgo com halo terracota e rótulo de vidro
 * que abre no hover/foco. Sem JS: aparece depois de ~1 tela de rolagem via CSS scroll-driven
 * (`.wa-float` em app/v2.css). Onde não há suporte, fica sempre visível.
 */
export function WhatsAppFloat() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Conversar no WhatsApp com a ${clinic.name} (abre em nova aba)`}
      className="wa-float group fixed bottom-5 right-5 z-30 inline-flex items-center md:bottom-8 md:right-8"
    >
      <span aria-hidden="true" className="wa-float__label glass absolute right-full top-1/2 mr-3 -translate-y-1/2 whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-medium text-forest">
        WhatsApp
      </span>
      <span className="wa-float__btn relative inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-moss text-cream">
        <WhatsAppGlyph size={24} className="relative z-[1]" />
      </span>
    </a>
  );
}
