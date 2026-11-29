import type { ReactNode } from "react";
import { TONE_INK, type AreaMotifName, type AreaTheme } from "./theme";

/**
 * Desenhos de linha fina v3, um por área (decorativos, aria-hidden). Monocromáticos: o traço usa
 * `currentColor`, então a cor vem do contexto (ex.: `text-carvao/30`). Lembram os traços desenhados à
 * mão da Relive (calendário de círculos) — nada de manchas coloridas. Poucos nós por SVG: /artigos
 * tem 64 cards.
 */
const motifs: Record<AreaMotifName, ReactNode> = {
  // Responsividade Biológica™ (sem área): curva de resposta + ponto de inflexão.
  curve: (
    <>
      <line x1="0" y1="140" x2="400" y2="140" strokeDasharray="2 7" />
      <path d="M-10 140 C 70 140, 110 230, 190 222 S 300 90, 410 96" />
      <circle cx="190" cy="222" r="7" />
      <circle cx="190" cy="222" r="22" />
    </>
  ),
  // Emagrecimento: círculos que descem e diminuem.
  descent: (
    <>
      <circle cx="300" cy="90" r="78" />
      <circle cx="205" cy="185" r="44" />
      <circle cx="135" cy="245" r="20" />
      <path d="M70 280 L 380 30" strokeDasharray="2 7" />
    </>
  ),
  // Menopausa: lua em transição.
  moon: (
    <>
      <circle cx="250" cy="150" r="96" />
      <path d="M250 54 A 96 96 0 0 1 250 246 A 64 96 0 0 0 250 54 Z" />
      <circle cx="250" cy="150" r="128" strokeDasharray="2 7" />
    </>
  ),
  // Composição corporal: camadas em cápsula, deslocadas.
  strata: (
    <>
      <rect x="130" y="62" width="250" height="44" rx="22" />
      <rect x="80" y="128" width="250" height="44" rx="22" />
      <rect x="160" y="194" width="220" height="44" rx="22" />
    </>
  ),
  // Massa muscular: feixes diagonais.
  fibers: (
    <g transform="rotate(-28 230 150)">
      <rect x="70" y="92" width="330" height="30" rx="15" />
      <rect x="40" y="135" width="360" height="30" rx="15" />
      <rect x="100" y="178" width="300" height="30" rx="15" />
    </g>
  ),
  // Resistência insulínica: matriz de pontos, um sinal circulado.
  lattice: (
    <>
      <path
        d="M170 70h.01M230 70h.01M290 70h.01M350 70h.01M170 130h.01M230 130h.01M350 130h.01M170 190h.01M230 190h.01M290 190h.01M350 190h.01M230 250h.01M290 250h.01M350 250h.01"
        strokeWidth="6"
        strokeLinecap="round"
       
      />
      <circle cx="290" cy="130" r="22" />
      <circle cx="290" cy="130" r="44" strokeDasharray="2 6" />
    </>
  ),
  // Saúde hormonal: duas ondas em ritmos diferentes.
  waves: (
    <>
      <path d="M-10 150 C 60 70, 130 70, 200 150 S 340 230, 410 150" />
      <path d="M-10 190 C 80 130, 150 250, 240 190 S 360 130, 410 180" strokeDasharray="2 7" />
    </>
  ),
  // Tireoide: dois lobos (borboleta).
  lobes: (
    <>
      <ellipse cx="215" cy="150" rx="58" ry="96" transform="rotate(-18 215 150)" />
      <ellipse cx="295" cy="150" rx="58" ry="96" transform="rotate(18 295 150)" />
      <circle cx="255" cy="150" r="6" />
    </>
  ),
  // Sono: lua crescente e estrelas.
  night: (
    <>
      <path d="M300 50 A 86 86 0 1 0 380 172 A 66 66 0 1 1 300 50 Z" />
      <path d="M130 80h.01M180 140h.01M100 190h.01M220 70h.01" strokeWidth="5" strokeLinecap="round" />
      <circle cx="300" cy="140" r="130" strokeDasharray="2 7" />
    </>
  ),
  // Fadiga: reserva que cai e volta.
  bars: (
    <>
      <rect x="150" y="80" width="34" height="180" rx="17" />
      <rect x="206" y="146" width="34" height="114" rx="17" />
      <rect x="262" y="196" width="34" height="64" rx="17" />
      <rect x="318" y="116" width="34" height="144" rx="17" />
      <line x1="120" y1="276" x2="390" y2="276" />
    </>
  ),
  // Libido: dois círculos que se encontram.
  orbits: (
    <>
      <circle cx="225" cy="150" r="82" />
      <circle cx="305" cy="150" r="82" />
      <circle cx="265" cy="150" r="128" strokeDasharray="2 7" />
    </>
  ),
  // Nutrição: roseta de sementes.
  seeds: (
    <g>
      <ellipse cx="280" cy="94" rx="26" ry="54" />
      <ellipse cx="280" cy="94" rx="26" ry="54" transform="rotate(60 280 150)" />
      <ellipse cx="280" cy="94" rx="26" ry="54" transform="rotate(120 280 150)" />
      <ellipse cx="280" cy="94" rx="26" ry="54" transform="rotate(180 280 150)" />
      <ellipse cx="280" cy="94" rx="26" ry="54" transform="rotate(240 280 150)" />
      <ellipse cx="280" cy="94" rx="26" ry="54" transform="rotate(300 280 150)" />
      <circle cx="280" cy="150" r="10" />
    </g>
  ),
  // Longevidade: anéis de crescimento.
  rings: (
    <>
      <circle cx="290" cy="150" r="130" strokeDasharray="2 7" />
      <circle cx="290" cy="150" r="96" />
      <circle cx="290" cy="150" r="62" />
      <circle cx="290" cy="150" r="30" />
      <circle cx="290" cy="150" r="4" />
    </>
  ),
  // Intestino e inflamação: serpentina contínua.
  meander: (
    <>
      <path d="M130 60 H 320 A 40 40 0 0 1 320 140 H 200 A 40 40 0 0 0 200 220 H 420" strokeLinejoin="round" />
      <circle cx="110" cy="230" r="46" strokeDasharray="2 7" />
    </>
  ),
};

