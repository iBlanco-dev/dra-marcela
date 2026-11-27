"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { mainNav } from "@/lib/site";

/** Réplica do header original: fica translúcido após 8px de scroll e tem menu mobile. */
export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors ${
        scrolled ? "bg-background/85 backdrop-blur border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="container-editorial flex items-center justify-between py-5">
        <Link href="/" onClick={() => setOpen(false)} className="group flex flex-col leading-none">
          <span className="font-serif text-2xl tracking-tight text-foreground">
            Marcela <span className="italic">Verbena</span>
          </span>
          <span className="mt-1 eyebrow text-[0.6rem]">Médica — CRM-SP 121036</span>
        </Link>
        <nav aria-label="Principal" className="hidden lg:flex items-center gap-7">
          {mainNav.map((item) => {
            // Como o TanStack Link original: ativo também em subpáginas (ex.: /artigos/<slug>).
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`text-sm text-muted-foreground hover:text-foreground transition-colors${
                  active ? " text-foreground gold-underline" : ""
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-3">
          <Link
            href="/agendar"
            className="hidden md:inline-flex items-center rounded-full border border-graphite bg-graphite px-5 py-2.5 text-xs uppercase tracking-widest text-primary-foreground hover:bg-cocoa transition-colors"
          >
            Agendar consulta
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-full border border-border text-foreground"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>
      {open && (
        <div id="mobile-menu" className="lg:hidden border-t border-border bg-background">
          <nav aria-label="Menu móvel" className="container-editorial flex flex-col py-4">
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-3 text-sm text-foreground border-b border-border/60 last:border-0"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/agendar"
              onClick={() => setOpen(false)}
              className="mt-4 inline-flex justify-center rounded-full bg-graphite px-5 py-3 text-xs uppercase tracking-widest text-primary-foreground"
            >
              Agendar consulta
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
