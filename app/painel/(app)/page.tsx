import Link from "next/link";
import { ArrowRight, ClipboardCheck, FilePen, FileText, Plus, Sparkles } from "lucide-react";
import { requireUser } from "@/lib/painel/auth";
import { listPosts, statsFrom } from "@/lib/painel/posts";
import { createPostAction } from "../actions";
import { PostStatusBadge, ReviewBadge } from "@/components/painel/PostBadges";

function greeting() {
  const h = Number(new Intl.DateTimeFormat("pt-BR", { hour: "numeric", hourCycle: "h23", timeZone: "America/Sao_Paulo" }).format(new Date()));
  return h >= 5 && h < 12 ? "Bom dia" : h >= 12 && h < 18 ? "Boa tarde" : "Boa noite";
}

const when = (iso: string) =>
  new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "America/Sao_Paulo" }).format(new Date(iso));

export default async function PainelHome() {
  const [user, posts] = await Promise.all([requireUser(), listPosts()]);
  const stats = statsFrom(posts);
  const recent = [...posts].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).slice(0, 6);

  const tiles = [
    { label: "Publicados", value: stats.published, href: "/painel/posts?status=published", icon: FileText },
    { label: "Aguardando revisão médica", value: stats.pendingReview, href: "/painel/posts?revisao=pendente", icon: ClipboardCheck, accent: true },
    { label: "Rascunhos", value: stats.drafts, href: "/painel/posts?status=draft", icon: FilePen },
    { label: "Alterações não publicadas", value: stats.changed, href: "/painel/posts?status=changed", icon: Sparkles },
  ];

  return (
    <>
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-forest/55">{greeting()},</p>
          <h1 className="font-display text-[2.2rem] leading-tight tracking-[-0.035em] md:text-[2.6rem]">
            {user.name.split(" ")[0]}<span className="text-clay">.</span>
          </h1>
          <p className="mt-2 text-forest/60">
            {stats.last30 > 0
              ? `${stats.last30} ${stats.last30 === 1 ? "post publicado" : "posts publicados"} nos últimos 30 dias.`
              : "Nenhum post publicado nos últimos 30 dias."}
          </p>
        </div>
        <form action={createPostAction}>
          <button className="inline-flex h-11 items-center gap-2 rounded-full bg-moss px-5 text-sm font-medium text-cream hover:bg-forest">
            <Plus size={16} aria-hidden="true" />
            Novo post
          </button>
        </form>
      </div>

      <div className="grid grid-cols-2 gap-3 md:gap-4 xl:grid-cols-4">
        {tiles.map((t) => (
          <Link
            key={t.label}
            href={t.href}
            className={`group flex flex-col justify-between gap-6 rounded-[1.5rem] p-5 ring-1 transition-shadow md:p-6 ${
              t.accent ? "bg-moss text-cream ring-transparent" : "bg-paper ring-forest/[0.07] hover:ring-forest/20"
            }`}
          >
            <t.icon size={18} aria-hidden="true" className={t.accent ? "text-clay-soft" : "text-clay"} />
            <div>
              <p className="font-display text-[2.4rem] leading-none tracking-[-0.04em] tabular-nums">{t.value}</p>
              <p className={`mt-2 text-sm ${t.accent ? "text-cream/75" : "text-forest/60"}`}>{t.label}</p>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <section className="rounded-[1.5rem] bg-paper p-5 ring-1 ring-forest/[0.07] md:p-7">
          <div className="mb-4 flex items-center justify-between gap-4">
            <h2 className="font-display text-xl tracking-[-0.02em]">Editados recentemente</h2>
            <Link href="/painel/posts" className="inline-flex items-center gap-1 text-sm text-forest/60 hover:text-forest">
              Todos os posts <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
          <ul className="divide-y divide-forest/[0.07]">
            {recent.map((p) => (
              <li key={p.id}>
                <Link href={`/painel/posts/${p.id}`} className="-mx-2 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl px-2 py-3.5 hover:bg-mist/70">
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-medium text-forest">{p.title}</span>
                    <span className="block text-xs text-forest/50">Alterado em {when(p.updatedAt)}</span>
                  </span>
                  <span className="flex gap-1.5">
                    <PostStatusBadge status={p.status} />
                    <ReviewBadge review={p.review} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <aside className="space-y-4">
          <div className="rounded-[1.5rem] bg-mist p-6">
            <h2 className="font-display text-lg tracking-[-0.02em]">Atalhos</h2>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="/painel/posts?revisao=pendente" className="flex items-center justify-between rounded-xl bg-paper px-4 py-3 hover:ring-1 hover:ring-forest/15">
                  Revisar posts pendentes <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </li>
              <li>
                <Link href="/painel/areas" className="flex items-center justify-between rounded-xl bg-paper px-4 py-3 hover:ring-1 hover:ring-forest/15">
                  Editar áreas de atuação <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </li>
              <li>
                <Link href="/painel/usuarios" className="flex items-center justify-between rounded-xl bg-paper px-4 py-3 hover:ring-1 hover:ring-forest/15">
                  Gerenciar usuários <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>
          <div className="rounded-[1.5rem] p-6 ring-1 ring-dashed ring-forest/15">
            <p className="text-sm leading-relaxed text-forest/60">
              Posts vindos da <strong className="font-medium text-forest">planilha</strong> aparecem aqui
              automaticamente, já publicados e com revisão médica pendente.
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
