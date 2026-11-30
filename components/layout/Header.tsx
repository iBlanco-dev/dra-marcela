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
 * Header v2 — pílula de vidro flutuante, centralizada e destacada do topo.
 * - O wrapper é `sticky` e transparente (ocupa o espaço da barra; a pílula flutua sobre o conteúdo ao rolar).
 * - Vidro legível sobre fundos claros e escuros; fica um pouco mais opaco após rolar.
 * - Ao rolar, a pílula se abre numa barra de largura total, fixa no topo (sempre visível).
 * - Menu mobile em tela cheia verde-floresta (Esc fecha, foco preso, scroll travado).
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

  // Navegação nova (clique em link): abre a página no topo. O scroll automático do Next mirava o
  // primeiro elemento da página (o breadcrumb, que fica sob o header flutuante) e a página abria
  // ~80px rolada — header já "cheio" e breadcrumb escondido. Voltar/avançar (popstate) mantém a
  // restauração do navegador; links com âncora (#) seguem para a âncora.
  const popNav = useRef(false);
  useEffect(() => {
    const onPop = () => {
      popNav.current = true;
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  const firstPath = useRef(true);
  useEffect(() => {
    if (firstPath.current) {
      firstPath.current = false;
      return;
    }
    if (popNav.current) {
      popNav.current = false;
      return;
    }
    if (window.location.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      // Ao rolar, a pílula se expande para uma barra de largura total (CSS em app/v2.css).
      setScrolled(y > 24);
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
      {/* Progresso de leitura: fio terracota no topo da janela (sem JS; some onde não há suporte). */}
      <div aria-hidden="true" className="scroll-progress pointer-events-none fixed inset-x-0 top-0 z-[45] h-[3px] bg-clay" />

      <header
        data-hidden={headerHidden ? "true" : undefined}
        data-scrolled={scrolled ? "true" : undefined}
        className="site-header pointer-events-none sticky top-0 z-40 px-3 pt-3 md:px-5 md:pt-4"
      >
        <div className="site-pill glass pointer-events-auto mx-auto flex max-w-[1240px] items-center justify-between gap-3 rounded-full py-2 pl-3 pr-2 md:pl-4">
          <Link href="/" className="group flex items-center gap-2.5 rounded-full pr-2">
            <BrandMark />
            <span className="flex flex-col leading-none">
              <span className="font-display text-[1.08rem] font-medium tracking-[-0.035em] text-forest md:text-[1.2rem]">
                Marcela Verbena
              </span>
              <span className="mt-1 text-[0.75rem] font-medium text-muted-foreground">Médica · CRM-SP 121036</span>
            </span>
          </Link>

          <nav aria-label="Principal" className="hidden xl:block">
            <ul className="flex items-center gap-0.5">
              {mainNav.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className="nav-pill block rounded-full px-3.5 py-2 text-[0.9rem] font-medium text-forest/75 transition-colors duration-300 hover:text-forest"
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-1.5">
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`WhatsApp da ${clinic.name}: ${clinic.phone} (abre em nova aba)`}
              className="hidden h-11 w-11 items-center justify-center rounded-full bg-forest/[0.06] text-forest transition-colors duration-300 hover:bg-forest hover:text-cream sm:inline-flex"
            >
              <WhatsAppGlyph size={18} />
            </a>
            <ButtonLink href="/agendar" variant="clay" arrow={false} className="shell-cta hidden md:inline-flex">
              Agendar consulta
            </ButtonLink>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => (isOpen ? closeMenu() : openMenu())}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-forest pl-4 pr-3.5 text-sm font-medium text-cream xl:hidden"
              aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >
              <span aria-hidden="true" className="hidden sm:inline">
                Menu
              </span>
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
          className="menu-overlay section-dark fixed inset-0 z-[60] flex flex-col overflow-y-auto overflow-x-hidden xl:hidden"
        >
          <div aria-hidden="true" className="orb orb-clay -right-24 -top-24 h-80 w-80 opacity-40" />
          <div aria-hidden="true" className="orb orb-sage -bottom-32 -left-24 h-96 w-96 opacity-30" />

          <div className="relative z-[2] px-3 pt-3 md:px-5 md:pt-4">
            <div className="glass-dark mx-auto flex max-w-[1240px] items-center justify-between rounded-full py-2 pl-3 pr-2 md:pl-4">
              <Link href="/" onClick={() => closeMenu(false)} className="flex items-center gap-2.5">
                <BrandMark tone="light" />
                <span className="flex flex-col leading-none">
                  <span className="font-display text-[1.08rem] font-medium tracking-[-0.035em] md:text-[1.2rem]">
                    Marcela Verbena
                  </span>
                  <span className="mt-1 text-[0.75rem] font-medium text-cream/70">Médica · CRM-SP 121036</span>
                </span>
              </Link>
              <button
                type="button"
                onClick={() => closeMenu()}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-cream pl-4 pr-3.5 text-sm font-medium text-forest"
                aria-label="Fechar menu"
              >
                <span aria-hidden="true" className="hidden sm:inline">
                  Fechar
                </span>
                <X size={18} aria-hidden="true" />
              </button>
            </div>
          </div>

          <nav aria-label="Menu móvel" className="container-editorial relative z-[2] flex-1 pt-10 pb-10 md:pt-14">
            <ol className="menu-list">
              {mainNav.map((item, i) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href} className="menu-item" style={{ ["--i" as string]: i }}>
                    <Link
                      href={item.href}
                      data-menu-first={i === 0 ? "" : undefined}
                      aria-current={active ? "page" : undefined}
                      onClick={() => closeMenu(false)}
                      className="menu-link group flex items-center justify-between gap-4 py-1.5 font-display text-[clamp(2.4rem,9.5vw,4.75rem)] font-medium leading-[1.02] tracking-[-0.05em]"
                    >
                      <span className="transition-transform duration-500 group-hover:translate-x-2">{item.label}</span>
                      <span
                        aria-hidden="true"
                        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-cream/10 text-cream opacity-0 transition-all duration-500 group-hover:-rotate-45 group-hover:bg-clay group-hover:opacity-100 group-focus-visible:opacity-100"
                      >
                        <ArrowUpRight size={18} className="rotate-45" />
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ol>
            <div className="menu-item mt-10 flex flex-wrap gap-3" style={{ ["--i" as string]: mainNav.length }}>
              <ButtonLink href="/agendar" variant="clay" onClick={() => closeMenu(false)}>
                Agendar consulta
              </ButtonLink>
              <ButtonLink href={whatsappUrl()} variant="ghost-light" external>
                Conversar no WhatsApp
              </ButtonLink>
            </div>
          </nav>

          <div
            className="menu-item container-editorial relative z-[2] pb-6"
            style={{ ["--i" as string]: mainNav.length + 1 }}
          >
            <div className="glass-dark grid gap-6 rounded-[1.75rem] p-6 text-sm text-cream/75 sm:grid-cols-2 md:p-8">
              <div>
                <p className="tag tag-dark tag-dot">{clinic.name}</p>
                <address className="mt-4 not-italic leading-relaxed">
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
                  className="inline-flex items-center gap-2 text-cream"
                >
                  <WhatsAppGlyph size={16} />
                  WhatsApp {clinic.phone}
                </a>
                <a
                  href={clinic.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-cream"
                >
                  <InstagramIcon size={15} />@{clinic.instagram}
                </a>
                <p className="text-xs text-cream/60">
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
