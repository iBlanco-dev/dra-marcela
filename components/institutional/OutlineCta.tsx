import type { ReactNode } from "react";

/**
 * Caixa contornada fina com título em itálico Playfair, texto e ação à direita
 * (ref. "Não encontrou a oportunidade que deseja?" em relive-black-3-unidades.jpg).
 */
export function OutlineCta({
  title,
  titleAs: Title = "h2",
  children,
  action,
  className = "",
}: {
  title: ReactNode;
  titleAs?: "h2" | "h3";
  children?: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      data-reveal
      className={`inst-outline grid gap-8 px-6 py-9 md:grid-cols-[1fr_auto] md:items-center md:gap-12 md:px-12 md:py-12 ${className}`}
    >
      <div>
        <Title className="inst-italic text-balance text-[clamp(1.7rem,3vw,2.6rem)] leading-[1.1] text-carvao">{title}</Title>
        {children && <div className="inst-body mt-4 max-w-2xl text-pretty">{children}</div>}
      </div>
      {action && <div className="flex flex-wrap gap-3">{action}</div>}
    </div>
  );
}
