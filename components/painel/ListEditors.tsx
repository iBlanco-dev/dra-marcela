"use client";

import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import { randomKey, type FaqItem, type RefItem } from "@/lib/painel/article-model";
import { Button, IconButton, inputCls } from "./ui";

/** Move o item `i` uma posição para cima (-1) ou para baixo (+1). */
export function move<T>(list: T[], i: number, dir: -1 | 1): T[] {
  const j = i + dir;
  if (j < 0 || j >= list.length) return list;
  const next = [...list];
  [next[i], next[j]] = [next[j], next[i]];
  return next;
}

export function ItemControls({
  index,
  total,
  onMove,
  onRemove,
  noun,
}: {
  index: number;
  total: number;
  onMove: (dir: -1 | 1) => void;
  onRemove: () => void;
  noun: string;
}) {
  return (
    <div className="flex items-center">
      <IconButton label={`Subir ${noun}`} disabled={index === 0} onClick={() => onMove(-1)}>
        <ArrowUp size={15} />
      </IconButton>
      <IconButton label={`Descer ${noun}`} disabled={index === total - 1} onClick={() => onMove(1)}>
        <ArrowDown size={15} />
      </IconButton>
      <IconButton label={`Remover ${noun}`} onClick={onRemove} className="hover:!bg-[#f6e4df] hover:!text-[#9c4a3c]">
        <Trash2 size={15} />
      </IconButton>
    </div>
  );
}

export function FaqEditor({ value, onChange }: { value: FaqItem[]; onChange: (v: FaqItem[]) => void }) {
  const update = (i: number, patch: Partial<FaqItem>) => onChange(value.map((f, k) => (k === i ? { ...f, ...patch } : f)));
  return (
    <div className="space-y-3">
      {value.length === 0 && (
        <p className="rounded-xl bg-mist px-4 py-3 text-sm text-forest/60">
          Nenhuma pergunta ainda. Recomendado: 3 a 6 perguntas reais de pacientes (aparecem no Google).
        </p>
      )}
      {value.map((f, i) => (
        <div key={f._key} className="rounded-xl bg-mist/70 p-4">
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="text-xs font-medium uppercase tracking-[0.12em] text-forest/45">Pergunta {i + 1}</span>
            <ItemControls index={i} total={value.length} noun="pergunta" onMove={(d) => onChange(move(value, i, d))} onRemove={() => onChange(value.filter((_, k) => k !== i))} />
          </div>
          <input
            className={`${inputCls} font-medium`}
            value={f.question}
            onChange={(e) => update(i, { question: e.target.value })}
            placeholder="Ex.: A menopausa engorda?"
            aria-label={`Pergunta ${i + 1}`}
          />
          {f.question.trim() && !f.question.trim().endsWith("?") && (
            <p className="mt-1 text-xs text-[#7a5a22]">Dica: termine a pergunta com “?”.</p>
          )}
          <textarea
            className={`${inputCls} mt-2 min-h-24 resize-y`}
            value={f.answer}
            onChange={(e) => update(i, { answer: e.target.value })}
            placeholder="Resposta direta, em 2 a 4 frases."
            aria-label={`Resposta ${i + 1}`}
          />
        </div>
      ))}
      <Button
        icon={<Plus size={15} />}
        onClick={() => onChange([...value, { _type: "faqItem", _key: randomKey(), question: "", answer: "" }])}
      >
        Adicionar pergunta
      </Button>
    </div>
  );
}

export function RefsEditor({ value, onChange }: { value: RefItem[]; onChange: (v: RefItem[]) => void }) {
  const update = (i: number, patch: Partial<RefItem>) => onChange(value.map((r, k) => (k === i ? { ...r, ...patch } : r)));
  return (
    <div className="space-y-3">
      {value.length === 0 && (
        <p className="rounded-xl bg-mist px-4 py-3 text-sm text-forest/60">
          Nenhuma referência ainda. Conteúdo de saúde deve citar fontes (diretrizes, estudos).
        </p>
      )}
      {value.map((r, i) => {
        const badUrl = r.url.trim() && !/^https?:\/\/[^\s]+\.[^\s]+/.test(r.url.trim());
        return (
          <div key={r._key} className="grid gap-2 rounded-xl bg-mist/70 p-4 md:grid-cols-[2rem_minmax(0,1fr)_auto] md:items-start">
            <span className="hidden size-7 place-items-center rounded-full bg-paper text-xs tabular-nums md:grid">{i + 1}</span>
            <div className="space-y-2">
              <textarea
                className={`${inputCls} min-h-16 resize-y text-sm`}
                value={r.label}
                onChange={(e) => update(i, { label: e.target.value })}
                placeholder="Autor A, Autor B. Título do estudo. Revista. Ano."
                aria-label={`Referência ${i + 1}`}
              />
              <input
                className={`${inputCls} text-sm`}
                value={r.url}
                onChange={(e) => update(i, { url: e.target.value })}
                placeholder="Link (PubMed, DOI…) — opcional"
                aria-label={`Link da referência ${i + 1}`}
                inputMode="url"
              />
              {badUrl && <p className="text-xs text-[#9c4a3c]">O link precisa começar com https://</p>}
            </div>
            <ItemControls index={i} total={value.length} noun="referência" onMove={(d) => onChange(move(value, i, d))} onRemove={() => onChange(value.filter((_, k) => k !== i))} />
          </div>
        );
      })}
      <Button icon={<Plus size={15} />} onClick={() => onChange([...value, { _type: "referenceItem", _key: randomKey(), label: "", url: "" }])}>
        Adicionar referência
      </Button>
    </div>
  );
}