/** Desenho de linha da área. A cor vem de `currentColor` (passe `text-…` em `className`). */
export function AreaMotif({ motif, className = "" }: { motif: AreaMotifName; className?: string }) {
  return (
    <svg
      viewBox="0 0 400 300"
      preserveAspectRatio="xMaxYMid slice"
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.15"
      className={`area-line ${className}`}
    >
      {motifs[motif]}
    </svg>
  );
}

/**
 * "Visual" da área (o topo dos cards, no lugar da foto): superfície quente neutra + desenho de linha.
 * Decorativo: o significado (nome da área) sempre está no texto. `children` = conteúdo sobreposto.
 */
export function AreaPanel({
  theme,
  aspect = "16/10",
  className = "",
  frameClassName = "rounded-2xl",
  motifClassName = "",
  children,
}: {
  theme: Pick<AreaTheme, "tone" | "motif">;
  /** Proporção inline; passe `null` para controlar só por classes (ex.: responsivo). */
  aspect?: string | null;
  className?: string;
  frameClassName?: string;
  motifClassName?: string;
  children?: ReactNode;
}) {
  const ink = TONE_INK[theme.tone];
  return (
    <div
      className={`area-panel tone-${theme.tone} relative isolate overflow-hidden ${ink.text} ${frameClassName} ${className}`}
      style={aspect ? { aspectRatio: aspect } : undefined}
    >
      <AreaMotif motif={theme.motif} className={`area-motif absolute inset-0 h-full w-full ${ink.line} ${motifClassName}`} />
      {children && <div className="relative z-[2] h-full">{children}</div>}
    </div>
  );
}
