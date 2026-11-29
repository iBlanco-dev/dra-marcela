/**
 * Elemento-assinatura do redesign: a "curva de resposta" — uma linha fina taupe (v3) que
 * desce (estresse), encontra um ponto de virada e sobe de volta ao equilíbrio.
 * Ilustra a Responsividade Biológica™ sem prometer resultado.
 *
 * `mode="scroll"`: desenha quando entra na tela (usa data-draw + RevealObserver).
 * `mode="load"`: desenha ao carregar (hero).
 */
export function ResponseCurve({
  mode = "scroll",
  className = "",
  labels = false,
  tone = "gold",
}: {
  mode?: "scroll" | "load";
  className?: string;
  /** Mostra os rótulos Desafio · Adaptação · Recuperação · Equilíbrio. */
  labels?: boolean;
  tone?: "gold" | "light";
}) {
  const stroke = tone === "gold" ? "var(--taupe)" : "var(--taupe-claro)";
  const text = tone === "gold" ? "fill-muted-foreground" : "fill-creme/70";
  return (
    <svg
      viewBox="0 0 1200 260"
      className={`${mode === "load" ? "draw-now" : ""} ${className}`}
      data-draw={mode === "scroll" ? "" : undefined}
      aria-hidden="true"
      fill="none"
    >
      <line x1="0" y1="110" x2="1200" y2="110" stroke={stroke} strokeOpacity="0.25" strokeDasharray="2 8" />
      <path
        className="draw-path"
        style={{ ["--len" as string]: 1700 }}
        d="M0 110 C 160 110, 220 112, 300 150 S 430 232, 520 226 S 650 170, 720 120 S 860 54, 960 78 S 1100 112, 1200 108"
        stroke={stroke}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="520" cy="226" r="4" fill={stroke} className="pulse-dot" />
      <circle cx="1200" cy="108" r="3" fill={stroke} />
      {labels && (
        <g className={`${text} text-[13px] tracking-[0.2em] uppercase`} style={{ fontFamily: "var(--font-sans)" }}>
          <text x="250" y="200">Desafio</text>
          <text x="470" y="256">Adaptação</text>
          <text x="740" y="178">Recuperação</text>
          <text x="1010" y="60">Equilíbrio</text>
        </g>
      )}
    </svg>
  );
}
