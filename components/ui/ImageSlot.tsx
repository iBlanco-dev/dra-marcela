import Image from "next/image";
import { Camera } from "lucide-react";

type Tone = "cream" | "sage" | "moss" | "clay" | "blush" | "sand" | "champagne" | "graphite" | "olive" | "cocoa";

// v3 (família Relive): só neutros quentes — creme, linho, taupe e carvão. Nomes antigos continuam aceitos.
const base = {
  creme: {
    bg: "radial-gradient(120% 90% at 20% 10%, #faf7f3 0%, #f3ece4 55%, #e9e1d7 100%)",
    ink: "text-carvao/60",
    line: "border-carvao/15",
  },
  linho: {
    bg: "radial-gradient(110% 100% at 80% 0%, #f3ece4 0%, #e9e1d7 55%, #d9cfc2 100%)",
    ink: "text-carvao/65",
    line: "border-carvao/15",
  },
  taupe: {
    bg: "radial-gradient(120% 100% at 70% 10%, #b7a896 0%, #8b7f71 60%, #6b6156 100%)",
    ink: "text-creme/85",
    line: "border-creme/30",
  },
  carvao: {
    bg: "radial-gradient(120% 100% at 30% 0%, #4a463f 0%, #2e2d29 55%, #22211e 100%)",
    ink: "text-creme/75",
    line: "border-creme/20",
  },
};
const tones: Record<Tone, { bg: string; ink: string; line: string }> = {
  cream: base.creme,
  blush: base.creme,
  sand: base.linho,
  sage: base.linho,
  champagne: base.linho,
  clay: base.taupe,
  olive: base.taupe,
  cocoa: base.taupe,
  moss: base.carvao,
  graphite: base.carvao,
};

/**
 * Espaço reservado para uma FOTO SUGERIDA (direção de arte para a cliente produzir/comprar).
 * - Sem `src`: mostra um painel com gradiente + grão + a descrição da foto sugerida.
 * - Com `src`: vira um next/image normal (é só trocar quando a foto existir).
 * Toda sugestão é catalogada em docs/redesign/imagens-<agente>.md pelo `id`.
 * v3: tons em neutros quentes (creme/linho/taupe/carvão), moldura padrão `rounded-2xl`.
 */
export function ImageSlot({
  id,
  suggestion,
  alt,
  src,
  width = 1600,
  height = 1200,
  aspect = "4/5",
  tone = "sand",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  className = "",
  frameClassName = "rounded-2xl",
  showCaption = true,
}: {
  /** Identificador estável (ex.: "home-consultorio"), usado no catálogo de imagens. */
  id: string;
  /** O que a foto deve mostrar (pt-BR, curto). Aparece no placeholder. */
  suggestion: string;
  /** Alt definitivo, já pensado para SEO/acessibilidade. */
  alt: string;
  src?: string;
  width?: number;
  height?: number;
  aspect?: string;
  tone?: Tone;
  sizes?: string;
  className?: string;
  /** Classes da moldura (ex.: "frame-arch", "rounded-sm"). */
  frameClassName?: string;
  showCaption?: boolean;
}) {
  if (src) {
    return (
      <div className={`relative overflow-hidden ${frameClassName} ${className}`} style={{ aspectRatio: aspect }}>
        <Image src={src} alt={alt} width={width} height={height} sizes={sizes} className="h-full w-full object-cover" />
      </div>
    );
  }

  const t = tones[tone];
  return (
    <figure
      role="img"
      aria-label={alt}
      data-image-suggestion={id}
      className={`grain relative overflow-hidden ${frameClassName} ${className}`}
      style={{ aspectRatio: aspect }}
    >
      <div data-slot-art aria-hidden="true" className="absolute inset-0" style={{ background: t.bg }}>
        {/* Fios finos de caixilho (eco das janelas da fachada da Relive) — discretos. */}
        <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full opacity-25">
          <g fill="none" stroke="currentColor" className={t.ink} strokeWidth="0.7">
            <path d="M-20 140 L 420 40" />
            <path d="M-20 330 L 420 230" />
            <path d="M120 -20 L 170 520" />
            <path d="M290 -20 L 330 520" />
          </g>
        </svg>
      </div>
      {showCaption && (
        <figcaption
          aria-hidden="true"
          className={`absolute inset-x-4 bottom-4 z-[2] flex items-start gap-3 border-t ${t.line} pt-3 ${t.ink}`}
        >
          <Camera size={14} className="mt-0.5 shrink-0" />
          <span className="text-[0.7rem] leading-snug tracking-wide">
            <span className="block uppercase tracking-[0.2em] text-[0.6rem] opacity-80">Sugestão de foto</span>
            {suggestion}
          </span>
        </figcaption>
      )}
    </figure>
  );
}
