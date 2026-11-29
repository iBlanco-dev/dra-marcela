import type { ReactNode } from "react";

/**
 * Cabeçalho padrão de seção: índice numérico opcional + eyebrow com fio dourado + título + lead.
 * Já vem com revelação ao rolar.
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
          className={`eyebrow flex items-center gap-3 ${center ? "justify-center" : ""} ${dark ? "text-champagne/70" : ""}`}
        >
          {index && <span className={dark ? "text-gold-soft" : "text-gold"}>{index}</span>}
          <span aria-hidden="true" className={`h-px w-8 ${dark ? "bg-champagne/40" : "bg-gold/60"}`} />
          {eyebrow}
        </p>
      )}
      <Tag
        data-reveal
        style={{ ["--d" as string]: "80ms" }}
        className="mt-5 font-serif text-3xl md:text-5xl leading-[1.08] text-balance"
      >
        {title}
      </Tag>
      {lead && (
        <p
          data-reveal
          style={{ ["--d" as string]: "160ms" }}
          className={`mt-6 text-lg leading-relaxed text-pretty ${dark ? "text-primary-foreground/70" : "text-muted-foreground"}`}
        >
          {lead}
        </p>
      )}
    </div>
  );
}
