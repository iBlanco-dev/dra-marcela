"use client";

import {
  defineAnnotation,
  defineBlockObject,
  defineDecorator,
  defineSchema,
  defineTextBlock,
  EditorProvider,
  PortableTextEditable,
  useEditor,
  useEditorSelector,
  type PortableTextBlock,
} from "@portabletext/editor";
import { EventListenerPlugin, NodePlugin } from "@portabletext/editor/plugins";
import * as selectors from "@portabletext/editor/selectors";
import { useRef, useState, type ReactNode } from "react";
import { Bold, Heading3, ImagePlus, Italic, Link2, Link2Off, List, ListOrdered, Pencil, Quote, Trash2 } from "lucide-react";
import { uploadImageAction } from "@/app/painel/actions";
import { assetUrl, type ContentBlock, type ImageBlock } from "@/lib/painel/article-model";
import { dataset, projectId } from "@/lib/sanity/env";
import { Button, Field, inputCls, Modal } from "./ui";
import { prepareImage } from "./image-upload";

/**
 * Editor do texto de um tópico. Mesmo formato do site (Portable Text): parágrafos, subtítulo
 * menor (H3), citação, listas, negrito, itálico, links e imagens com texto alternativo.
 * Colar de Word/Google Docs mantém a formatação compatível.
 */

const schemaDefinition = defineSchema({
  decorators: [{ name: "strong" }, { name: "em" }],
  styles: [{ name: "normal" }, { name: "h3" }, { name: "blockquote" }],
  lists: [{ name: "bullet" }, { name: "number" }],
  annotations: [{ name: "link", fields: [{ name: "href", type: "string" }] }],
  inlineObjects: [],
  blockObjects: [
    {
      name: "image",
      fields: [
        { name: "asset", type: "object" },
        { name: "alt", type: "string" },
        { name: "caption", type: "string" },
      ],
    },
  ],
});

const textBlock = defineTextBlock({
  type: "block",
  render: (props) => {
    const { node, attributes, children } = props;
    if (node.listItem) {
      return (
        <div {...attributes} data-list={node.listItem} className="pte-li relative py-0.5 pl-7">
          {children}
        </div>
      );
    }
    if (node.style === "h3") {
      return (
        <h3 {...attributes} className="mt-4 mb-1 font-display text-lg tracking-[-0.02em] text-forest">
          {children}
        </h3>
      );
    }
    if (node.style === "blockquote") {
      return (
        <blockquote {...attributes} className="my-2 border-l-2 border-clay/60 pl-4 italic text-forest/80">
          {children}
        </blockquote>
      );
    }
    return (
      <p {...attributes} className="my-2 leading-relaxed">
        {children}
      </p>
    );
  },
});

const strong = defineDecorator({ type: "strong", render: ({ children }) => <strong className="font-semibold">{children}</strong> });
const em = defineDecorator({ type: "em", render: ({ children }) => <em>{children}</em> });
const link = defineAnnotation({
  type: "link",
  render: ({ children, annotation }) => (
    <span title={String(annotation.href ?? "")} className="text-forest underline decoration-clay/70 underline-offset-[3px]">
      {children}
    </span>
  ),
});

const imageObject = defineBlockObject({
  type: "image",
  render: (props) => <ImageNode {...props} />,
});

const nodes = [textBlock, strong, em, link, imageObject];

