import type { TypedObject } from "@portabletext/types";
import { normalizeSearch } from "./search";

/**
 * Utilidades de leitura derivadas do corpo em Portable Text (módulo neutro).
 * - `sectionAnchors`: ids estáveis para cada h2 (mesma função usada no corpo e no sumário).
 * - `readingMinutes`: tempo estimado de leitura (~200 palavras/min, leitura atenta em pt-BR).
 */

type Span = { text?: string };
type Block = TypedObject & { style?: string; children?: Span[] };

export const QUICK_ANSWER_HEADING = "resposta rapida";

export function blockText(b: Block): string {
  return (b.children ?? []).map((c) => c.text ?? "").join("");
}

export function isH2(b: Block) {
  return b._type === "block" && b.style === "h2";
}

export function slugify(s: string) {
  return (
    normalizeSearch(s)
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60) || "secao"
  );
}

export type TocItem = { id: string; text: string };

/** Um item por h2, na ordem do corpo, com ids únicos (sufixo -2, -3… se repetir). */
export function sectionAnchors(blocks: TypedObject[] | null | undefined): TocItem[] {
  const seen = new Map<string, number>();
  const out: TocItem[] = [];
  for (const b of (blocks ?? []) as Block[]) {
    if (!isH2(b)) continue;
    const text = blockText(b);
    const base = `secao-${slugify(text)}`;
    const n = (seen.get(base) ?? 0) + 1;
    seen.set(base, n);
    out.push({ id: n === 1 ? base : `${base}-${n}`, text });
  }
  return out;
}

export function isQuickAnswer(text: string) {
  return normalizeSearch(text).trim() === QUICK_ANSWER_HEADING;
}

export function readingMinutes(blocks: TypedObject[] | null | undefined, extra: string[] = []): number {
  const text = [...((blocks ?? []) as Block[]).map(blockText), ...extra].join(" ");
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
