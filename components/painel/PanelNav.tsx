"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ExternalLink, FileText, Home, Layers, LogOut, UserRound, Users } from "lucide-react";
import { logoutAction } from "@/app/painel/actions";
import { BrandMark } from "@/components/layout/BrandMark";

const LINKS = [
  { href: "/painel", label: "Início", icon: Home, exact: true },
  { href: "/painel/posts", label: "Posts", icon: FileText },
  { href: "/painel/areas", label: "Áreas", icon: Layers },
  { href: "/painel/usuarios", label: "Usuários", icon: Users },
];

/** Menu lateral (desktop) e barra superior com abas (celular). */
export function PanelNav({ userName }: { userName: string }) {
  const path = usePathname();
  const active = (href: string, exact?: boolean) => (exact ? path === href : path === href || path.startsWith(`${href}/`));

  const item = (l: (typeof LINKS)[number], compact = false) => {
    const on = active(l.href, l.exact);
    const Icon = l.icon;
    return (
      <Link
        key={l.href}
        href={l.href}
        aria-current={on ? "page" : undefined}
        className={
          compact
            ? `flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-sm ${on ? "bg-moss text-cream" : "text-forest/70"}`
            : `flex items-center gap-3 rounded-xl px-3 py-2.5 text-[0.95rem] transition-colors ${
                on ? "bg-moss text-cream" : "text-forest/70 hover:bg-forest/[0.05] hover:text-forest"
              }`
        }
      >
        <Icon size={compact ? 15 : 17} aria-hidden="true" />
        {l.label}
      </Link>
    );
  };

  return (
    <>
      {/* Desktop */}
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col border-r border-forest/[0.07] bg-mist/60 px-4 py-6 lg:flex">
        <Link href="/painel" className="mb-8 flex items-center gap-3 px-2">
          <BrandMark className="!h-9 !w-9" />
          <span className="leading-tight">
            <span className="block font-display text-[0.95rem] tracking-[-0.02em]">Dra. Marcela</span>
            <span className="block text-xs text-forest/50">Painel do site</span>
          </span>
        </Link>
        <nav aria-label="Painel" className="flex flex-col gap-1">
          {LINKS.map((l) => item(l))}
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="mt-3 flex items-center gap-3 rounded-xl px-3 py-2.5 text-[0.95rem] text-forest/70 hover:bg-forest/[0.05] hover:text-forest"
          >
            <ExternalLink size={17} aria-hidden="true" />
            Ver o site
          </a>
        </nav>
        <div className="mt-auto space-y-1 border-t border-forest/[0.08] pt-4">
          <Link
            href="/painel/conta"
            aria-current={active("/painel/conta") ? "page" : undefined}
            className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm ${
              active("/painel/conta") ? "bg-moss text-cream" : "text-forest/75 hover:bg-forest/[0.05]"
            }`}
          >
            <UserRound size={16} aria-hidden="true" />
            <span className="truncate">{userName}</span>
          </Link>
          <form action={logoutAction}>
            <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-forest/60 hover:bg-forest/[0.05] hover:text-forest">
              <LogOut size={16} aria-hidden="true" />
              Sair
            </button>
          </form>
        </div>
      </aside>

      {/* Celular / tablet */}
      <div className="sticky top-0 z-30 border-b border-forest/[0.07] bg-cream/90 backdrop-blur lg:hidden">
        <div className="flex items-center justify-between px-4 pt-3">
          <Link href="/painel" className="flex items-center gap-2.5">
            <BrandMark className="!h-8 !w-8" />
            <span className="font-display text-[0.95rem] tracking-[-0.02em]">Painel</span>
          </Link>
          <div className="flex items-center gap-1">
            <Link href="/painel/conta" className="rounded-full px-3 py-1.5 text-sm text-forest/70" aria-label="Minha conta">
              <UserRound size={17} />
            </Link>
            <form action={logoutAction}>
              <button className="rounded-full px-3 py-1.5 text-sm text-forest/70" aria-label="Sair">
                <LogOut size={17} />
              </button>
            </form>
          </div>
        </div>
        <nav aria-label="Painel" className="flex gap-1 overflow-x-auto px-3 py-2.5 [scrollbar-width:none]">
          {LINKS.map((l) => item(l, true))}
        </nav>
      </div>
    </>
  );
}
