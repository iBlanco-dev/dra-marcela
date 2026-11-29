import Image from "next/image";
import type { ReactNode } from "react";

/**
 * Retrato em card de cantos grandes com chips de vidro sobrepostos.
 * Para o hero, passe `preload` (LCP: eager + fetchPriority high; nunca com data-reveal).
 */
export function PortraitCard({
  src,
  alt,
  width,
  height,
  sizes = "(min-width: 1024px) 460px, 92vw",
  preload = false,
  objectPosition = "50% 20%",
  aspect = "4/5",
  topChip,
  chips,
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
  /** Chip no canto superior direito. */
  topChip?: ReactNode;
  /** Chips empilhados na base da foto. */
  chips?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative mx-auto w-full max-w-md overflow-hidden rounded-[2rem] bg-moss shadow-[0_50px_100px_-50px_rgba(10,30,20,0.6)] md:rounded-[2.5rem] ${className}`}
      style={{ aspectRatio: aspect }}
    >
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
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-forest/55 to-transparent" />
      {topChip && <div className="absolute right-4 top-4 md:right-5 md:top-5">{topChip}</div>}
      {chips && <div className="absolute inset-x-4 bottom-4 flex flex-wrap gap-2 md:inset-x-5 md:bottom-5">{chips}</div>}
    </div>
  );
}
