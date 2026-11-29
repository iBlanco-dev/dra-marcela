import type { CSSProperties, ReactNode } from "react";

/**
 * Card no padrão do catálogo Relive (ref. relive-black-2-cards.jpg): foto opcional no topo,
 * rótulo caixa-alta + tag em pílula contornada, título Playfair bold, texto Jost light,
 * caixas internas (`InnerBox`) e ação no rodapé (ex.: botão carvão largo).
 */
export function ReliveCard({
  label,
  tag,
  title,
  titleAs: Title = "h3",
  children,
  photo,
  boxes,
  footer,
  className = "",
  style,
}: {
  label?: ReactNode;
  tag?: ReactNode;
  title: ReactNode;
  titleAs?: "h2" | "h3";
  children?: ReactNode;
  photo?: ReactNode;
  boxes?: ReactNode;
  footer?: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <article className={`inst-card h-full ${className}`} style={style}>
      {photo && <div className="inst-card__photo">{photo}</div>}
      <div className="flex flex-1 flex-col p-6 md:p-7">
        {(label || tag) && (
          <div className="flex flex-wrap items-center justify-between gap-3">
            {label ? <span className="inst-label">{label}</span> : <span />}
            {tag && <span className="inst-tag">{tag}</span>}
          </div>
        )}
        <Title className={`inst-card-title ${label || tag ? "mt-5" : ""}`}>{title}</Title>
        {children && <div className="inst-body mt-3 text-[0.98rem] leading-relaxed">{children}</div>}
        {boxes && <div className="mt-6 space-y-2.5">{boxes}</div>}
        {footer && <div className="mt-auto pt-6">{footer}</div>}
      </div>
    </article>
  );
}

/** Caixa interna do card: contornada (padrão) ou preenchida em linho. */
export function InnerBox({
  label,
  children,
  fill = false,
  className = "",
}: {
  label: ReactNode;
  children: ReactNode;
  fill?: boolean;
  className?: string;
}) {
  return (
    <div className={`inst-box ${fill ? "inst-box--fill" : ""} ${className}`}>
      <p className="inst-label !text-[0.6rem]">{label}</p>
      <div className="mt-1.5 text-[0.95rem] leading-snug text-carvao-2">{children}</div>
    </div>
  );
}
