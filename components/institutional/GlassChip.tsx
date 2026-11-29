import type { ReactNode } from "react";

/** Pílula de vidro fosco para sobrepor fotos e painéis (claro ou escuro). */
export function GlassChip({
  children,
  dark = false,
  dot = false,
  className = "",
}: {
  children: ReactNode;
  dark?: boolean;
  dot?: boolean;
  className?: string;
}) {
  return (
    <span
      className={`${dark ? "glass-dark" : "glass text-forest"} inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium leading-none ${className}`}
    >
      {dot && <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-clay" />}
      {children}
    </span>
  );
}
