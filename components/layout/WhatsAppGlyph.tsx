import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";

const [W, H, , , PATH] = faWhatsapp.icon;

/**
 * Ícone oficial do WhatsApp (Font Awesome Free — Brands, licença CC BY 4.0).
 * Renderizado como SVG inline a partir da definição do ícone: sem runtime nem CSS do FA,
 * funciona em Server Components e herda a cor via currentColor.
 * Sempre decorativo: o texto/aria-label do link é que descreve a ação.
 */
export function WhatsAppGlyph({ size = 18, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox={`0 0 ${W} ${H}`}
      fill="currentColor"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path d={Array.isArray(PATH) ? PATH.join(" ") : PATH} />
    </svg>
  );
}
