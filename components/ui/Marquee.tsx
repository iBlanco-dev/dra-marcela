import type { ReactNode } from "react";

/**
 * Faixa rolando em loop (CSS puro). O conteúdo aparece uma vez para leitores de tela/Google;
 * a cópia usada para o loop é aria-hidden. Pausa no hover; para com prefers-reduced-motion.
 */
export function Marquee({
  items,
  duration = 48,
  className = "",
  separator = (
    <span aria-hidden="true" className="mx-7 inline-block h-2.5 w-2.5 shrink-0 rounded-full bg-clay md:mx-10" />
  ),
}: {
  items: ReactNode[];
  duration?: number;
  className?: string;
  separator?: ReactNode;
}) {
  const row = (hidden: boolean) => (
    <div className="marquee__track" aria-hidden={hidden || undefined}>
      {items.map((it, i) => (
        <span key={i} className="flex shrink-0 items-center whitespace-nowrap">
          {it}
          {separator}
        </span>
      ))}
    </div>
  );
  return (
    <div className={`marquee ${className}`} style={{ ["--dur" as string]: `${duration}s` }}>
      {row(false)}
      {row(true)}
    </div>
  );
}
