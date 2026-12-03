"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, ExternalLink, Plus } from "lucide-react";
import { saveAreaAction } from "@/app/painel/actions";
import type { EditableArea } from "@/lib/painel/areas";
import { META_DESCRIPTION_MAX, SEO_TITLE_MAX } from "@/sanity/lib/text";
import { ItemControls, move } from "./ListEditors";
import { Button, Card, Field, inputCls, PageTitle, Toast, Toggle } from "./ui";

export function AreaForm({ id, slug, initial }: { id: string; slug: string; initial: EditableArea }) {
  const [data, setData] = useState(initial);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ msg: string; tone: "ok" | "error" } | null>(null);
  const update = (patch: Partial<EditableArea>) => {
    setData((d) => ({ ...d, ...patch }));
    setDirty(true);
  };

  const save = async () => {
    setSaving(true);
    const res = await saveAreaAction(id, data);
    setSaving(false);
    if (res.ok) {
      setDirty(false);
      setToast({ msg: "Área salva e publicada no site.", tone: "ok" });
    } else setToast({ msg: res.error, tone: "error" });
  };

  const seoTitle = data.seoTitle.trim() || data.title;
  const seoDesc = data.metaDescription.trim() || data.short;

  return (
    <div>
      <Link href="/painel/areas" className="mb-4 inline-flex items-center gap-1.5 text-sm text-forest/60 hover:text-forest">
        <ArrowLeft size={15} aria-hidden="true" /> Áreas
      </Link>
      <PageTitle
        title={data.title || "Área"}
        description={
          <a href={`/areas/${slug}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 hover:text-forest">
            /areas/{slug} <ExternalLink size={13} aria-hidden="true" />
          </a>
        }
        actions={
          <Button variant="primary" loading={saving} disabled={!dirty} onClick={save}>
            {dirty ? "Salvar e publicar" : "Salvo"}
          </Button>
        }
      />
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_21rem]">
        <div className="space-y-6">
          <Card>
            <div className="space-y-5">
              <Field label="Nome da área" htmlFor="a-title" hint="Usado nos menus, cards e etiquetas dos posts.">
                <input id="a-title" className={inputCls} value={data.title} onChange={(e) => update({ title: e.target.value })} />
              </Field>
              <Field label="Título da página (H1)" htmlFor="a-h1" hint="Opcional. Vazio = nome da área.">
                <input id="a-h1" className={inputCls} value={data.h1} onChange={(e) => update({ h1: e.target.value })} placeholder={data.title} />
              </Field>
              <Field label="Resumo" htmlFor="a-short" hint="Frase curta abaixo do título e nos cards da página inicial.">
                <textarea id="a-short" className={`${inputCls} min-h-20 resize-y`} value={data.short} onChange={(e) => update({ short: e.target.value })} />
              </Field>
            </div>
          </Card>
          <Card title="Texto da página" description="Um bloco por parágrafo, na ordem em que aparecem.">
            <div className="space-y-3">
              {data.paragraphs.map((p, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className="mt-2.5 grid size-7 shrink-0 place-items-center rounded-full bg-mist text-xs tabular-nums">{i + 1}</span>
                  <textarea
                    className={`${inputCls} min-h-28 resize-y`}
                    value={p}
                    onChange={(e) => update({ paragraphs: data.paragraphs.map((x, k) => (k === i ? e.target.value : x)) })}
                    aria-label={`Parágrafo ${i + 1}`}
                  />
                  <ItemControls
                    index={i}
                    total={data.paragraphs.length}
                    noun="parágrafo"
                    onMove={(d) => update({ paragraphs: move(data.paragraphs, i, d) })}
                    onRemove={() => update({ paragraphs: data.paragraphs.filter((_, k) => k !== i) })}
                  />
                </div>
              ))}
              <Button icon={<Plus size={15} />} onClick={() => update({ paragraphs: [...data.paragraphs, ""] })}>
                Adicionar parágrafo
              </Button>
            </div>
          </Card>
          <Card title="Google">
            <div className="space-y-5">
              <Field label="Título para o Google" htmlFor="a-seo" counter={{ value: seoTitle.length, max: SEO_TITLE_MAX }} hint="Opcional. Vazio = nome da área.">
                <input id="a-seo" className={inputCls} value={data.seoTitle} onChange={(e) => update({ seoTitle: e.target.value })} placeholder={data.title} />
              </Field>
              <Field label="Descrição para o Google" htmlFor="a-desc" counter={{ value: seoDesc.length, max: META_DESCRIPTION_MAX }} hint="Opcional. Vazio = resumo.">
                <textarea id="a-desc" className={`${inputCls} min-h-20 resize-y`} value={data.metaDescription} onChange={(e) => update({ metaDescription: e.target.value })} placeholder={data.short} />
              </Field>
            </div>
          </Card>
        </div>
        <aside className="space-y-4 xl:sticky xl:top-8 xl:self-start">
          <Card title="Exibição">
            <div className="space-y-5">
              <Toggle checked={data.showOnHome} onChange={(showOnHome) => update({ showOnHome })} label="Mostrar na página inicial" />
              <Field label="Ordem" htmlFor="a-order" hint="Número menor aparece primeiro.">
                <input
                  id="a-order"
                  type="number"
                  className={inputCls}
                  value={data.order ?? ""}
                  onChange={(e) => update({ order: e.target.value === "" ? null : Number(e.target.value) })}
                />
              </Field>
            </div>
          </Card>
          <p className="px-2 text-sm leading-relaxed text-forest/55">
            Ao salvar, a página da área é atualizada no site na hora. O endereço (/areas/{slug}) não muda.
          </p>
        </aside>
      </div>
      <Toast message={toast?.msg ?? null} tone={toast?.tone} onDone={() => setToast(null)} />
    </div>
  );
}
