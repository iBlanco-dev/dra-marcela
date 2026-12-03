"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  Check as CheckIcon,
  ClipboardPaste,
  Eye,
  ExternalLink,
  ImagePlus,
  Lock,
  Monitor,
  MoreHorizontal,
  Plus,
  Smartphone,
  Sparkles,
  X,
} from "lucide-react";
import {
  deletePostAction,
  discardDraftAction,
  publishPostAction,
  saveDraftAction,
  unpublishPostAction,
  uploadImageAction,
} from "@/app/painel/actions";
import { emptyTopic, assetUrl, toCheckDoc, type EditableArticle, type Topic } from "@/lib/painel/article-model";
import type { PostForEdit } from "@/lib/painel/posts";
import { parseContent } from "@/lib/publishing/markdown";
import { dataset, projectId } from "@/lib/sanity/env";
import { articleChecks, isQuickAnswer, type Check } from "@/sanity/lib/articleChecks";
import { todayISO } from "@/sanity/lib/dates";
import { slugify } from "@/sanity/lib/slugify";
import { META_DESCRIPTION_MAX, SEO_TITLE_MAX } from "@/sanity/lib/text";
import { Checklist } from "./Checklist";
import { prepareImage } from "./image-upload";
import { FaqEditor, ItemControls, move, RefsEditor } from "./ListEditors";
import { Badge, Button, Card, Field, inputCls, Modal, Toast, Toggle } from "./ui";

/**
 * O editor de texto (Portable Text Editor) só funciona no navegador: carregado sem SSR, com um
 * espaço reservado do mesmo tamanho enquanto carrega.
 */
const RichTextEditor = dynamic(() => import("./RichTextEditor").then((m) => m.RichTextEditor), {
  ssr: false,
  loading: () => <div aria-hidden="true" className="h-[9.75rem] animate-pulse rounded-xl bg-paper ring-1 ring-forest/12" />,
});

type SaveState = "saved" | "dirty" | "saving" | "error" | "conflict";

/** Textos do checklist adaptados para o painel (o original fala das abas do Studio). */
const PANEL_HINTS: Record<string, string> = {
  slug: "Preencha o Endereço (é gerado a partir do título).",
  "seo-title": `Acima de ${SEO_TITLE_MAX} o Google corta. Preencha “Título para o Google” em Google e redes sociais.`,
  "seo-desc": `Acima de ${META_DESCRIPTION_MAX} o Google corta. Preencha “Descrição para o Google” em Google e redes sociais.`,
  noindex: "“Esconder do Google” está ativado em Google e redes sociais.",
};

const SECTIONS = [
  ["principal", "Principal"],
  ["topicos", "Tópicos"],
  ["perguntas", "Perguntas"],
  ["referencias", "Referências"],
  ["organizacao", "Organização"],
  ["revisao", "Revisão médica"],
  ["google", "Google"],
] as const;

const time = (iso: string) =>
  new Intl.DateTimeFormat("pt-BR", { hour: "2-digit", minute: "2-digit", timeZone: "America/Sao_Paulo" }).format(new Date(iso));

