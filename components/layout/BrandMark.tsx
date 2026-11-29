/**
 * Monograma da marca v2: círculo com "M" em Instrument Serif itálico e um ponto terracota.
 * Sempre decorativo (o nome ao lado é o texto do link).
 */
export function BrandMark({ tone = "dark", className = "" }: { tone?: "dark" | "light"; className?: string }) {
  const light = tone === "light";
  return (
    <span
      aria-hidden="true"
      className={`brand-mark relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
        light ? "bg-cream text-forest" : "bg-moss text-cream"
      } ${className}`}
    >
      <span className="font-accent text-[1.45rem] leading-none translate-y-[0.04em]">M</span>
      <span className={`absolute -right-0.5 bottom-0.5 h-2.5 w-2.5 rounded-full bg-clay ring-2 ${light ? "ring-forest" : "ring-paper"}`} />
    </span>
  );
}
