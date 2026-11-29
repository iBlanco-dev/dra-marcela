import type { ReactNode } from "react";
import { TONE_INK, type AreaMotifName, type AreaTheme } from "./theme";

/**
 * Composições abstratas v2, uma por área (decorativas, aria-hidden): manchas suaves, anéis
 * grossos e cápsulas — nada de padrões de linha fina. Poucos nós por SVG (a página /artigos
 * tem 64 cards). As cores vêm das variáveis do tom (`--m1` acento, `--m2` contraponto,
 * `--m3` traço), definidas em `.tone-*` (app/v2.css, bloco "Agente Conteúdo v2").
 */
const M1 = "var(--m1)";
const M2 = "var(--m2)";
const M3 = "var(--m3)";

const motifs: Record<AreaMotifName, ReactNode> = {
  // Responsividade Biológica™ (sem área): curva de resposta grossa + ponto de inflexão.
  curve: (
    <>
      <circle cx="320" cy="70" r="120" fill={M2} fillOpacity="0.35" />
      <path d="M-10 190 C 70 190, 110 250, 190 240 S 300 120, 410 110" stroke={M1} strokeWidth="18" strokeLinecap="round" fill="none" />
      <circle cx="190" cy="240" r="16" fill={M3} />
    </>
  ),
  // Emagrecimento: três esferas que descem e diminuem — mudança gradual.
  descent: (
    <>
      <circle cx="300" cy="80" r="110" fill={M2} fillOpacity="0.55" />
      <circle cx="210" cy="190" r="64" fill={M1} fillOpacity="0.9" />
      <circle cx="120" cy="250" r="30" fill={M3} fillOpacity="0.8" />
    </>
  ),
  // Menopausa: lua em transição (disco + sombra deslocada).
  moon: (
    <>
      <circle cx="270" cy="140" r="120" fill={M1} fillOpacity="0.55" />
      <circle cx="320" cy="110" r="104" fill={M2} fillOpacity="0.85" />
      <circle cx="90" cy="250" r="18" fill={M3} />
    </>
  ),
  // Composição corporal: camadas em cápsula, deslocadas.
  strata: (
    <>
      <rect x="140" y="40" width="300" height="56" rx="28" fill={M2} fillOpacity="0.7" />
      <rect x="80" y="112" width="300" height="56" rx="28" fill={M1} fillOpacity="0.85" />
      <rect x="180" y="184" width="260" height="56" rx="28" fill={M3} fillOpacity="0.55" />
    </>
  ),
  // Massa muscular: feixes diagonais em cápsula.
  fibers: (
    <g transform="rotate(-32 220 150)">
      <rect x="60" y="70" width="360" height="40" rx="20" fill={M2} fillOpacity="0.55" />
      <rect x="20" y="126" width="400" height="40" rx="20" fill={M1} fillOpacity="0.9" />
      <rect x="90" y="182" width="330" height="40" rx="20" fill={M2} fillOpacity="0.35" />
    </g>
  ),
  // Resistência insulínica: matriz de pontos, um "sinal" destacado.
  lattice: (
    <>
      <path
        d="M170 70h.01M230 70h.01M290 70h.01M350 70h.01M170 130h.01M230 130h.01M350 130h.01M170 190h.01M230 190h.01M290 190h.01M350 190h.01M230 250h.01M290 250h.01M350 250h.01"
        stroke={M3}
        strokeOpacity="0.5"
        strokeWidth="16"
        strokeLinecap="round"
      />
      <circle cx="290" cy="130" r="46" fill={M1} fillOpacity="0.9" />
      <circle cx="290" cy="130" r="80" fill={M2} fillOpacity="0.3" />
    </>
  ),
  // Saúde hormonal: duas ondas largas em ritmos diferentes.
  waves: (
    <>
      <path d="M-10 150 C 60 70, 130 70, 200 150 S 340 230, 410 150" stroke={M1} strokeWidth="22" strokeLinecap="round" fill="none" />
      <path d="M-10 200 C 80 140, 150 260, 240 200 S 360 140, 410 190" stroke={M2} strokeOpacity="0.6" strokeWidth="14" strokeLinecap="round" fill="none" />
    </>
  ),
  // Tireoide: dois lobos sobrepostos (borboleta).
  lobes: (
    <>
      <ellipse cx="210" cy="150" rx="70" ry="110" transform="rotate(-18 210 150)" fill={M1} fillOpacity="0.75" />
      <ellipse cx="300" cy="150" rx="70" ry="110" transform="rotate(18 300 150)" fill={M2} fillOpacity="0.75" />
      <circle cx="255" cy="150" r="14" fill={M3} />
    </>
  ),
  // Sono: lua crescente e poucas estrelas.
  night: (
    <>
      <circle cx="290" cy="130" r="150" fill={M2} fillOpacity="0.18" />
      <path d="M300 40 A 92 92 0 1 0 382 176 A 72 72 0 1 1 300 40 Z" fill={M1} />
      <path d="M120 80h.01M170 140h.01M90 190h.01" stroke={M3} strokeWidth="8" strokeLinecap="round" />
    </>
  ),
  // Fadiga: reserva que cai e volta (cápsulas verticais).
  bars: (
    <>
      <rect x="150" y="70" width="38" height="200" rx="19" fill={M2} fillOpacity="0.55" />
      <rect x="208" y="140" width="38" height="130" rx="19" fill={M2} fillOpacity="0.55" />
      <rect x="266" y="190" width="38" height="80" rx="19" fill={M1} />
      <rect x="324" y="110" width="38" height="160" rx="19" fill={M3} fillOpacity="0.6" />
    </>
  ),
  // Libido: dois círculos que se encontram.
  orbits: (
    <>
      <circle cx="220" cy="150" r="96" fill={M1} fillOpacity="0.6" />
      <circle cx="310" cy="150" r="96" fill={M2} fillOpacity="0.7" />
      <circle cx="265" cy="150" r="140" stroke={M3} strokeOpacity="0.35" strokeWidth="6" fill="none" />
    </>
  ),
  // Nutrição: roseta de sementes.
  seeds: (
    <g fill={M1} fillOpacity="0.55">
      <ellipse cx="280" cy="90" rx="34" ry="62" />
      <ellipse cx="280" cy="90" rx="34" ry="62" transform="rotate(60 280 150)" />
      <ellipse cx="280" cy="90" rx="34" ry="62" transform="rotate(120 280 150)" />
      <ellipse cx="280" cy="90" rx="34" ry="62" transform="rotate(180 280 150)" fill={M2} />
      <ellipse cx="280" cy="90" rx="34" ry="62" transform="rotate(240 280 150)" fill={M2} />
      <ellipse cx="280" cy="90" rx="34" ry="62" transform="rotate(300 280 150)" fill={M2} />
      <circle cx="280" cy="150" r="20" fill={M3} fillOpacity="1" />
    </g>
  ),
  // Longevidade: anéis de crescimento grossos.
  rings: (
    <g fill="none">
      <circle cx="290" cy="150" r="130" stroke={M2} strokeOpacity="0.3" strokeWidth="18" />
      <circle cx="290" cy="150" r="86" stroke={M1} strokeOpacity="0.85" strokeWidth="18" />
      <circle cx="290" cy="150" r="42" stroke={M2} strokeOpacity="0.7" strokeWidth="18" />
      <circle cx="290" cy="150" r="10" fill={M3} />
    </g>
  ),
  // Intestino e inflamação: serpentina contínua.
  meander: (
    <>
      <circle cx="120" cy="230" r="70" fill={M2} fillOpacity="0.45" />
      <path
        d="M140 60 H 320 A 40 40 0 0 1 320 140 H 200 A 40 40 0 0 0 200 220 H 420"
        stroke={M1}
        strokeWidth="22"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </>
  ),
};

export function AreaMotif({ motif, className = "" }: { motif: AreaMotifName; className?: string }) {
  return (
    <svg
      viewBox="0 0 400 300"
      preserveAspectRatio="xMaxYMid slice"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {motifs[motif]}
    </svg>
  );
}

/**
 * Superfície tonal da área + composição abstrata. Decorativa: o significado (nome da área)
 * sempre está no texto. `children` = conteúdo sobreposto (já recebe a cor de texto do tom).
 */
export function AreaPanel({
  theme,
  aspect = "16/10",
  className = "",
  frameClassName = "rounded-[1.75rem]",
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
      <AreaMotif motif={theme.motif} className={`area-motif absolute inset-0 h-full w-full ${motifClassName}`} />
      {children && <div className="relative z-[2] h-full">{children}</div>}
    </div>
  );
}
