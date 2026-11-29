import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";

type Variant = "primary" | "outline" | "light" | "ghost-light" | "clay";

/**
 * Botão-pílula com preenchimento que sobe no hover (CSS em app/motion.css).
 * `external` abre em nova aba e troca a seta por ↗.
 */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  arrow = true,
  external = false,
  className = "",
  ...rest
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  arrow?: boolean;
  external?: boolean;
  className?: string;
} & Omit<ComponentProps<"a">, "href" | "children" | "className">) {
  const cls = `btn btn-${variant} ${className}`.trim();
  const icon = arrow ? (
    external ? (
      <ArrowUpRight size={14} aria-hidden="true" />
    ) : (
      <ArrowRight size={14} aria-hidden="true" />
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