export function PostEditor({
  post,
  areas,
  siteUrl,
}: {
  post: PostForEdit;
  areas: { id: string; title: string }[];
  siteUrl: string;
}) {
  const [data, setData] = useState<EditableArticle>(post.data);
  const [saveState, setSaveState] = useState<SaveState>("saved");
  const [savedAt, setSavedAt] = useState<string | null>(post.updatedAt);
  const [hasPublished, setHasPublished] = useState(post.hasPublished);
  const [hasDraft, setHasDraft] = useState(post.hasDraft);
  const [slugTouched, setSlugTouched] = useState(Boolean(post.data.slug));
  const [toTop, setToTop] = useState(false);
  const [busy, setBusy] = useState<null | "publish" | "unpublish" | "discard" | "delete">(null);
  const [toast, setToast] = useState<{ msg: string; tone: "ok" | "error" } | null>(null);
  const [publishErrors, setPublishErrors] = useState<string[] | null>(null);
  const [confirm, setConfirm] = useState<null | "unpublish" | "discard" | "delete">(null);
  const [pasteOpen, setPasteOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [preview, setPreview] = useState<null | "desktop" | "mobile">(null);
  const [previewKey, setPreviewKey] = useState(0);

  // Refs para o salvamento automático (sem closures velhas).
  const dataRef = useRef(data);
  const revRef = useRef<string | null>(post.draftRev);
  const dirtyRef = useRef(false);
  const savingRef = useRef<Promise<boolean> | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const blockedRef = useRef(false);

  const notify = useCallback((msg: string, tone: "ok" | "error" = "ok") => setToast({ msg, tone }), []);

  const save = useCallback(async (): Promise<boolean> => {
    if (blockedRef.current) return false;
    if (savingRef.current) {
      await savingRef.current;
      if (!dirtyRef.current) return true;
    }
    if (!dirtyRef.current) return true;
    dirtyRef.current = false;
    setSaveState("saving");
    const run = (async () => {
      const res = await saveDraftAction(post.id, dataRef.current, revRef.current);
      if (res.ok) {
        revRef.current = res.rev;
        setSavedAt(res.updatedAt);
        setHasDraft(true);
        setPreviewKey((k) => k + 1);
        setSaveState(dirtyRef.current ? "dirty" : "saved");
        return true;
      }
      dirtyRef.current = true;
      if ("conflict" in res && res.conflict) {
        blockedRef.current = true;
        setSaveState("conflict");
      } else {
        setSaveState("error");
      }
      notify(res.error, "error");
      return false;
    })();
    savingRef.current = run;
    try {
      return await run;
    } finally {
      savingRef.current = null;
    }
  }, [post.id, notify]);

  const update = useCallback(
    (patch: Partial<EditableArticle> | ((d: EditableArticle) => EditableArticle)) => {
      setData((prev) => {
        const next = typeof patch === "function" ? patch(prev) : { ...prev, ...patch };
        dataRef.current = next;
        return next;
      });
      dirtyRef.current = true;
      if (!blockedRef.current) setSaveState("dirty");
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => void save(), 1500);
    },
    [save],
  );

  // Aviso ao sair com alterações não salvas.
  useEffect(() => {
    const onLeave = (e: BeforeUnloadEvent) => {
      if (dirtyRef.current || savingRef.current) e.preventDefault();
    };
    window.addEventListener("beforeunload", onLeave);
    return () => window.removeEventListener("beforeunload", onLeave);
  }, []);

  const flush = async () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    return save();
  };

  const checks: Check[] = useMemo(
    () =>
      articleChecks(toCheckDoc(data)).map((c) => (PANEL_HINTS[c.id] && c.hint ? { ...c, hint: PANEL_HINTS[c.id] } : c)),
    [data],
  );
  const errorCount = checks.filter((c) => c.level === "error").length;

  const setTitle = (title: string) =>
    update((d) => ({ ...d, title, slug: hasPublished || slugTouched ? d.slug : slugify(title) }));

  const setTopic = (i: number, patch: Partial<Topic>) =>
    update((d) => ({ ...d, sections: d.sections.map((t, k) => (k === i ? { ...t, ...patch } : t)) }));

  // ------------------------------------------------------------------ ações
  const publish = async () => {
    setBusy("publish");
    setPublishErrors(null);
    try {
      if (!(await flush())) return;
      const res = await publishPostAction(post.id, { toTop });
      if (!res.ok) {
        setPublishErrors(res.errors);
        return;
      }
      revRef.current = null;
      setHasPublished(true);
      setHasDraft(false);
      setToTop(false);
      if (res.slug) {
        dataRef.current = { ...dataRef.current, slug: res.slug };
        setData(dataRef.current);
      }
      dirtyRef.current = false;
      if (timerRef.current) clearTimeout(timerRef.current);
      setSaveState("saved");
      notify(hasPublished ? "Alterações publicadas no site." : "Post publicado no site!");
    } finally {
      setBusy(null);
    }
  };

  const runConfirmed = async () => {
    const what = confirm;
    setConfirm(null);
    if (!what) return;
    setBusy(what);
    try {
      if (what === "delete") {
        blockedRef.current = true;
        dirtyRef.current = false;
        const res = await deletePostAction(post.id);
        if (res && !res.ok) {
          blockedRef.current = false;
          notify(res.error, "error");
        }
        return;
      }
      if (what === "unpublish") {
        await flush();
        const res = await unpublishPostAction(post.id);
        if (!res.ok) return notify(res.error, "error");
        setHasPublished(false);
        setHasDraft(true);
        window.location.reload();
        return;
      }
      if (what === "discard") {
        blockedRef.current = true;
        dirtyRef.current = false;
        const res = await discardDraftAction(post.id);
        if (!res.ok) {
          blockedRef.current = false;
          return notify(res.error, "error");
        }
        window.location.reload();
      }
    } finally {
      setBusy(null);
    }
  };

  const openPreview = async (mode: "desktop" | "mobile") => {
    await flush();
    setPreview(mode);
  };

  const status = !hasPublished ? "draft" : hasDraft ? "changed" : "published";
  const liveUrl = hasPublished && post.publishedSlug ? `/artigos/${post.publishedSlug}` : null;
  const slugLocked = hasPublished;

  return (
    <div className="pb-10">
      {/* Barra superior */}
      <div className="sticky top-[6.9rem] z-20 -mx-4 mb-6 border-b border-forest/[0.07] bg-cream/90 px-4 py-3 backdrop-blur md:-mx-8 md:px-8 lg:top-0 lg:-mx-12 lg:px-12">
        <div className="mx-auto flex max-w-[78rem] flex-wrap items-center gap-3">
          <Link href="/painel/posts" className="inline-flex items-center gap-1.5 text-sm text-forest/60 hover:text-forest">
            <ArrowLeft size={15} aria-hidden="true" /> Posts
          </Link>
          <span className="hidden min-w-0 flex-1 truncate font-medium md:block">{data.title || "Sem título"}</span>
          <span className="ml-auto flex items-center gap-2 md:ml-0">
            <SaveIndicator state={saveState} savedAt={savedAt} />
            <Button size="sm" icon={<Eye size={14} />} onClick={() => openPreview("desktop")}>
              Prévia
            </Button>
            <Button size="sm" variant="primary" loading={busy === "publish"} disabled={errorCount > 0 || saveState === "conflict" || (hasPublished && !hasDraft && saveState === "saved")} onClick={publish}>
              {hasPublished ? "Publicar alterações" : "Publicar"}
            </Button>
          </span>
        </div>
      </div>

      {saveState === "conflict" && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-[1.25rem] bg-[#f6e4df] px-5 py-4 text-sm text-[#7d3a2e]">
          Este post foi alterado em outra aba ou por outra pessoa. Para não sobrescrever, o salvamento foi pausado.
          <Button size="sm" onClick={() => window.location.reload()}>
            Recarregar
          </Button>
        </div>
      )}

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_21rem]">
        <div className="min-w-0 space-y-6">
          <nav aria-label="Seções do post" className="-mx-1 flex gap-1 overflow-x-auto pb-1 [scrollbar-width:none]">
            {SECTIONS.map(([id, label]) => (
              <a key={id} href={`#${id}`} className="shrink-0 rounded-full px-3 py-1.5 text-sm text-forest/60 hover:bg-paper hover:text-forest">
                {label}
              </a>
            ))}
          </nav>

          {/* Principal */}
          <Card id="principal">
            <div className="space-y-5">
              <Field label="Título" htmlFor="title" counter={{ value: data.title.length, max: 90 }}>
                <input
                  id="title"
                  className={`${inputCls} font-display text-xl tracking-[-0.02em]`}
                  value={data.title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Título do post"
                />
              </Field>
              <Field
                label="Endereço"
                htmlFor="slug"
                hint={
                  slugLocked
                    ? "Travado depois de publicado: mudar o endereço quebraria os links e a posição no Google."
                    : "Gerado a partir do título. Curto, sem acentos, com hífens."
                }
              >
                <div className={`flex items-center overflow-hidden rounded-xl ring-1 ring-forest/12 focus-within:ring-2 focus-within:ring-clay/60 ${slugLocked ? "bg-mist" : "bg-paper"}`}>
                  <span className="shrink-0 pl-3.5 text-sm text-forest/45">/artigos/</span>
                  <input
                    id="slug"
                    className="w-full bg-transparent px-1 py-2.5 text-[0.95rem] text-forest focus:outline-none disabled:text-forest/60"
                    value={data.slug}
                    disabled={slugLocked}
                    onChange={(e) => {
                      setSlugTouched(true);
                      update({ slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]+/g, "-") });
                    }}
                    onBlur={() => update((d) => ({ ...d, slug: slugify(d.slug) }))}
                  />
                  {slugLocked && <Lock size={14} className="mr-3.5 shrink-0 text-forest/40" aria-label="Travado" />}
                </div>
              </Field>
              <Field
                label="Resumo"
                htmlFor="excerpt"
                counter={{ value: data.excerpt.length, max: 220 }}
                hint="1 a 2 frases. Aparece abaixo do título, nos cards do blog e (se não houver descrição própria) no Google."
              >
                <textarea id="excerpt" className={`${inputCls} min-h-24 resize-y`} value={data.excerpt} onChange={(e) => update({ excerpt: e.target.value })} />
              </Field>
            </div>
          </Card>

          {/* Tópicos */}
          <Card
            id="topicos"
            title="Tópicos"
            description="Cada tópico vira um subtítulo do artigo e um item do sumário. Comece com “Resposta rápida”: um resumo de 2–4 frases que aparece em destaque."
            actions={
              <Button size="sm" icon={<ClipboardPaste size={14} />} onClick={() => setPasteOpen(true)}>
                Colar texto pronto
              </Button>
            }
          >
            <div className="space-y-5">
              {data.sections.map((t, i) => (
                <div key={t._key} className={`rounded-[1.25rem] p-4 ring-1 md:p-5 ${isQuickAnswer(t.heading) && i === 0 ? "bg-sage-soft/50 ring-clay/25" : "bg-mist/60 ring-forest/[0.05]"}`}>
                  <div className="mb-3 flex items-center gap-2">
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-paper text-xs tabular-nums text-forest/70">{i + 1}</span>
                    <input
                      className={`${inputCls} font-medium`}
                      value={t.heading}
                      onChange={(e) => setTopic(i, { heading: e.target.value })}
                      placeholder="Título do tópico"
                      aria-label={`Título do tópico ${i + 1}`}
                    />
                    <ItemControls
                      index={i}
                      total={data.sections.length}
                      noun="tópico"
                      onMove={(d) => update((cur) => ({ ...cur, sections: move(cur.sections, i, d) }))}
                      onRemove={() => {
                        const hasText = t.heading.trim() || t.content.some((b) => b._type === "image" || b.children.some((c) => c.text.trim()));
                        if (hasText && !window.confirm(`Remover o tópico “${t.heading || i + 1}” e todo o texto dele?`)) return;
                        update((cur) => ({ ...cur, sections: cur.sections.filter((_, k) => k !== i) }));
                      }}
                    />
                  </div>
                  <RichTextEditor
                    value={t.content}
                    label={`Texto do tópico ${i + 1}`}
                    onChange={(content) => setTopic(i, { content })}
                    onError={(m) => notify(m, "error")}
                  />
                </div>
              ))}
              <Button icon={<Plus size={15} />} onClick={() => update((d) => ({ ...d, sections: [...d.sections, emptyTopic()] }))}>
                Adicionar tópico
              </Button>
            </div>
          </Card>

          <Card id="perguntas" title="Perguntas frequentes" description="Aparecem no fim do artigo e também no Google (dados estruturados de FAQ).">
            <FaqEditor value={data.faq} onChange={(faq) => update({ faq })} />
          </Card>

          <Card id="referencias" title="Referências científicas" description="Fontes do conteúdo. Com link, viram clicáveis no artigo.">
            <RefsEditor value={data.references} onChange={(references) => update({ references })} />
          </Card>

          <Card id="organizacao" title="Organização">
            <div className="space-y-5">
              <Field label="Área de atuação" htmlFor="area" hint="O post aparece na página dessa área e ganha as cores dela.">
                <select id="area" className={inputCls} value={data.areaId} onChange={(e) => update({ areaId: e.target.value })}>
                  <option value="">Sem área</option>
                  {areas.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.title}
                    </option>
                  ))}
                </select>
              </Field>
              {hasPublished ? (
                <Toggle checked={toTop} onChange={setToTop} label="Levar para o topo da lista ao publicar" hint="O post passa a ser o primeiro em /artigos." />
              ) : (
                <p className="text-sm text-forest/55">Posts novos entram no topo da lista de artigos ao serem publicados.</p>
              )}
            </div>
          </Card>

          <Card id="revisao" title="Revisão médica e datas" description="Enquanto pendente, o artigo mostra “Conteúdo em revisão editorial e médica.” e não exibe datas (nem as informa ao Google).">
            <div className="space-y-5">
              <div role="radiogroup" aria-label="Revisão médica" className="inline-flex rounded-full bg-mist p-1">
                {(["pendente", "revisado"] as const).map((v) => (
                  <button
                    key={v}
                    type="button"
                    role="radio"
                    aria-checked={data.medicalReviewStatus === v}
                    onClick={() =>
                      update((d) => ({
                        ...d,
                        medicalReviewStatus: v,
                        medicalReviewDate: v === "revisado" && !d.medicalReviewDate ? todayISO() : d.medicalReviewDate,
                      }))
                    }
                    className={`rounded-full px-4 py-2 text-sm transition-colors ${data.medicalReviewStatus === v ? "bg-moss text-cream" : "text-forest/65 hover:text-forest"}`}
                  >
                    {v === "pendente" ? "Revisão pendente" : "Revisado pela médica"}
                  </button>
                ))}
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                {data.medicalReviewStatus === "revisado" && (
                  <Field label="Data da revisão" htmlFor="reviewDate">
                    <input id="reviewDate" type="date" className={inputCls} value={data.medicalReviewDate} onChange={(e) => update({ medicalReviewDate: e.target.value })} />
                  </Field>
                )}
                <Field label="Data de publicação" htmlFor="pubDate" hint="Vazia = data de hoje, ao publicar.">
                  <input id="pubDate" type="date" className={inputCls} value={data.datePublished} onChange={(e) => update({ datePublished: e.target.value })} />
                </Field>
              </div>
              <Field
                label="Condição médica (opcional)"
                htmlFor="condition"
                hint="Nome da condição tratada no artigo (ex.: “Menopausa”). Ajuda o Google a entender o tema."
              >
                <input id="condition" className={inputCls} value={data.medicalConditionName} onChange={(e) => update({ medicalConditionName: e.target.value })} />
              </Field>
            </div>
          </Card>

          <Card id="google" title="Google e redes sociais">
            <SeoFields data={data} update={update} siteUrl={siteUrl} notify={notify} />
          </Card>
        </div>

        {/* Lateral */}
        <aside className="space-y-4 xl:sticky xl:top-20 xl:self-start">
          <div className="rounded-[1.5rem] bg-paper p-5 ring-1 ring-forest/[0.07]">
            <div className="flex items-center justify-between gap-3">
              {status === "published" ? (
                <Badge tone="ok" dot>Publicado</Badge>
              ) : status === "changed" ? (
                <Badge tone="warn" dot>Alterações não publicadas</Badge>
              ) : (
                <Badge tone="draft" dot>Rascunho</Badge>
              )}
              <div className="relative">
                <Button size="sm" variant="ghost" aria-label="Mais ações" icon={<MoreHorizontal size={16} />} onClick={() => setMoreOpen((v) => !v)} />
                {moreOpen && (
                  <div className="absolute right-0 top-9 z-30 w-56 rounded-2xl bg-paper p-1.5 shadow-[0_20px_50px_-20px_rgba(26,24,22,0.4)] ring-1 ring-forest/10" onMouseLeave={() => setMoreOpen(false)}>
                    {hasPublished && hasDraft && (
                      <MenuItem onClick={() => (setMoreOpen(false), setConfirm("discard"))}>Descartar alterações</MenuItem>
                    )}
                    {hasPublished && <MenuItem onClick={() => (setMoreOpen(false), setConfirm("unpublish"))}>Tirar do site</MenuItem>}
                    <MenuItem danger onClick={() => (setMoreOpen(false), setConfirm("delete"))}>
                      Excluir post
                    </MenuItem>
                  </div>
                )}
              </div>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-forest/60">
              {status === "published"
                ? "O que está aqui é o que está no site."
                : status === "changed"
                  ? "Você tem alterações salvas que ainda não estão no site. Publique para atualizar."
                  : "Este post ainda não está no site. Suas alterações são salvas automaticamente."}
            </p>
            <div className="mt-4 grid gap-2">
              <Button variant="primary" loading={busy === "publish"} disabled={errorCount > 0 || saveState === "conflict" || status === "published"} onClick={publish}>
                {status === "published" ? "Publicado" : hasPublished ? "Publicar alterações" : "Publicar no site"}
              </Button>
              <div className="grid grid-cols-2 gap-2">
                <Button size="sm" icon={<Monitor size={14} />} onClick={() => openPreview("desktop")}>
                  Prévia
                </Button>
                <Button size="sm" icon={<Smartphone size={14} />} onClick={() => openPreview("mobile")}>
                  Celular
                </Button>
              </div>
              {liveUrl && (
                <a href={liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-1.5 py-1 text-sm text-forest/60 hover:text-forest">
                  Ver no site <ExternalLink size={13} aria-hidden="true" />
                </a>
              )}
            </div>
            {publishErrors && (
              <div className="mt-4 rounded-xl bg-[#f6e4df] p-3.5 text-sm text-[#7d3a2e]">
                <p className="font-medium">Não foi possível publicar:</p>
                <ul className="mt-1.5 list-disc space-y-1 pl-5">
                  {publishErrors.map((e) => (
                    <li key={e}>{e}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="rounded-[1.5rem] bg-paper p-5 ring-1 ring-forest/[0.07]">
            <h2 className="mb-2 font-display text-lg tracking-[-0.02em]">Checklist</h2>
            <Checklist checks={checks} />
          </div>
        </aside>
      </div>

      {/* Prévia */}
      {preview && (
        <div className="fixed inset-0 z-50 flex flex-col bg-forest/40 backdrop-blur-[2px]" role="dialog" aria-label="Prévia do post">
          <div className="flex items-center gap-2 bg-paper px-4 py-2.5 shadow">
            <span className="mr-auto text-sm font-medium">Prévia — exatamente como ficará no site</span>
            <div className="inline-flex rounded-full bg-mist p-1">
              <button type="button" onClick={() => setPreview("desktop")} className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm ${preview === "desktop" ? "bg-moss text-cream" : "text-forest/65"}`}>
                <Monitor size={14} /> Computador
              </button>
              <button type="button" onClick={() => setPreview("mobile")} className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm ${preview === "mobile" ? "bg-moss text-cream" : "text-forest/65"}`}>
                <Smartphone size={14} /> Celular
              </button>
            </div>
            <Button size="sm" variant="ghost" icon={<X size={16} />} onClick={() => setPreview(null)}>
              Fechar
            </Button>
          </div>
          <div className="flex flex-1 justify-center overflow-hidden p-3 md:p-5">
            <iframe
              key={previewKey}
              title="Prévia do post"
              src={`/painel/previa/${post.id}?v=${previewKey}`}
              className={`h-full rounded-2xl bg-cream shadow-2xl transition-[width] duration-300 ${preview === "mobile" ? "w-[390px] max-w-full" : "w-full"}`}
            />
          </div>
        </div>
      )}

      <PasteModal
        open={pasteOpen}
        onClose={() => setPasteOpen(false)}
        hasContent={data.sections.some((t) => t.content.some((b) => b._type === "image" || ("children" in b && b.children.some((c) => c.text.trim())))) || data.faq.length > 0 || data.references.length > 0}
        onApply={(parsed, mode) => {
          update((d) =>
            mode === "replace"
              ? { ...d, sections: parsed.sections as Topic[], faq: parsed.faq.length ? parsed.faq : d.faq, references: parsed.references.length ? parsed.references.map((r) => ({ ...r, url: r.url ?? "" })) : d.references }
              : {
                  ...d,
                  sections: [...d.sections, ...(parsed.sections as Topic[])],
                  faq: [...d.faq, ...parsed.faq],
                  references: [...d.references, ...parsed.references.map((r) => ({ ...r, url: r.url ?? "" }))],
                },
          );
          setPasteOpen(false);
          notify(`Texto aplicado: ${parsed.sections.length} tópicos, ${parsed.faq.length} perguntas, ${parsed.references.length} referências.`);
        }}
      />

      <Modal
        open={confirm !== null}
        onClose={() => setConfirm(null)}
        title={confirm === "delete" ? "Excluir este post?" : confirm === "unpublish" ? "Tirar do site?" : "Descartar alterações?"}
        footer={
          <>
            <Button variant="ghost" onClick={() => setConfirm(null)}>
              Cancelar
            </Button>
            <Button variant={confirm === "delete" ? "danger" : "primary"} loading={busy !== null} onClick={runConfirmed}>
              {confirm === "delete" ? "Excluir definitivamente" : confirm === "unpublish" ? "Tirar do site" : "Descartar"}
            </Button>
          </>
        }
      >
        {confirm === "delete" && (
          <p>
            O post será apagado {hasPublished ? "e sairá do site. O link deixará de funcionar e, com o tempo, sairá do Google." : "."} Isso não pode ser desfeito.
          </p>
        )}
        {confirm === "unpublish" && (
          <p>O post deixa de aparecer no site (o link passa a dar “página não encontrada”), mas continua aqui como rascunho para publicar de novo quando quiser.</p>
        )}
        {confirm === "discard" && <p>As alterações não publicadas serão perdidas e o post volta a ficar igual ao que está no site.</p>}
      </Modal>

      <Toast message={toast?.msg ?? null} tone={toast?.tone} onDone={() => setToast(null)} />
    </div>
  );
}

function MenuItem({ children, onClick, danger }: { children: React.ReactNode; onClick: () => void; danger?: boolean }) {
  return (
    <button type="button" onClick={onClick} className={`block w-full rounded-xl px-3 py-2 text-left text-sm hover:bg-mist ${danger ? "text-[#9c4a3c]" : "text-forest"}`}>
      {children}
    </button>
  );
}

function SaveIndicator({ state, savedAt }: { state: SaveState; savedAt: string | null }) {
  const text =
    state === "saving"
      ? "Salvando…"
      : state === "dirty"
        ? "Alterações não salvas"
        : state === "error"
          ? "Erro ao salvar — tentaremos de novo"
          : state === "conflict"
            ? "Salvamento pausado"
            : savedAt
              ? `Salvo às ${time(savedAt)}`
              : "Salvo";
  return (
    <span aria-live="polite" className={`hidden items-center gap-1.5 text-xs sm:inline-flex ${state === "error" || state === "conflict" ? "text-[#9c4a3c]" : "text-forest/50"}`}>
      {state === "saved" && <CheckIcon size={13} aria-hidden="true" />}
      {text}
    </span>
  );
}

function SeoFields({
  data,
  update,
  siteUrl,
  notify,
}: {
  data: EditableArticle;
  update: (p: Partial<EditableArticle>) => void;
  siteUrl: string;
  notify: (m: string, t?: "ok" | "error") => void;
}) {
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const effectiveTitle = data.seoTitle.trim() || `${data.title.trim() || "Título do post"} | Dra. Marcela Verbena`;
  const effectiveDesc = data.metaDescription.trim() || data.excerpt.trim() || "Descrição do post.";
  const host = siteUrl.replace(/^https?:\/\//, "");
  const og = data.ogImage ? assetUrl(data.ogImage.assetId, projectId, dataset, 600) : null;

  const onFile = async (file?: File) => {
    if (!file) return;
    setUploading(true);
    try {
      const form = new FormData();
      form.set("file", await prepareImage(file));
      const res = await uploadImageAction(form);
      if (!res.ok) throw new Error(res.error);
      update({ ogImage: { assetId: res.assetId, alt: data.ogImage?.alt ?? "" } });
    } catch (err) {
      notify(err instanceof Error ? err.message : "Não foi possível enviar a imagem.", "error");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl bg-mist/70 p-4">
        <p className="mb-2 flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.12em] text-forest/45">
          <Sparkles size={12} aria-hidden="true" /> Como aparece no Google
        </p>
        <p className="truncate text-xs text-forest/55">
          {host} › artigos › {data.slug || "endereco"}
        </p>
        <p className="mt-0.5 line-clamp-1 text-lg leading-snug text-[#1a4fb4]">{effectiveTitle}</p>
        <p className="mt-0.5 line-clamp-2 text-sm leading-relaxed text-forest/70">{effectiveDesc}</p>
      </div>
      <Field
        label="Título para o Google"
        htmlFor="seoTitle"
        counter={{ value: effectiveTitle.length, max: SEO_TITLE_MAX }}
        hint="Opcional. Vazio = título do post + “| Dra. Marcela Verbena”."
      >
        <input id="seoTitle" className={inputCls} value={data.seoTitle} onChange={(e) => update({ seoTitle: e.target.value })} placeholder={effectiveTitle} />
      </Field>
      <Field
        label="Descrição para o Google"
        htmlFor="metaDesc"
        counter={{ value: effectiveDesc.length, max: META_DESCRIPTION_MAX }}
        hint="Opcional. Vazio = resumo do post."
      >
        <textarea id="metaDesc" className={`${inputCls} min-h-20 resize-y`} value={data.metaDescription} onChange={(e) => update({ metaDescription: e.target.value })} placeholder={data.excerpt} />
      </Field>
      <Field label="Imagem de compartilhamento" hint="Aparece quando o link é enviado no WhatsApp, Instagram etc. Ideal: 1200 × 630 px. Vazia = imagem padrão do site.">
        <div className="flex flex-wrap items-start gap-4">
          {og ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={og} alt="" className="aspect-[1200/630] w-56 rounded-xl bg-mist object-cover ring-1 ring-forest/10" />
          ) : (
            <div className="grid aspect-[1200/630] w-56 place-items-center rounded-xl bg-mist text-xs text-forest/45 ring-1 ring-dashed ring-forest/15">Sem imagem</div>
          )}
          <div className="flex flex-col gap-2">
            <Button size="sm" icon={<ImagePlus size={14} />} loading={uploading} onClick={() => fileRef.current?.click()}>
              {og ? "Trocar imagem" : "Enviar imagem"}
            </Button>
            {og && (
              <Button size="sm" variant="ghost" onClick={() => update({ ogImage: null })}>
                Remover
              </Button>
            )}
            <input ref={fileRef} type="file" accept="image/*" hidden onChange={(e) => onFile(e.target.files?.[0])} />
          </div>
        </div>
        {data.ogImage && (
          <input
            className={`${inputCls} mt-3`}
            value={data.ogImage.alt}
            onChange={(e) => update({ ogImage: { ...data.ogImage!, alt: e.target.value } })}
            placeholder="Texto alternativo da imagem (o que aparece nela)"
            aria-label="Texto alternativo da imagem de compartilhamento"
          />
        )}
      </Field>
      <Toggle
        checked={data.noindex}
        onChange={(noindex) => update({ noindex })}
        label="Esconder do Google"
        hint="Ative só se este post NÃO deve aparecer no Google. Normalmente fica desligado."
      />
    </div>
  );
}

function PasteModal({
  open,
  onClose,
  onApply,
  hasContent,
}: {
  open: boolean;
  onClose: () => void;
  onApply: (parsed: ReturnType<typeof parseContent>, mode: "replace" | "append") => void;
  hasContent: boolean;
}) {
  const [text, setText] = useState("");
  const parsed = useMemo(() => (text.trim() ? parseContent(text) : null), [text]);
  const ok = parsed && parsed.errors.length === 0;
  return (
    <Modal
      open={open}
      onClose={onClose}
      wide
      title="Colar texto pronto"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Cancelar
          </Button>
          {hasContent && (
            <Button disabled={!ok} onClick={() => parsed && onApply(parsed, "append")}>
              Adicionar ao final
            </Button>
          )}
          <Button variant="primary" disabled={!ok} onClick={() => parsed && onApply(parsed, "replace")}>
            {hasContent ? "Substituir os tópicos" : "Aplicar"}
          </Button>
        </>
      }
    >
      <p className="mb-3 text-sm">
        Cole o texto no mesmo formato da planilha: <code className="rounded bg-mist px-1">## Título do tópico</code> antes de cada parte,
        <code className="mx-1 rounded bg-mist px-1">## Perguntas frequentes</code> com cada pergunta em
        <code className="mx-1 rounded bg-mist px-1">### Pergunta?</code> e <code className="rounded bg-mist px-1">## Referências</code> com uma por linha.
      </p>
      <textarea
        className={`${inputCls} min-h-64 resize-y font-mono text-[0.82rem]`}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={"## Resposta rápida\nTexto…\n\n## Outro tópico\nTexto…\n\n## Perguntas frequentes\n### Pergunta?\nResposta.\n\n## Referências\n1. Autor. Título. Revista. 2020. https://doi.org/…"}
        aria-label="Texto pronto"
      />
      {parsed && (
        <div className={`mt-3 rounded-xl p-3.5 text-sm ${ok ? "bg-[#e6ebdf] text-[#3f4c35]" : "bg-[#f6e4df] text-[#7d3a2e]"}`}>
          <p className="font-medium">
            Encontrado: {parsed.sections.length} tópicos, {parsed.faq.length} perguntas, {parsed.references.length} referências.
          </p>
          {[...parsed.errors, ...parsed.warnings].length > 0 && (
            <ul className="mt-1.5 list-disc space-y-0.5 pl-5">
              {[...parsed.errors, ...parsed.warnings].map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          )}
        </div>
      )}
    </Modal>
  );
}
