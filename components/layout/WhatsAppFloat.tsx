import { WhatsAppGlyph } from "@/components/layout/WhatsAppGlyph";
import { clinic, whatsappUrl } from "@/lib/site";

/**
 * Botão flutuante do WhatsApp (v3): círculo carvão com fio creme e halo taupe discreto; rótulo em
 * pílula creme caixa-alta que abre no hover/foco. Sem JS: aparece depois de ~1 tela de rolagem via CSS
 * scroll-driven (`.wa-float` em app/v2.css). Onde não há suporte, fica sempre visível.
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
      <span
        aria-hidden="true"
        className="wa-float__label absolute right-full top-1/2 mr-3 -translate-y-1/2 whitespace-nowrap rounded-full border border-[#d9cfc2] bg-papel px-4 py-2.5 text-[0.66rem] font-medium uppercase tracking-[0.22em] text-carvao"
      >
        WhatsApp
      </span>
      <span className="wa-float__btn relative inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-carvao text-creme ring-1 ring-creme/20">
        <WhatsAppGlyph size={23} className="relative z-[1]" />
      </span>
    </a>
  );
}
