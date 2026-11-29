import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";

type Variant = "primary" | "outline" | "light" | "ghost-light" | "clay";

/**
 * Botão-pílula v3 (família Relive): caixa alta espaçada, preenchimento que sobe no hover.
 * Variantes:
 * - primary: carvão preenchido (fundos claros)
 * - light: creme preenchido (fundos escuros)
 * - outline: contorno fino carvão (fundos claros; vira creme dentro de blocos escuros)
 * - ghost-light: contorno fino creme (fundos escuros)
 * - clay (legado v2): adapta ao fundo — carvão em fundo claro, creme dentro de blocos escuros
 *   (`.section-dark`, `.section-moss`, `.bg-carvao`, `[data-tone="dark"]`, `[data-hero="dark"]`).
 * `external` abre em nova aba e troca a seta por ↗. `size="sm"` = pílula compacta.
 * CSS: app/motion.css (base) + bloco "Agente Shell v3" em app/v2.css.
 */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  arrow = true,
  external = false,
  size = "md",
  className = "",
  ...rest
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  arrow?: boolean;
  external?: boolean;
  size?: "md" | "sm";
  className?: string;
} & Omit<ComponentProps<"a">, "href" | "children" | "className">) {
  const cls = `btn btn-${variant} ${size === "sm" ? "btn-sm" : ""} ${className}`.replace(/\s+/g, " ").trim();
  const icon = arrow ? (
    external ? (
      <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
    ) : (
      <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
    )
  ) : null;

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} {...rest}>
        {children}
        {icon}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
      {icon}
    </Link>
  );
}
