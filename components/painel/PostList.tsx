"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ChevronRight, Search } from "lucide-react";
import type { PostRow } from "@/lib/painel/posts";
import { PostStatusBadge, ReviewBadge } from "./PostBadges";
import { inputCls } from "./ui";

const fold = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

const date = (iso: string | null) => {
  if (!iso) return "—";
  const [y, m, d] = iso.slice(0, 10).split("-");
  return `${d}/${m}/${y}`;
};

type Filters = { status: string; review: string; area: string; q: string };

export function PostList({ posts, areas, initial }: { posts: PostRow[]; areas: { id: string; title: string }[]; initial: Filters }) {
  const [f, setF] = useState<Filters>(initial);
  const [sort, setSort] = useState<"recent" | "site" | "title">("recent");
  const set = (k: keyof Filters) => (v: string) => {
    setF((prev) => {
      const next = { ...prev, [k]: v };
      // Mantém os filtros no endereço (voltar do editor preserva a lista).
      const qs = new URLSearchParams(
        Object.entries({ status: next.status, revisao: next.review, area: next.area, q: next.q }).filter(([, val]) => val),
      ).toString();
      window.history.replaceState(null, "", qs ? `?${qs}` : window.location.pathname);
      return next;
    });
  };

  const rows = useMemo(() => {
    const q = fold(f.q.trim());
    const out = posts.filter(
      (p) =>
        (!f.status || p.status === f.status || (f.status === "published" && p.status === "changed")) &&
        (!f.review || p.review === f.review) &&
        (!f.area || (f.area === "none" ? !p.areaId : p.areaId === f.area)) &&
        (!q || fold(`${p.title} ${p.slug}`).includes(q)),
    );
    return out.sort((a, b) =>
      sort === "title"
        ? a.title.localeCompare(b.title, "pt-BR")
        : sort === "site"
          ? (a.order ?? 1e9) - (b.order ?? 1e9)
          : b.updatedAt.localeCompare(a.updatedAt),
    );
  }, [posts, f, sort]);

  const select = "h-10 rounded-full bg-paper pl-4 pr-9 text-sm text-forest ring-1 ring-forest/12 focus:outline-none focus:ring-2 focus:ring-clay/60";

  return (
    <div>
      <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search size={16} aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-forest/40" />
          <input
            type="search"
            value={f.q}
            onChange={(e) => set("q")(e.target.value)}
            placeholder="Buscar por título ou endereço"
            aria-label="Buscar posts"
            className={`${inputCls} rounded-full pl-10`}
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <select aria-label="Situação" className={select} value={f.status} onChange={(e) => set("status")(e.target.value)}>
            <option value="">Todas as situações</option>
            <option value="published">Publicados</option>
            <option value="changed">Com alterações não publicadas</option>
            <option value="draft">Rascunhos</option>
          </select>
          <select aria-label="Revisão médica" className={select} value={f.review} onChange={(e) => set("review")(e.target.value)}>
            <option value="">Qualquer revisão</option>
            <option value="pendente">Revisão pendente</option>
            <option value="revisado">Revisados</option>
          </select>
          <select aria-label="Área" className={`${select} max-w-[14rem]`} value={f.area} onChange={(e) => set("area")(e.target.value)}>
            <option value="">Todas as áreas</option>
            {areas.map((a) => (
              <option key={a.id} value={a.id}>
                {a.title}
              </option>
            ))}
            <option value="none">Sem área</option>
          </select>
          <select aria-label="Ordenar" className={select} value={sort} onChange={(e) => setSort(e.target.value as typeof sort)}>
            <option value="recent">Editados recentemente</option>
            <option value="site">Ordem do site</option>
            <option value="title">Título (A–Z)</option>
          </select>
        </div>
      </div>

      <p className="mb-3 text-sm text-forest/50">
        {rows.length} {rows.length === 1 ? "post" : "posts"}
      </p>

      {rows.length === 0 ? (
        <div className="rounded-[1.5rem] bg-paper p-10 text-center text-forest/55 ring-1 ring-forest/[0.07]">
          Nenhum post encontrado com esses filtros.
        </div>
      ) : (
        <ul className="overflow-hidden rounded-[1.5rem] bg-paper ring-1 ring-forest/[0.07]">
          {rows.map((p) => (
            <li key={p.id} className="border-b border-forest/[0.06] last:border-0">
              <Link href={`/painel/posts/${p.id}`} className="group flex items-center gap-4 px-5 py-4 hover:bg-mist/60 md:px-6">
                <span className="min-w-0 flex-1">
                  <span className="block font-medium leading-snug text-forest group-hover:underline group-hover:decoration-forest/30 group-hover:underline-offset-4">
                    {p.title}
                  </span>
                  <span className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-forest/50">
                    {p.areaTitle && <span>{p.areaTitle}</span>}
                    <span>Publicado em {date(p.datePublished)}</span>
                    {p.slug && <span className="hidden truncate md:inline">/artigos/{p.slug}</span>}
                  </span>
                </span>
                <span className="hidden flex-wrap justify-end gap-1.5 sm:flex">
                  <PostStatusBadge status={p.status} />
                  <ReviewBadge review={p.review} />
                </span>
                <ChevronRight size={16} aria-hidden="true" className="shrink-0 text-forest/30" />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
