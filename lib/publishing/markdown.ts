/**
 * Converte o texto da coluna “Conteúdo” da planilha (Markdown simples) para a estrutura do
 * artigo no Sanity: tópicos (`articleSection`), perguntas frequentes e referências.
 *
 * Formato (ver docs/PUBLICACAO-AUTOMATICA.md):
 *
 *   ## Resposta rápida
 *   Parágrafo com **negrito**, *itálico* e [link](https://…).
 *
 *   ## Outro tópico
 *   ### Subtítulo menor
 *   - item de lista
 *   1. item numerado
 *   > citação
 *
 *   ## Perguntas frequentes
 *   ### Pergunta?
 *   Resposta.
 *
 *   ## Referências
 *   1. Autor A. Título do estudo. Revista. 2020. https://doi.org/…
 *
 * Sem dependências: roda no servidor do site (app/api/publicar).
 */

export type Span = { _type: "span"; _key: string; text: string; marks: string[] };
export type MarkDef = { _type: "link"; _key: string; href: string };
export type Block = {
  _type: "block";
  _key: string;
  style: "normal" | "h3" | "blockquote";
  markDefs: MarkDef[];
  children: Span[];
  listItem?: "bullet" | "number";
  level?: number;
};
export type Topic = { _type: "articleSection"; _key: string; heading: string; content: Block[] };
export type Faq = { _type: "faqItem"; _key: string; question: string; answer: string };
export type Reference = { _type: "referenceItem"; _key: string; label: string; url?: string };

export type ParsedContent = {
  sections: Topic[];
  faq: Faq[];
  references: Reference[];
  /** Problemas que impedem publicar. */
  errors: string[];
  /** Ajustes feitos automaticamente ou pontos de atenção. */
  warnings: string[];
};

const normalize = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();

const FAQ_HEADINGS = new Set(["perguntas frequentes", "faq", "duvidas frequentes", "perguntas e respostas"]);
const REF_HEADINGS = new Set([
  "referencias",
  "referencias cientificas",
  "referencias bibliograficas",
  "bibliografia",
  "fontes",
]);

const URL_RE = /https?:\/\/[^\s<>()\]]+[^\s<>()\].,;:!?'"]/g;

/** Chaves únicas e estáveis dentro de um documento. */
function keyMaker() {
  let n = 0;
  return (prefix: string) => `${prefix}${(n++).toString(36)}`;
}

/** **negrito**, *itálico* / _itálico_ e [texto](url) → spans + markDefs. */
function parseInline(text: string, key: (p: string) => string): { children: Span[]; markDefs: MarkDef[] } {
  const children: Span[] = [];
  const markDefs: MarkDef[] = [];
  const re = /\*\*(.+?)\*\*|__(.+?)__|\*(?!\s)(.+?)\*|(?<![\w])_(?!\s)(.+?)_(?![\w])|\[([^\]]+)\]\((\S+?)\)/g;
  let last = 0;
  const push = (t: string, marks: string[] = []) => {
    if (t) children.push({ _type: "span", _key: key("s"), text: t, marks });
  };
  for (const m of text.matchAll(re)) {
    push(text.slice(last, m.index));
    if (m[1] ?? m[2]) push(m[1] ?? m[2], ["strong"]);
    else if (m[3] ?? m[4]) push(m[3] ?? m[4], ["em"]);
    else if (m[5] && m[6]) {
      const def: MarkDef = { _type: "link", _key: key("l"), href: m[6] };
      markDefs.push(def);
      push(m[5], [def._key]);
    }
    last = (m.index ?? 0) + m[0].length;
  }
  push(text.slice(last));
  if (!children.length) children.push({ _type: "span", _key: key("s"), text: "", marks: [] });
  return { children, markDefs };
}

function block(
  text: string,
  key: (p: string) => string,
  style: Block["style"] = "normal",
  listItem?: Block["listItem"],
): Block {
  const { children, markDefs } = parseInline(text, key);
  return {
    _type: "block",
    _key: key("b"),
    style,
    markDefs,
    children,
    ...(listItem ? { listItem, level: 1 } : {}),
  };
}

const stripInline = (s: string) =>
  s
    .replace(/\[([^\]]+)\]\((\S+?)\)/g, "$1")
    .replace(/\*\*(.+?)\*\*|__(.+?)__/g, "$1$2")
    .replace(/(?<![\w*])\*(?!\s)(.+?)\*/g, "$1")
    .trim();

