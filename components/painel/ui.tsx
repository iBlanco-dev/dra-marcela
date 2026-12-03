"use client";

import { forwardRef, useEffect, useRef, useSyncExternalStore, type ButtonHTMLAttributes, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Loader2, X } from "lucide-react";

/**
 * Peças visuais do painel, na identidade do site (marfim, grafite, bronze-taupe; Geist e
 * Bricolage). Tudo em Tailwind com os tokens de app/globals.css.
 */

type Variant = "primary" | "secondary" | "ghost" | "danger" | "clay";
const VARIANTS: Record<Variant, string> = {
  primary: "bg-moss text-cream hover:bg-forest disabled:bg-moss/40",
  secondary: "bg-paper text-forest ring-1 ring-forest/15 hover:ring-forest/35 disabled:text-forest/40",
  ghost: "text-forest/75 hover:bg-forest/[0.06] hover:text-forest disabled:text-forest/30",
  danger: "text-[#9c4a3c] ring-1 ring-[#9c4a3c]/25 hover:bg-[#9c4a3c] hover:text-cream disabled:opacity-40",
  clay: "bg-clay text-cream hover:bg-[oklch(40%_0.035_70)] disabled:bg-clay/40",
};

export const Button = forwardRef<
  HTMLButtonElement,
  ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: "sm" | "md"; loading?: boolean; icon?: ReactNode }
>(function Button({ variant = "secondary", size = "md", loading, icon, className = "", children, disabled, ...rest }, ref) {
  const sz = size === "sm" ? "h-8 px-3 text-[0.8rem] gap-1.5" : "h-10 px-4 text-sm gap-2";
  return (
    <button
      ref={ref}
      type="button"
      disabled={disabled || loading}
      className={`inline-flex shrink-0 items-center justify-center rounded-full font-medium transition-colors disabled:cursor-not-allowed ${sz} ${VARIANTS[variant]} ${className}`}
      {...rest}
    >
      {loading ? <Loader2 size={size === "sm" ? 13 : 15} className="animate-spin" aria-hidden="true" /> : icon}
      {children}
    </button>
  );
});

export function IconButton({
  label,
  children,
  className = "",
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { label: string }) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      className={`grid size-8 shrink-0 place-items-center rounded-full text-forest/60 transition-colors hover:bg-forest/[0.07] hover:text-forest disabled:opacity-30 disabled:hover:bg-transparent ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

export const inputCls =
  "w-full rounded-xl bg-paper px-3.5 py-2.5 text-[0.95rem] text-forest ring-1 ring-forest/12 placeholder:text-forest/35 transition-shadow focus:outline-none focus:ring-2 focus:ring-clay/60 disabled:bg-mist disabled:text-forest/55";

export function Field({
  label,
  hint,
  counter,
  children,
  htmlFor,
}: {
  label: ReactNode;
  hint?: ReactNode;
  counter?: { value: number; max: number };
  children: ReactNode;
  htmlFor?: string;
}) {
  const over = counter && counter.value > counter.max;
  return (
    <div className="space-y-1.5">
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={htmlFor} className="text-sm font-medium text-forest">
          {label}
        </label>
        {counter && (
          <span className={`text-xs tabular-nums ${over ? "font-medium text-[#9a7330]" : "text-forest/45"}`}>
            {counter.value}/{counter.max}
          </span>
        )}
      </div>
      {children}
      {hint && <p className="text-[0.8rem] leading-relaxed text-forest/55">{hint}</p>}
    </div>
  );
}

export function Card({
  id,
  title,
  description,
  actions,
  children,
  className = "",
}: {
  id?: string;
  title?: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`scroll-mt-24 rounded-[1.5rem] bg-paper p-5 ring-1 ring-forest/[0.07] md:p-7 ${className}`}>
      {(title || actions) && (
        <header className="mb-5 flex flex-wrap items-start justify-between gap-3">
          <div>
            {title && <h2 className="font-display text-xl tracking-[-0.02em] text-forest">{title}</h2>}
            {description && <p className="mt-1 max-w-prose text-sm leading-relaxed text-forest/60">{description}</p>}
          </div>
          {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
        </header>
      )}
      {children}
    </section>
  );
}

const BADGE = {
  neutral: "bg-mist text-forest/75",
  ok: "bg-[#e6ebdf] text-[#3f4c35]",
  warn: "bg-[#f3e9d6] text-[#7a5a22]",
  draft: "bg-sage-soft text-forest/80",
  dark: "bg-moss text-cream",
} as const;

export function Badge({ tone = "neutral", children, dot }: { tone?: keyof typeof BADGE; children: ReactNode; dot?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${BADGE[tone]}`}>
      {dot && <span aria-hidden="true" className="size-1.5 rounded-full bg-current opacity-70" />}
      {children}
    </span>
  );
}

