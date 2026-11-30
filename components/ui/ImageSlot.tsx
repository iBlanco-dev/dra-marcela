import Image from "next/image";
import { Camera } from "lucide-react";
import { SLOT_IMAGES } from "@/lib/slot-images";

type Tone = "cream" | "sage" | "moss" | "clay" | "blush" | "sand" | "champagne" | "graphite" | "olive" | "cocoa";

// v2: paleta "clínica de longevidade". Tons legados apontam para os novos.
const base = {
  cream: {
    bg: "radial-gradient(120% 90% at 20% 10%, oklch(99% 0.006 85) 0%, oklch(94% 0.016 80) 55%, oklch(88% 0.014 75) 100%)",
    ink: "text-moss/75",
    line: "border-moss/20",
  },
  sage: {
    bg: "radial-gradient(110% 100% at 80% 0%, oklch(94% 0.014 75) 0%, oklch(82% 0.014 75) 60%, oklch(68% 0.014 75) 100%)",
    ink: "text-forest/75",
    line: "border-forest/20",
  },
  moss: {
    bg: "radial-gradient(120% 100% at 30% 0%, oklch(40% 0.014 75) 0%, oklch(29% 0.014 75) 60%, oklch(20% 0.014 75) 100%)",
    ink: "text-cream/80",
    line: "border-cream/25",
  },
  clay: {
    bg: "radial-gradient(120% 100% at 70% 10%, oklch(78% 0.035 75) 0%, oklch(64% 0.035 75) 55%, oklch(50% 0.035 75) 100%)",
    ink: "text-cream/90",
    line: "border-cream/30",
  },
  blush: {
    bg: "radial-gradient(120% 100% at 20% 0%, oklch(96% 0.02 45) 0%, oklch(89% 0.014 75) 60%, oklch(80% 0.014 75) 100%)",
    ink: "text-forest/70",
    line: "border-forest/20",
  },
};
const tones: Record<Tone, { bg: string; ink: string; line: string }> = {
  ...base,
  sand: base.cream,
  champagne: base.blush,
  graphite: base.moss,
  olive: base.sage,
  cocoa: base.clay,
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
  frameClassName = "rounded-[1.75rem]",
  showCaption = true,
  preload = false,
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
  /** Foto acima da dobra (LCP): pré-carrega com prioridade alta. */
  preload?: boolean;
}) {
  const registered = src ? undefined : SLOT_IMAGES[id];
  if (src || registered) {
    const img = registered ?? { src: src!, width, height, alt: undefined };
    return (
      <div className={`relative overflow-hidden ${frameClassName} ${className}`} style={{ aspectRatio: aspect }}>
        <Image
          src={img.src}
          alt={img.alt ?? alt}
          width={img.width}
          height={img.height}
          sizes={sizes}
          preload={preload}
          fetchPriority={preload ? "high" : undefined}
          className="h-full w-full object-cover"
        />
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
