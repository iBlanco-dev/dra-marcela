/**
 * Ícone do painel (canto superior esquerdo do Studio): o mesmo monograma do site
 * (components/layout/BrandMark.tsx) — círculo grafite, “M” em Instrument Serif itálico
 * e o ponto bronze.
 */
export function StudioIcon() {
  return (
    <span
      aria-hidden="true"
      style={{
        position: "relative",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: "1.75em",
        height: "1.75em",
        borderRadius: "999px",
        background: "#332f2c",
        color: "#fcfaf6",
        fontFamily: 'var(--font-instrument-serif), "Instrument Serif", Georgia, serif',
        fontStyle: "italic",
        fontSize: "1em",
        lineHeight: 1,
      }}
    >
      <span style={{ fontSize: "1.15em", transform: "translateY(0.04em)" }}>M</span>
      <span
        style={{
          position: "absolute",
          right: "-0.06em",
          bottom: "0.06em",
          width: "0.45em",
          height: "0.45em",
          borderRadius: "999px",
          background: "#685846",
          boxShadow: "0 0 0 0.09em #f1efeb",
        }}
      />
    </span>
  );
}