function ImageNode(props: Parameters<NonNullable<Parameters<typeof defineBlockObject>[0]["render"]>>[0]) {
  const editor = useEditor();
  const [editing, setEditing] = useState(false);
  const node = props.node as unknown as ImageBlock;
  const url = node.asset?._ref ? assetUrl(node.asset._ref, projectId, dataset, 900) : null;
  return (
    <div {...props.attributes} className="my-3">
      {props.children}
      <figure
        contentEditable={false}
        className={`relative overflow-hidden rounded-xl bg-mist ring-1 ${props.selected ? "ring-2 ring-clay" : "ring-forest/10"}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {url && <img src={url} alt={node.alt ?? ""} className="max-h-80 w-full object-contain" />}
        <figcaption className="flex items-center gap-3 border-t border-forest/[0.07] bg-paper px-3 py-2 text-xs">
          <span className={`min-w-0 flex-1 truncate ${node.alt ? "text-forest/70" : "font-medium text-[#9c4a3c]"}`}>
            {node.alt ? `Texto alternativo: ${node.alt}` : "Falta o texto alternativo (obrigatório)"}
          </span>
          <button type="button" onClick={() => setEditing(true)} className="inline-flex items-center gap-1 text-forest/70 hover:text-forest">
            <Pencil size={13} /> Editar
          </button>
          <button
            type="button"
            onClick={() => editor.send({ type: "delete.block", at: props.path })}
            className="inline-flex items-center gap-1 text-[#9c4a3c] hover:underline"
          >
            <Trash2 size={13} /> Remover
          </button>
        </figcaption>
      </figure>
      <ImageDetailsModal
        open={editing}
        initial={{ alt: node.alt ?? "", caption: node.caption ?? "" }}
        onClose={() => setEditing(false)}
        onSave={(v) => {
          editor.send({ type: "block.set", at: props.path, props: { alt: v.alt, caption: v.caption } });
          setEditing(false);
        }}
      />
    </div>
  );
}

function ImageDetailsModal({
  open,
  initial,
  onClose,
  onSave,
  previewUrl,
}: {
  open: boolean;
  initial: { alt: string; caption: string };
  onClose: () => void;
  onSave: (v: { alt: string; caption: string }) => void;
  previewUrl?: string | null;
}) {
  const [alt, setAlt] = useState(initial.alt);
  const [caption, setCaption] = useState(initial.caption);
  const [prevOpen, setPrevOpen] = useState(open);
  if (open !== prevOpen) {
    setPrevOpen(open);
    if (open) {
      setAlt(initial.alt);
      setCaption(initial.caption);
    }
  }
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Detalhes da imagem"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Cancelar
          </Button>
          <Button variant="primary" disabled={!alt.trim()} onClick={() => onSave({ alt: alt.trim(), caption: caption.trim() })}>
            Salvar
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {previewUrl && <img src={previewUrl} alt="" className="max-h-48 w-full rounded-xl bg-mist object-contain" />}
        <Field
          label="Texto alternativo"
          htmlFor="img-alt"
          hint="Descreva o que aparece na imagem para quem não pode vê-la (e para o Google). Ex.: “Prato com legumes, arroz integral e peixe grelhado”."
        >
          <input id="img-alt" className={inputCls} value={alt} onChange={(e) => setAlt(e.target.value)} autoFocus />
        </Field>
        <Field label="Legenda (opcional)" htmlFor="img-caption" hint="Texto pequeno exibido abaixo da imagem.">
          <input id="img-caption" className={inputCls} value={caption} onChange={(e) => setCaption(e.target.value)} />
        </Field>
      </div>
    </Modal>
  );
}

function ToolButton({ label, active, onClick, children }: { label: string; active?: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={active}
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      className={`grid size-8 place-items-center rounded-lg transition-colors ${
        active ? "bg-moss text-cream" : "text-forest/65 hover:bg-forest/[0.07] hover:text-forest"
      }`}
    >
      {children}
    </button>
  );
}

function Toolbar({ onError }: { onError: (msg: string) => void }) {
  const editor = useEditor();
  const bold = useEditorSelector(editor, selectors.isActiveDecorator("strong"));
  const italic = useEditorSelector(editor, selectors.isActiveDecorator("em"));
  const h3 = useEditorSelector(editor, selectors.isActiveStyle("h3"));
  const quote = useEditorSelector(editor, selectors.isActiveStyle("blockquote"));
  const bullet = useEditorSelector(editor, selectors.isActiveListItem("bullet"));
  const number = useEditorSelector(editor, selectors.isActiveListItem("number"));
  const hasLink = useEditorSelector(editor, selectors.isActiveAnnotation("link"));
  const [linkOpen, setLinkOpen] = useState(false);
  const [href, setHref] = useState("");
  const [uploading, setUploading] = useState(false);
  const [pending, setPending] = useState<{ assetId: string; url: string } | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const focus = () => editor.send({ type: "focus" });

  const applyLink = () => {
    let url = href.trim();
    if (!url) return;
    if (!/^(https?:|mailto:|tel:|\/)/.test(url)) url = `https://${url}`;
    editor.send({ type: "annotation.add", annotation: { name: "link", value: { href: url } } });
    setLinkOpen(false);
    setHref("");
    focus();
  };

  const onFile = async (file: File | undefined) => {
    if (!file) return;
    setUploading(true);
    try {
      const prepared = await prepareImage(file);
      const form = new FormData();
      form.set("file", prepared);
      const res = await uploadImageAction(form);
      if (!res.ok) throw new Error(res.error);
      setPending({ assetId: res.assetId, url: res.url });
    } catch (err) {
      onError(err instanceof Error ? err.message : "Não foi possível enviar a imagem.");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  return (
    <div className="sticky top-[7.5rem] z-10 flex flex-wrap items-center gap-0.5 border-b border-forest/[0.07] bg-paper/95 px-2 py-1.5 backdrop-blur lg:top-0">
      <ToolButton label="Negrito (Ctrl+B)" active={bold} onClick={() => (editor.send({ type: "decorator.toggle", decorator: "strong" }), focus())}>
        <Bold size={15} />
      </ToolButton>
      <ToolButton label="Itálico (Ctrl+I)" active={italic} onClick={() => (editor.send({ type: "decorator.toggle", decorator: "em" }), focus())}>
        <Italic size={15} />
      </ToolButton>
      {hasLink ? (
        <ToolButton label="Remover link" active onClick={() => (editor.send({ type: "annotation.remove", annotation: { name: "link" } }), focus())}>
          <Link2Off size={15} />
        </ToolButton>
      ) : (
        <ToolButton label="Inserir link (selecione o texto antes)" active={linkOpen} onClick={() => setLinkOpen((v) => !v)}>
          <Link2 size={15} />
        </ToolButton>
      )}
      <span aria-hidden="true" className="mx-1 h-5 w-px bg-forest/10" />
      <ToolButton label="Subtítulo menor" active={h3} onClick={() => (editor.send({ type: "style.toggle", style: "h3" }), focus())}>
        <Heading3 size={15} />
      </ToolButton>
      <ToolButton label="Citação em destaque" active={quote} onClick={() => (editor.send({ type: "style.toggle", style: "blockquote" }), focus())}>
        <Quote size={15} />
      </ToolButton>
      <ToolButton label="Lista com marcadores" active={bullet} onClick={() => (editor.send({ type: "list item.toggle", listItem: "bullet" }), focus())}>
        <List size={15} />
      </ToolButton>
      <ToolButton label="Lista numerada" active={number} onClick={() => (editor.send({ type: "list item.toggle", listItem: "number" }), focus())}>
        <ListOrdered size={15} />
      </ToolButton>
      <span aria-hidden="true" className="mx-1 h-5 w-px bg-forest/10" />
      <ToolButton label={uploading ? "Enviando imagem…" : "Inserir imagem"} onClick={() => fileRef.current?.click()}>
        <ImagePlus size={15} className={uploading ? "animate-pulse" : ""} />
      </ToolButton>
      <input ref={fileRef} type="file" accept="image/*" hidden onChange={(e) => onFile(e.target.files?.[0])} />

      {linkOpen && (
        <div className="flex w-full items-center gap-2 px-1 pb-1 pt-1.5">
          <input
            autoFocus
            value={href}
            onChange={(e) => setHref(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                applyLink();
              }
              if (e.key === "Escape") setLinkOpen(false);
            }}
            placeholder="https://… ou /artigos/…"
            aria-label="Endereço do link"
            className={`${inputCls} h-9 py-1.5 text-sm`}
          />
          <Button size="sm" variant="primary" onClick={applyLink}>
            Aplicar
          </Button>
        </div>
      )}

      <ImageDetailsModal
        open={Boolean(pending)}
        previewUrl={pending?.url ? `${pending.url}?w=800&auto=format` : null}
        initial={{ alt: "", caption: "" }}
        onClose={() => setPending(null)}
        onSave={(v) => {
          if (!pending) return;
          editor.send({
            type: "insert.block object",
            blockObject: {
              name: "image",
              value: {
                asset: { _type: "reference", _ref: pending.assetId },
                alt: v.alt,
                ...(v.caption ? { caption: v.caption } : {}),
              },
            },
            placement: "auto",
          });
          setPending(null);
          focus();
        }}
      />
    </div>
  );
}

export function RichTextEditor({
  value,
  onChange,
  onError,
  placeholder = "Escreva o texto deste tópico…",
  label,
}: {
  value: ContentBlock[];
  onChange: (v: ContentBlock[]) => void;
  onError: (msg: string) => void;
  placeholder?: string;
  label: string;
}) {
  // Valor inicial lido uma vez: depois o editor é a fonte da verdade (cada tópico tem a própria key).
  const [initial] = useState(() => value as unknown as PortableTextBlock[]);
  return (
    <div className="pte overflow-hidden rounded-xl bg-paper ring-1 ring-forest/12 focus-within:ring-2 focus-within:ring-clay/60">
      <EditorProvider initialConfig={{ schemaDefinition, initialValue: initial }}>
        <EventListenerPlugin
          on={(event) => {
            if (event.type === "mutation") onChange((event.value ?? []) as unknown as ContentBlock[]);
          }}
        />
        <NodePlugin nodes={nodes} />
        <Toolbar onError={onError} />
        <PortableTextEditable
          aria-label={label}
          className="min-h-28 px-4 py-2 text-[0.97rem] text-forest focus:outline-none"
          renderPlaceholder={() => <span className="pointer-events-none text-forest/35">{placeholder}</span>}
        />
      </EditorProvider>
    </div>
  );
}
