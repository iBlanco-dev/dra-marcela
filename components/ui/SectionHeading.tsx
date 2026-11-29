import type { ReactNode } from "react";

/**
 * Cabeçalho padrão de seção (v3, família Relive): rótulo "—— TEXTO" em caixa alta espaçada
 * (com índice opcional "01 ·"), título Playfair `.display-lg` (use <em> para a linha em itálico,
 * ex.: "30 dias, <em>muitos cuidados.</em>") e `.lead` em Jost light. Já vem com revelação ao rolar.
 */
export function SectionHeading({
  index,
  eyebrow,
  title,
  lead,
  as: Tag = "h2",
  align = "left",
  dark = false,
  className = "",
}: {
  index?: string;
  eyebrow?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  as?: "h1" | "h2" | "h3";
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
}) {
  const center = align === "center";
  return (
    <div className={`${center ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      {(eyebrow || index) && (
        <p
          data-reveal="fade"
          className={`eyebrow ${center ? "eyebrow--both justify-center" : ""} ${
            dark ? "text-taupe-claro" : "text-[#5e574e]"
          }`}
        >
          {index && (
            <span aria-hidden="true" className="tabular-nums">
              {index}
            </span>
          )}
          {index && eyebrow && (
            <span aria-hidden="true" className="-mx-1">
              ·
            </span>
          )}
          {eyebrow && <span>{eyebrow}</span>}
        </p>
      )}
      <Tag
        data-reveal
        style={{ ["--d" as string]: "80ms" }}
        className={`display-lg mt-7 text-balance ${dark ? "text-creme" : "text-carvao"}`}
      >
        {title}
      </Tag>
      {lead && (
        <p
          data-reveal
          style={{ ["--d" as string]: "160ms" }}
          className={`lead mt-6 text-pretty ${center ? "mx-auto" : ""} max-w-2xl ${dark ? "text-creme/70" : ""}`}
        >
          {lead}
        </p>
      )}
    </div>
  );
}
