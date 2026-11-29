import { WhatsAppGlyph } from "@/components/layout/WhatsAppGlyph";
import { clinic, whatsappUrl } from "@/lib/site";

/**
 * Botão flutuante do WhatsApp. Sem JS: aparece depois de ~1 tela de rolagem via
 * CSS scroll-driven (`.wa-float` em app/motion.css). Onde não há suporte, fica sempre visível.
 */
export function WhatsAppFloat() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Conversar no WhatsApp com a ${clinic.name} (abre em nova aba)`}
      className="wa-float group fixed bottom-5 right-5 z-30 inline-flex h-14 items-center rounded-full bg-graphite pl-[1.05rem] pr-[1.05rem] text-bone shadow-[0_10px_30px_-12px_oklch(24%_0.008_60/0.6)] ring-1 ring-gold/40 md:bottom-8 md:right-8"
    >
      <WhatsAppGlyph size={22} className="shrink-0" />
      <span aria-hidden="true" className="wa-float__label text-[0.68rem] uppercase tracking-[0.2em]">
        WhatsApp
      </span>
    </a>
  );
}
