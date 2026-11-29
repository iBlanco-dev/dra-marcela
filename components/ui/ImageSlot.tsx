import Image from "next/image";
import { Camera } from "lucide-react";

type Tone = "sand" | "champagne" | "graphite" | "olive" | "cocoa";

const tones: Record<Tone, { bg: string; ink: string; line: string }> = {
  sand: {
    bg: "radial-gradient(120% 90% at 20% 10%, oklch(97% 0.012 85) 0%, oklch(91% 0.02 80) 55%, oklch(85% 0.03 75) 100%)",
    ink: "text-cocoa/80",
    line: "border-cocoa/20",
  },
  champagne: {
    bg: "radial-gradient(110% 100% at 80% 0%, oklch(95% 0.03 82) 0%, oklch(86% 0.045 78) 60%, oklch(76% 0.06 72) 100%)",
    ink: "text-cocoa/85",
    line: "border-cocoa/25",
  },
  graphite: {
    bg: "radial-gradient(120% 100% at 30% 0%, oklch(36% 0.012 60) 0%, oklch(25% 0.01 55) 60%, oklch(18% 0.01 50) 100%)",
    ink: "text-champagne/80",
    line: "border-champagne/25",
  },
  olive: {
    bg: "radial-gradient(120% 100% at 70% 10%, oklch(70% 0.04 110) 0%, oklch(55% 0.035 110) 55%, oklch(42% 0.03 110) 100%)",
    ink: "text-bone/85",
    line: "border-bone/25",
  },
  cocoa: {
    bg: "radial-gradient(120% 100% at 20% 0%, oklch(48% 0.04 50) 0%, oklch(36% 0.035 45) 60%, oklch(26% 0.03 40) 100%)",
    ink: "text-champagne/85",
    line: "border-champagne/25",
  },
};

/**
 * Espaço reservado para uma FOTO SUGERIDA (direção de arte para a cliente produzir/comprar).
 * - Sem `src`: mostra um painel com gradiente + grão + a descrição da foto sugerida.
 * - Com `src`: vira um next/image normal (é só trocar quando a foto existir).
 * Toda sugestão é catalogada em docs/REDESIGN-IMAGENS.md pelo `id`.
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
  frameClassName = "",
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
        {/* Arcos concêntricos discretos — ecoam a moldura e a "curva de resposta" */}
        <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full opacity-30">
          <g fill="none" stroke="currentColor" className={t.ink} strokeWidth="0.6">
            <circle cx="320" cy="60" r="90" />
            <circle cx="320" cy="60" r="150" />
            <circle cx="320" cy="60" r="210" />
            <path d="M0 380 C 90 380, 120 300, 200 300 S 310 360, 400 250" strokeWidth="0.9" />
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