export function Toggle({
  checked,
  onChange,
  label,
  hint,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: ReactNode;
  hint?: ReactNode;
}) {
  return (
    <label className="flex cursor-pointer items-start gap-3">
      <span className="relative mt-0.5 inline-flex">
        <input type="checkbox" className="peer sr-only" checked={checked} onChange={(e) => onChange(e.target.checked)} />
        <span className="h-6 w-10 rounded-full bg-forest/15 transition-colors peer-checked:bg-moss peer-focus-visible:ring-2 peer-focus-visible:ring-clay/60" />
        <span className="absolute left-1 top-1 size-4 rounded-full bg-paper shadow transition-transform peer-checked:translate-x-4" />
      </span>
      <span>
        <span className="block text-sm font-medium text-forest">{label}</span>
        {hint && <span className="mt-0.5 block text-[0.8rem] leading-relaxed text-forest/55">{hint}</span>}
      </span>
    </label>
  );
}

/** Caixa de diálogo (modal) acessível, com <dialog> nativo. */
export function Modal({
  open,
  onClose,
  title,
  children,
  footer,
  wide,
}: {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  wide?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  // Só no navegador (portal no <body>); no servidor e na hidratação não renderiza nada.
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  if (!mounted) return null;
  return createPortal(
    <dialog
      ref={ref}
      onClose={onClose}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      className={`m-auto w-[calc(100%-2rem)] rounded-[1.5rem] bg-paper p-0 text-forest shadow-[0_40px_100px_-30px_rgba(26,24,22,0.45)] backdrop:bg-forest/35 backdrop:backdrop-blur-[2px] ${wide ? "max-w-3xl" : "max-w-lg"}`}
    >
      {open && (
        <div className="flex max-h-[85vh] flex-col">
          <header className="flex items-start justify-between gap-4 px-6 pb-2 pt-6">
            <h2 className="font-display text-xl tracking-[-0.02em]">{title}</h2>
            <IconButton label="Fechar" onClick={onClose}>
              <X size={16} />
            </IconButton>
          </header>
          <div className="overflow-y-auto px-6 py-3 text-[0.95rem] leading-relaxed text-forest/80">{children}</div>
          {footer && <footer className="flex flex-wrap justify-end gap-2 px-6 pb-6 pt-3">{footer}</footer>}
        </div>
      )}
    </dialog>,
    document.body,
  );
}

/** Mensagem curta no canto da tela. */
export function Toast({ message, tone = "ok", onDone }: { message: string | null; tone?: "ok" | "error"; onDone: () => void }) {
  useEffect(() => {
    if (!message) return;
    const t = setTimeout(onDone, tone === "error" ? 7000 : 3500);
    return () => clearTimeout(t);
  }, [message, tone, onDone]);
  if (!message) return null;
  return (
    <div
      role="status"
      className={`fixed bottom-5 left-1/2 z-50 max-w-[calc(100%-2rem)] -translate-x-1/2 rounded-full px-5 py-3 text-sm font-medium shadow-lg ${
        tone === "error" ? "bg-[#9c4a3c] text-cream" : "bg-moss text-cream"
      }`}
    >
      {message}
    </div>
  );
}

export function PageTitle({ title, description, actions }: { title: ReactNode; description?: ReactNode; actions?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="font-display text-[2rem] leading-tight tracking-[-0.035em] text-forest md:text-[2.4rem]">{title}</h1>
        {description && <p className="mt-2 max-w-2xl text-forest/60">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}