/** Linhas → blocos de um tópico (parágrafos, H3, listas, citação). */
function linesToBlocks(lines: string[], key: (p: string) => string): Block[] {
  const blocks: Block[] = [];
  let para: string[] = [];
  const flush = () => {
    if (para.length) blocks.push(block(para.join(" "), key));
    para = [];
  };
  for (const raw of lines) {
    const line = raw.trim();
    if (!line) {
      flush();
      continue;
    }
    let m: RegExpMatchArray | null;
    if ((m = line.match(/^#{3,6}\s+(.+)$/))) {
      flush();
      blocks.push(block(m[1].trim(), key, "h3"));
    } else if ((m = line.match(/^[-*•]\s+(.+)$/))) {
      flush();
      blocks.push(block(m[1], key, "normal", "bullet"));
    } else if ((m = line.match(/^\d+[.)]\s+(.+)$/))) {
      flush();
      blocks.push(block(m[1], key, "normal", "number"));
    } else if ((m = line.match(/^>\s?(.*)$/))) {
      flush();
      if (m[1].trim()) blocks.push(block(m[1].trim(), key, "blockquote"));
    } else {
      para.push(line);
    }
  }
  flush();
  return blocks;
}

/** “### Pergunta?” + resposta, ou “**Pergunta?**” + resposta, ou “P: … / R: …”. */
function parseFaq(lines: string[], key: (p: string) => string, warnings: string[]): Faq[] {
  const items: { question: string; answer: string[] }[] = [];
  for (const raw of lines) {
    const line = raw.trim();
    if (!line) continue;
    const q =
      line.match(/^#{3,6}\s+(.+)$/)?.[1] ??
      line.match(/^\*\*(.+\?)\*\*$/)?.[1] ??
      line.match(/^(?:P|Pergunta)\s*[:.-]\s*(.+)$/i)?.[1] ??
      line.match(/^(?:\d+[.)]|[-*•])\s+\*{0,2}(.+\?)\*{0,2}$/)?.[1];
    if (q) {
      items.push({ question: stripInline(q), answer: [] });
      continue;
    }
    const a = line.replace(/^(?:R|Resposta)\s*[:.-]\s*/i, "");
    if (items.length) items[items.length - 1].answer.push(stripInline(a));
    else warnings.push(`Perguntas frequentes: texto sem pergunta antes foi ignorado (“${line.slice(0, 50)}”).`);
  }
  return items
    .filter((it) => {
      if (!it.answer.length) warnings.push(`Pergunta sem resposta ignorada: “${it.question}”.`);
      return it.answer.length > 0;
    })
    .map((it) => ({ _type: "faqItem", _key: key("f"), question: it.question, answer: it.answer.join(" ") }));
}

/** Um item por linha (numerada, com marcador ou simples). O último link da linha vira o `url`. */
function parseReferences(lines: string[], key: (p: string) => string): Reference[] {
  const refs: Reference[] = [];
  for (const raw of lines) {
    let line = raw.trim().replace(/^(?:\d+[.)]|[-*•]|\[\d+\])\s+/, "");
    if (!line) continue;
    let url: string | undefined;
    const md = [...line.matchAll(/\[([^\]]+)\]\((https?:\/\/\S+?)\)/g)];
    if (md.length) {
      url = md[md.length - 1][2];
      line = line.replace(/\[([^\]]+)\]\((https?:\/\/\S+?)\)/g, (_, label: string, href: string) =>
        /^https?:\/\//.test(label) || label === href ? "" : label,
      );
    } else {
      const urls = line.match(URL_RE);
      if (urls?.length) {
        url = urls[urls.length - 1];
        line = line.replace(url, "");
      }
    }
    const label = stripInline(line)
      .replace(/\s*(?:Disponível em|Available at|DOI|Link|URL)\s*:?\s*$/i, "")
      .replace(/[\s—–-]+$/, "")
      .trim();
    if (!label && !url) continue;
    refs.push({ _type: "referenceItem", _key: key("r"), label: label || url!, ...(url ? { url } : {}) });
  }
  return refs;
}

export function parseContent(markdown: string): ParsedContent {
  const key = keyMaker();
  const errors: string[] = [];
  const warnings: string[] = [];
  const lines = (markdown ?? "").replace(/\r\n?/g, "\n").split("\n");

  type Group = { heading: string | null; lines: string[] };
  const groups: Group[] = [{ heading: null, lines: [] }];
  for (const line of lines) {
    const h2 = line.trim().match(/^##\s+(.+?)\s*#*$/);
    if (h2) {
      groups.push({ heading: stripInline(h2[1]), lines: [] });
      continue;
    }
    // “# Título” no topo é o próprio título do artigo (H1): ignorado.
    if (/^#\s+/.test(line.trim())) {
      warnings.push("A linha “# …” (título) do conteúdo foi ignorada: o título vem da coluna Título.");
      continue;
    }
    groups[groups.length - 1].lines.push(line);
  }

  const sections: Topic[] = [];
  let faq: Faq[] = [];
  let references: Reference[] = [];

  for (const g of groups) {
    const hasText = g.lines.some((l) => l.trim());
    if (g.heading === null) {
      if (hasText) {
        warnings.push("O texto antes do primeiro “##” virou um tópico chamado “Introdução”.");
        const content = linesToBlocks(g.lines, key);
        sections.push({ _type: "articleSection", _key: key("t"), heading: "Introdução", content });
      }
      continue;
    }
    const n = normalize(g.heading);
    if (FAQ_HEADINGS.has(n)) {
      faq = faq.concat(parseFaq(g.lines, key, warnings));
    } else if (REF_HEADINGS.has(n)) {
      references = references.concat(parseReferences(g.lines, key));
    } else {
      const content = linesToBlocks(g.lines, key);
      if (!content.length) errors.push(`O tópico “${g.heading}” está sem texto.`);
      sections.push({ _type: "articleSection", _key: key("t"), heading: g.heading, content });
    }
  }

  if (!sections.length) {
    errors.push("O conteúdo não tem nenhum tópico. Use “## Título do tópico” antes de cada parte do texto.");
  }
  for (const r of references) {
    if (r.url && !/^https?:\/\/[^\s]+\.[^\s]+/.test(r.url)) {
      errors.push(`Link de referência inválido: ${r.url}`);
    }
  }
  return { sections, faq, references, errors, warnings };
}
