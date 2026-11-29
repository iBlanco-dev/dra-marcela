import type { ReactNode } from "react";

/**
 * Cabeçalho padrão de seção (v2): eyebrow em `.tag` (com índice opcional em bolinha),
 * título `.display-lg` e `.lead`. Já vem com revelação ao rolar.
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
        <p data-reveal="fade" className={`tag ${dark ? "tag-dark" : ""} ${index ? "" : "tag-dot"}`}>
          {index && (
            <span
              aria-hidden="true"
              className={`-ml-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[0.68rem] tabular-nums ${
                dark ? "bg-clay text-cream" : "bg-moss text-cream"
              }`}
            >
              {index}
            </span>
          )}
          {eyebrow && <span>{eyebrow}</span>}
        </p>
      )}
      <Tag
        data-reveal
        style={{ ["--d" as string]: "80ms" }}
        className={`display-lg mt-6 text-balance ${dark ? "text-cream" : "text-forest"}`}
      >
        {title}
      </Tag>
      {lead && (
        <p
          data-reveal
          style={{ ["--d" as string]: "160ms" }}
          className={`lead mt-6 text-pretty ${center ? "mx-auto" : ""} max-w-2xl ${dark ? "text-cream/70" : ""}`}
        >
          {lead}
        </p>
      )}
    </div>
  );
}
