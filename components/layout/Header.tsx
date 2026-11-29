"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { InstagramIcon } from "@/components/icons/InstagramIcon";
import { BrandMark } from "@/components/layout/BrandMark";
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
 * Header v3 (família Relive — como black.reliveclinic.com.br):
 * - Barra de largura total, sempre carvão, `sticky`. Sobre heroes escuros vira uma faixa contínua com o
 *   hero; sobre páginas claras é a barra escura do site da clínica. Mesmo visual em todo o site.
 * - Marca "Marcela *Verbena*" (Playfair romano + itálico) + "Médica · CRM-SP 121036" em caixa alta.
 * - Links em Jost caixa alta espaçada; botão "Agendar" em pílula creme preenchida.
 * - Esconde ao rolar para baixo / volta ao rolar para cima (ou ao receber foco).
 * - Menu mobile em tela cheia carvão, links em Playfair (Esc fecha, foco preso, scroll travado).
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
      if (y < 120) setHidden(false);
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
      {/* Progresso de leitura: fio taupe no topo da janela (sem JS; some onde não há suporte). */}
      <div
        aria-hidden="true"
        className="scroll-progress pointer-events-none fixed inset-x-0 top-0 z-[45] h-[2px] bg-taupe-claro"
      />

      <header
        data-hidden={headerHidden ? "true" : undefined}
        data-scrolled={scrolled ? "true" : undefined}
        className="site-header sticky top-0 z-40 text-creme"
      >
        <div className="container-editorial flex h-[4.5rem] items-center justify-between gap-6 md:h-20">
          <Link href="/" className="shrink-0 rounded-sm">
            <BrandMark tone="light" />
          </Link>

          <nav aria-label="Principal" className="hidden xl:block">
            <ul className="flex items-center gap-6 2xl:gap-9">
              {mainNav.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className="nav-link block py-2 text-[0.69rem] font-medium uppercase tracking-[0.22em] text-creme/75 transition-colors duration-300 hover:text-creme"
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`WhatsApp da ${clinic.name}: ${clinic.phone} (abre em nova aba)`}
              className="hidden h-10 w-10 items-center justify-center rounded-full border border-creme/25 text-creme/85 transition-colors duration-300 hover:border-creme hover:bg-creme hover:text-carvao sm:inline-flex"
            >
              <WhatsAppGlyph size={17} />
            </a>
            <ButtonLink href="/agendar" variant="light" arrow={false} className="shell-cta hidden md:inline-flex">
              Agendar
            </ButtonLink>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => (isOpen ? closeMenu() : openMenu())}
              className="inline-flex h-10 items-center gap-2.5 rounded-full border border-creme/25 pl-4 pr-3.5 text-[0.68rem] font-medium uppercase tracking-[0.22em] text-creme transition-colors duration-300 hover:border-creme xl:hidden"
              aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >
              <span aria-hidden="true" className="hidden sm:inline">
                Menu
              </span>
              <Menu size={17} strokeWidth={1.5} aria-hidden="true" />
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
          className="menu-overlay dark-vignette grain grain-dark fixed inset-0 z-[60] flex flex-col overflow-y-auto overflow-x-hidden bg-carvao text-creme xl:hidden"
        >
          <div className="relative z-[2] border-b border-creme/10">
            <div className="container-editorial flex h-[4.5rem] items-center justify-between gap-6 md:h-20">
              <Link href="/" onClick={() => closeMenu(false)} className="rounded-sm">
                <BrandMark tone="light" />
              </Link>
              <button
                type="button"
                onClick={() => closeMenu()}
                className="inline-flex h-10 items-center gap-2.5 rounded-full bg-creme pl-4 pr-3.5 text-[0.68rem] font-medium uppercase tracking-[0.22em] text-carvao"
                aria-label="Fechar menu"
              >
                <span aria-hidden="true" className="hidden sm:inline">
                  Fechar
                </span>
                <X size={17} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>
          </div>

          <nav aria-label="Menu móvel" className="container-editorial relative z-[2] flex-1 pt-10 pb-10 md:pt-14">
            <ol className="menu-list border-t border-creme/10">
              {mainNav.map((item, i) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href} className="menu-item border-b border-creme/10" style={{ ["--i" as string]: i }}>
                    <Link
                      href={item.href}
                      data-menu-first={i === 0 ? "" : undefined}
                      aria-current={active ? "page" : undefined}
                      onClick={() => closeMenu(false)}
                      className="menu-link group flex items-center gap-5 py-3.5 font-display text-[clamp(1.85rem,7.5vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.01em]"
                    >
                      <span
                        aria-hidden="true"
                        className="w-7 shrink-0 font-sans text-[0.66rem] font-medium tracking-[0.2em] text-taupe-claro tabular-nums"
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="menu-link__label transition-transform duration-500 group-hover:translate-x-2">
                        {item.label}
                      </span>
                      <ArrowUpRight
                        size={22}
                        strokeWidth={1.25}
                        aria-hidden="true"
                        className="ml-auto shrink-0 text-taupe-claro opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
                      />
                    </Link>
                  </li>
                );
              })}
            </ol>
            <div className="menu-item mt-10 flex flex-wrap gap-3" style={{ ["--i" as string]: mainNav.length }}>
              <ButtonLink href="/agendar" variant="light" onClick={() => closeMenu(false)}>
                Agendar consulta
              </ButtonLink>
              <ButtonLink href={whatsappUrl()} variant="ghost-light" external>
                Conversar no WhatsApp
              </ButtonLink>
            </div>
          </nav>

          <div
            className="menu-item container-editorial relative z-[2] pb-8"
            style={{ ["--i" as string]: mainNav.length + 1 }}
          >
            <div className="grid gap-6 border-t border-creme/10 pt-7 text-sm text-creme/75 sm:grid-cols-2">
              <div>
                <p className="text-[0.66rem] font-medium uppercase tracking-[0.26em] text-taupe-claro">{clinic.name}</p>
                <address className="mt-3 not-italic leading-relaxed">
                  {clinic.address.street}
                  <br />
                  {clinic.address.neighborhood} — {clinic.address.city}/{clinic.address.state}
                </address>
              </div>
              <div className="flex flex-col gap-3 sm:items-end sm:text-right">
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-creme"
                >
                  <WhatsAppGlyph size={16} />
                  WhatsApp {clinic.phone}
                </a>
                <a
                  href={clinic.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-creme"
                >
                  <InstagramIcon size={15} />@{clinic.instagram}
                </a>
                <p className="text-xs text-creme/60">
                  {doctor.name} — {doctor.jobTitle}, {doctor.crm}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
