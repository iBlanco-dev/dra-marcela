"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Menu, X } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { InstagramIcon } from "@/components/icons/InstagramIcon";
import { WhatsAppGlyph } from "@/components/layout/WhatsAppGlyph";
import { clinic, doctor, mainNav, whatsappUrl } from "@/lib/site";

type MenuState = "closed" | "open" | "closing";

const CLOSE_MS = 420;

function isActive(pathname: string, href: string) {
  // Como o TanStack Link original: ativo também em subpáginas (ex.: /artigos/<slug>).
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Header do redesign:
 * - barra dourada de progresso de leitura (CSS scroll-driven, `.scroll-progress`);
 * - fica translúcido após 8px e se esconde ao rolar para baixo / volta ao rolar para cima;
 * - menu mobile em tela cheia (Esc fecha, foco preso no diálogo, scroll do body travado).
 */
export function Header() {
  const pathname = usePathname();
  const [menu, setMenu] = useState<MenuState>("closed");
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [prevPath, setPrevPath] = useState(pathname);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);

  // Mudou de rota (inclusive voltar/avançar): fecha o menu e mostra o header.
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setMenu("closed");
    setHidden(false);
  }

  useEffect(() => {
    let lastY = window.scrollY;
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      setScrolled(y > 8);
      if (y < 96) setHidden(false);
      else if (y > lastY + 6) setHidden(true);
      else if (y < lastY - 6) setHidden(false);
      lastY = y;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    raf = requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const closeMenu = useCallback((restoreFocus = true) => {
    window.clearTimeout(closeTimer.current);
    if (prefersReducedMotion()) {
      setMenu("closed");
    } else {
      setMenu("closing");
      closeTimer.current = window.setTimeout(() => setMenu("closed"), CLOSE_MS);
    }
    if (restoreFocus) toggleRef.current?.focus();
  }, []);

  const openMenu = () => {
    window.clearTimeout(closeTimer.current);
    setMenu("open");
  };

  const isOpen = menu === "open";
  const mounted = menu !== "closed";

  // Trava o scroll do documento e move o foco para dentro do menu.
  useEffect(() => {
    if (!isOpen) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    overlayRef.current?.querySelector<HTMLElement>("[data-menu-first]")?.focus();
    return () => {
      root.style.overflow = prev;
    };
  }, [isOpen]);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  const onOverlayKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape") {
      e.preventDefault();
      closeMenu();
      return;
    }
    if (e.key !== "Tab" || !overlayRef.current) return;
    const focusables = overlayRef.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
    if (focusables.length === 0) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  const headerHidden = hidden && menu === "closed";

  return (
    <>
      {/* Progresso de leitura: fio dourado no topo da janela (sem JS; some onde não há suporte). */}
      <div aria-hidden="true" className="scroll-progress pointer-events-none fixed inset-x-0 top-0 z-[45] h-[2px] bg-gold" />

      <header
        data-hidden={headerHidden ? "true" : undefined}
        className={`site-header sticky top-0 z-40 border-b transition-[background-color,border-color,backdrop-filter,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          scrolled ? "border-border/70 bg-background/85 backdrop-blur-md" : "border-transparent bg-transparent"
        }`}
      >
        <div
          className={`container-editorial flex items-center justify-between transition-[padding] duration-500 ${
            scrolled ? "py-3.5" : "py-5"
          }`}
        >
          <Link href="/" className="group flex flex-col leading-none">
            <span className="font-serif text-2xl tracking-tight text-foreground">
              Marcela <span className="italic transition-colors duration-500 group-hover:text-cocoa">Verbena</span>
            </span>
            <span className="mt-1 eyebrow text-[0.6rem]">Médica — CRM-SP 121036</span>
          </Link>

          <nav aria-label="Principal" className="hidden lg:flex items-center gap-7">
            {mainNav.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className="nav-link link-grow text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`WhatsApp da ${clinic.name}: ${clinic.phone} (abre em nova aba)`}
              className="hidden lg:inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition-colors duration-500 hover:border-gold hover:text-cocoa"
            >
              <WhatsAppGlyph size={17} />
            </a>
            <ButtonLink href="/agendar" variant="primary" arrow={false} className="hidden md:inline-flex px-5 py-3">
              Agendar consulta
            </ButtonLink>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => (isOpen ? closeMenu() : openMenu())}
              className="lg:hidden inline-flex items-center justify-center h-10 w-10 rounded-full border border-border text-foreground"
              aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >
              <Menu size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {mounted && (
        <div
          ref={overlayRef}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          data-state={menu}
          onKeyDown={onOverlayKeyDown}
          className="menu-overlay grain grain-dark fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-graphite text-primary-foreground lg:hidden"
        >
          <div className="container-editorial relative z-[2] flex items-center justify-between py-5">
            <Link href="/" onClick={() => closeMenu(false)} className="flex flex-col leading-none">
              <span className="font-serif text-2xl tracking-tight">
                Marcela <span className="italic">Verbena</span>
              </span>
              <span className="mt-1 eyebrow text-[0.6rem] text-champagne/70">Médica — CRM-SP 121036</span>
            </Link>
            <button
              type="button"
              onClick={() => closeMenu()}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-champagne/30 text-primary-foreground"
              aria-label="Fechar menu"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Menu móvel" className="container-editorial relative z-[2] flex-1 pt-6 pb-10">
            <ol className="menu-list">
              {mainNav.map((item, i) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href} className="menu-item border-b border-champagne/10" style={{ ["--i" as string]: i }}>
                    <Link
                      href={item.href}
                      data-menu-first={i === 0 ? "" : undefined}
                      aria-current={active ? "page" : undefined}
                      onClick={() => closeMenu(false)}
                      className="group flex items-baseline gap-4 py-3.5 font-serif text-[2.1rem] leading-tight sm:text-5xl"
                    >
                      <span
                        aria-hidden="true"
                        className="w-7 shrink-0 font-sans text-[0.65rem] tracking-[0.2em] text-gold-soft tabular-nums"
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={`transition-transform duration-500 group-hover:translate-x-1.5 ${
                          active ? "italic text-gold-soft" : ""
                        }`}
                      >
                        {item.label}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ol>
            <div className="menu-item mt-10" style={{ ["--i" as string]: mainNav.length }}>
              <ButtonLink href="/agendar" variant="light" onClick={() => closeMenu(false)}>
                Agendar consulta
              </ButtonLink>
            </div>
          </nav>

          <div
            className="menu-item container-editorial relative z-[2] border-t border-champagne/15 pt-6 pb-8 text-sm text-primary-foreground/70"
            style={{ ["--i" as string]: mainNav.length + 1 }}
          >
            <p className="eyebrow text-champagne/60">{clinic.name}</p>
            <address className="mt-3 not-italic leading-relaxed">
              {clinic.address.street}
              <br />
              {clinic.address.neighborhood} — {clinic.address.city}/{clinic.address.state}
            </address>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary-foreground"
              >
                <WhatsAppGlyph size={16} />
                WhatsApp {clinic.phone}
              </a>
              <a
                href={clinic.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary-foreground"
              >
                <InstagramIcon size={15} />@{clinic.instagram}
              </a>
            </div>
            <p className="mt-5 text-xs text-primary-foreground/60">
              {doctor.name} — {doctor.jobTitle}, {doctor.crm}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
