/**
 * Assinatura da marca v3 (família Relive): "Marcela *Verbena*" em Playfair Display — romano forte +
 * itálico, como "Relive *Med Clinic.*" — com a linha "Médica · CRM-SP 121036" em caixa alta espaçada.
 * É texto real (serve como nome do link no header/rodapé).
 * - tone "dark": texto carvão (fundos claros) · "light": texto creme (fundos escuros)
 * - size "sm" (header) | "lg" (rodapé)
 * - caption: mostra a linha do CRM (padrão: true)
 */
export function BrandMark({
  tone = "dark",
  size = "sm",
  caption = true,
  className = "",
}: {
  tone?: "dark" | "light";
  size?: "sm" | "lg";
  caption?: boolean;
  className?: string;
}) {
  const light = tone === "light";
  return (
    <span className={`inline-flex flex-col leading-none ${className}`}>
      <span
        className={`font-display font-semibold tracking-[-0.01em] ${
          size === "lg" ? "text-[2rem] md:text-[2.4rem]" : "text-[1.3rem] md:text-[1.45rem]"
        } ${light ? "text-creme" : "text-carvao"}`}
      >
        Marcela <em className="font-accent font-normal">Verbena</em>
      </span>
      {caption && (
        <span
          className={`mt-1.5 font-sans text-[0.6rem] font-medium uppercase tracking-[0.28em] ${
            light ? "text-taupe-claro" : "text-[#5e574e]"
          }`}
        >
          Médica · CRM-SP 121036
        </span>
      )}
    </span>
  );
}
