/**
 * Constantes e utilidades de texto sem dependência do pacote `sanity`, para poderem ser usadas
 * tanto no Studio quanto no servidor do site (ex.: app/api/publicar).
 */

export const SEO_TITLE_MAX = 60;
export const META_DESCRIPTION_MAX = 160;

type PortableBlock = { _type?: string; children?: { text?: string }[] };

/** Texto corrido de um tópico (para prévias e contagens). */
export function topicText(content: PortableBlock[] | undefined): string {
  return (content ?? [])
    .filter((b) => b._type === "block")
    .map((b) => (b.children ?? []).map((c) => c.text ?? "").join(""))
    .join(" ")
    .trim();
}
