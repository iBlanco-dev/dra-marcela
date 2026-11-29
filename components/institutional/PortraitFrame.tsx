import Image from "next/image";
import type { ReactNode } from "react";

/**
 * Retrato em moldura de arco com contorno dourado deslocado e selo opcional.
 * Para o hero, passe `preload` (vira LCP: eager + fetchPriority high, sem data-reveal).
 */
export function PortraitFrame({
  src,
  alt,
  width,
  height,
  sizes = "(min-width: 1024px) 420px, 90vw",
  preload = false,
  objectPosition = "50% 20%",
  aspect = "4/5",
  badge,
  className = "",
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes?: string;
  preload?: boolean;
  objectPosition?: string;
  aspect?: string;
  badge?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`relative mx-auto w-full max-w-md ${className}`}>
      <div
        aria-hidden="true"
        className="frame-arch absolute inset-0 translate-x-3 translate-y-3 border border-gold/50 md:translate-x-5 md:translate-y-5"
      />
      <div className="frame-arch relative bg-sand shadow-[0_40px_80px_-40px_rgba(40,30,20,0.45)]" style={{ aspectRatio: aspect }}>
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          preload={preload}
          loading={preload ? "eager" : undefined}
          fetchPriority={preload ? "high" : undefined}
          className="h-full w-full object-cover"
          style={{ objectPosition }}
        />
      </div>
      {badge}
    </div>
  );
}

/** Selo circular com texto girando (decorativo; o conteúdo já está no texto da página). */
export function SpinningSeal({ text, className = "" }: { text: string; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`grid h-28 w-28 place-items-center rounded-full bg-bone/95 text-cocoa shadow-lg md:h-32 md:w-32 ${className}`}
    >
      <svg viewBox="0 0 120 120" className="inst-spin absolute h-full w-full">
        <defs>
          <path id="inst-seal-path" d="M60 60 m-46 0 a46 46 0 1 1 92 0 a46 46 0 1 1 -92 0" />
        </defs>
        <text className="fill-current text-[9.2px] uppercase tracking-[0.28em]" style={{ fontFamily: "var(--font-sans)" }}>
          <textPath href="#inst-seal-path">{text}</textPath>
        </text>
      </svg>
      <span className="font-serif text-2xl italic text-gold">MV</span>
    </div>
  );
}
