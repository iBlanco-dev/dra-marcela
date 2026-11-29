import type { ReactNode } from "react";
import { TONE_INK, type AreaMotifName, type AreaTheme } from "./theme";

/**
 * Padrões SVG abstratos, um por área (decorativos, aria-hidden). Leves (poucos nós),
 * sem imagens: servem de "capa" para cards de artigo e de área.
 * Traço principal em currentColor; um detalhe em dourado.
 */
const GOLD = "var(--gold)";

const motifs: Record<AreaMotifName, ReactNode> = {
  // Curva de resposta (assinatura) — artigos sem área.
  curve: (
    <>
      <line x1="0" y1="140" x2="400" y2="140" strokeDasharray="2 7" strokeOpacity="0.5" />
      <path d="M0 140 C 60 140, 80 142, 110 168 S 160 236, 196 232 S 246 190, 270 152 S 330 100, 400 118" stroke={GOLD} strokeWidth="1.6" />
      <circle cx="196" cy="232" r="4" fill={GOLD} stroke="none" />
      <circle cx="320" cy="60" r="70" strokeOpacity="0.4" />
      <circle cx="320" cy="60" r="120" strokeOpacity="0.25" />
    </>
  ),
  // Emagrecimento: anéis que se deslocam e "descem" — mudança gradual.
  descent: (
    <>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <circle key={i} cx={110 + i * 38} cy={70 + i * 26} r={92 - i * 12} strokeOpacity={0.55 - i * 0.06} />
      ))}
      <path d="M40 250 C 140 250, 200 200, 360 210" stroke={GOLD} strokeWidth="1.4" />
    </>
  ),
  // Menopausa: fases da lua — transição.
  moon: (
    <>
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <circle cx={60 + i * 70} cy="150" r="26" strokeOpacity="0.6" />
          <ellipse cx={60 + i * 70} cy="150" rx={26 - i * 6} ry="26" fill="currentColor" fillOpacity="0.2" stroke="none" />
        </g>
      ))}
      <path d="M20 220 Q 200 270 380 220" stroke={GOLD} strokeWidth="1.3" />
    </>
  ),
  // Composição corporal: estratos — camadas de tecido.
  strata: (
    <>
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <path
          key={i}
          d={`M0 ${70 + i * 24} C 100 ${58 + i * 24 + (i % 2) * 18}, 260 ${84 + i * 24 - (i % 2) * 18}, 400 ${66 + i * 24}`}
          strokeOpacity={0.25 + (i % 3) * 0.15}
        />
      ))}
      <path d="M0 166 C 100 154, 260 180, 400 162" stroke={GOLD} strokeWidth="1.5" />
    </>
  ),
  // Massa muscular: fibras paralelas em diagonal.
  fibers: (
    <>
      {Array.from({ length: 14 }, (_, i) => (
        <path key={i} d={`M${-120 + i * 34} 300 C ${-60 + i * 34} 200, ${40 + i * 34} 120, ${120 + i * 34} 0`} strokeOpacity={0.2 + (i % 4) * 0.12} />
      ))}
      <path d="M90 300 C 150 200, 250 120, 330 0" stroke={GOLD} strokeWidth="1.5" />
    </>
  ),
  // Resistência insulínica: treliça hexagonal — molécula/sinalização.
  lattice: (
    <>
      {/* 3 paths (um por opacidade) com hexágonos em comandos relativos — marcação compacta. */}
      {[0, 1, 2].map((o) => (
        <path
          key={o}
          strokeOpacity={0.25 + o * 0.14}
          d={Array.from({ length: 24 }, (_, k) => [Math.floor(k / 6), k % 6] as const)
            .filter(([r, c]) => (r + c) % 3 === o)
            .map(([r, c]) => `M${40 + c * 66 + (r % 2) * 33} ${20 + r * 58}l26 15v30l-26 15l-26-15v-30z`)
            .join("")}
        />
      ))}
      <circle cx="205" cy="166" r="6" fill={GOLD} stroke="none" />
      <circle cx="205" cy="166" r="18" stroke={GOLD} />
    </>
  ),
  // Saúde hormonal: ondas sobrepostas — ritmo e interferência.
  waves: (
    <>
      {[0, 1, 2, 3, 4].map((i) => (
        <path
          key={i}
          d={`M0 ${150} ${Array.from({ length: 8 }, (_, k) => `Q ${25 + k * 50} ${150 + (k % 2 ? -1 : 1) * (20 + i * 14)} ${50 + k * 50} 150`).join(" ")}`}
          strokeOpacity={0.6 - i * 0.1}
        />
      ))}
      <path d="M0 150 Q 50 90 100 150 T 200 150 T 300 150 T 400 150" stroke={GOLD} strokeWidth="1.4" />
    </>
  ),
  // Tireoide: dois lobos (forma de borboleta) em contorno.
  lobes: (
    <>
      {[0, 1, 2, 3].map((i) => (
        <g key={i} strokeOpacity={0.6 - i * 0.12}>
          <ellipse cx={160 - i * 6} cy="150" rx={42 + i * 16} ry={70 + i * 18} transform={`rotate(-14 ${160 - i * 6} 150)`} />
          <ellipse cx={240 + i * 6} cy="150" rx={42 + i * 16} ry={70 + i * 18} transform={`rotate(14 ${240 + i * 6} 150)`} />
        </g>
      ))}
      <path d="M200 110 L 200 190" stroke={GOLD} strokeWidth="1.6" />
    </>
  ),
  // Sono: lua crescente e ondas lentas.
  night: (
    <>
      <path d="M300 40 A 46 46 0 1 0 344 108 A 36 36 0 1 1 300 40 Z" fill={GOLD} fillOpacity="0.85" stroke="none" />
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M0 ${190 + i * 22} C 80 ${170 + i * 22}, 140 ${210 + i * 22}, 220 ${190 + i * 22} S 340 ${170 + i * 22}, 400 ${190 + i * 22}`} strokeOpacity={0.55 - i * 0.1} />
      ))}
      {[
        [60, 60],
        [120, 100],
        [200, 50],
        [90, 140],
        [240, 120],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="1.6" fill="currentColor" stroke="none" />
      ))}
    </>
  ),
  // Fadiga: barras que diminuem e voltam — reserva de energia.
  bars: (
    <>
      {[150, 128, 104, 82, 60, 48, 60, 86, 118, 150].map((h, i) => (
        <rect key={i} x={30 + i * 36} y={250 - h} width="14" height={h} rx="7" strokeOpacity={0.35 + (i % 3) * 0.15} />
      ))}
      <path d="M37 100 C 140 100, 170 210, 210 205 S 300 100, 363 100" stroke={GOLD} strokeWidth="1.4" />
    </>
  ),
  // Libido: órbitas que se cruzam — relação, conexão.
  orbits: (
    <>
      <circle cx="165" cy="150" r="90" strokeOpacity="0.6" />
      <circle cx="235" cy="150" r="90" strokeOpacity="0.6" />
      <circle cx="165" cy="150" r="130" strokeOpacity="0.25" />
      <circle cx="235" cy="150" r="130" strokeOpacity="0.25" />
      <path d="M200 86 A 90 90 0 0 1 200 214 A 90 90 0 0 1 200 86 Z" fill={GOLD} fillOpacity="0.25" stroke={GOLD} />
    </>
  ),
  // Nutrição: sementes/pétalas em roseta.
  seeds: (
    <>
      {Array.from({ length: 12 }, (_, i) => (
        <ellipse key={i} cx="200" cy="96" rx="16" ry="54" transform={`rotate(${i * 30} 200 150)`} strokeOpacity={0.3 + (i % 3) * 0.15} />
      ))}
      <circle cx="200" cy="150" r="14" stroke={GOLD} strokeWidth="1.5" />
      <circle cx="200" cy="150" r="4" fill={GOLD} stroke="none" />
    </>
  ),
  // Longevidade: anéis de crescimento de árvore.
  rings: (
    <>
      {Array.from({ length: 9 }, (_, i) => (
        <ellipse key={i} cx={210 + i * 2} cy={156 - i} rx={18 + i * 22} ry={14 + i * 17} strokeOpacity={0.6 - i * 0.05} />
      ))}
      <ellipse cx="218" cy="152" rx="106" ry="82" stroke={GOLD} strokeWidth="1.4" />
    </>
  ),
  // Intestino e inflamação: meandro contínuo.
  meander: (
    <>
      <path
        d="M30 60 H 330 C 370 60, 370 110, 330 110 H 70 C 30 110, 30 160, 70 160 H 330 C 370 160, 370 210, 330 210 H 70 C 30 210, 30 260, 70 260 H 370"
        strokeOpacity="0.55"
        strokeWidth="1.2"
      />
      <path d="M30 60 H 330 C 370 60, 370 110, 330 110 H 200" stroke={GOLD} strokeWidth="1.5" />
      <circle cx="200" cy="110" r="4" fill={GOLD} stroke="none" />
    </>
  ),
};

export function AreaMotif({ motif, className = "" }: { motif: AreaMotifName; className?: string }) {
  return (
    <svg
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.9"
      strokeLinecap="round"
      className={className}
    >
      {motifs[motif]}
    </svg>
  );
}

/**
 * Painel de cor + grão + motivo da área. Decorativo (aria-hidden): o significado
 * (nome da área) sempre está no texto ao lado. `children` = rótulos sobrepostos.
 */
export function AreaPanel({
  theme,
  aspect = "16/10",
  className = "",
  frameClassName = "rounded-sm",
  children,
}: {
  theme: Pick<AreaTheme, "tone" | "motif">;
  /** Proporção inline; passe `null` para controlar só por classes (ex.: responsivo). */
  aspect?: string | null;
  className?: string;
  frameClassName?: string;
  children?: ReactNode;
}) {
  const ink = TONE_INK[theme.tone];
  return (
    <div
      className={`area-panel grain relative overflow-hidden ${ink.dark ? "grain-dark" : ""} ${frameClassName} ${className}`}
      style={aspect ? { aspectRatio: aspect } : undefined}
    >
      <div data-slot-art aria-hidden="true" className={`tone-${theme.tone} absolute inset-0 ${ink.text}`}>
        <AreaMotif motif={theme.motif} className="area-motif absolute inset-0 h-full w-full opacity-70" />
      </div>
      {children && <div className={`relative z-[2] h-full ${ink.text}`}>{children}</div>}
    </div>
  );
}
