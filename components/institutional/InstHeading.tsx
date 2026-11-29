import type { ReactNode } from "react";

/**
 * Cabeçalho de seção na linguagem Relive: "—— RÓTULO", título Playfair bold com a 2ª linha
 * em itálico (passe a 2ª linha num <em>) e texto Jost light.
 */
export function InstHeading({
  eyebrow,
  title,
  lead,
  id,
  as: Tag = "h2",
  size = "lg",
  align = "left",
  className = "",
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  lead?: ReactNode;
  id?: string;
  as?: "h2" | "h3";
  size?: "lg" | "md";
  align?: "left" | "center";
  className?: string;
}) {
  const center = align === "center";
  return (
    <div className={`${center ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      {eyebrow && (
        <p data-reveal="fade" className={`eyebrow ${center ? "eyebrow--both justify-center" : ""}`}>
          {eyebrow}
        </p>
      )}
      <Tag
        id={id}
        data-reveal
        style={{ ["--d" as string]: "80ms" }}
        className={`inst-title ${size === "md" ? "inst-title--md" : ""} ${eyebrow ? "mt-7" : ""}`}
      >
        {title}
      </Tag>
      {lead && (
        <p
          data-reveal
          style={{ ["--d" as string]: "160ms" }}
          className={`inst-body mt-6 max-w-xl text-pretty ${center ? "mx-auto" : ""}`}
        >
          {lead}
        </p>
      )}
    </div>
  );
}
