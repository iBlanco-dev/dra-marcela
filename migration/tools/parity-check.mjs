#!/usr/bin/env node
// parity-check.mjs — compares the old site snapshot (migration/source/html) with a running site.
//
// Usage:
//   node migration/tools/parity-check.mjs --base http://localhost:4800 [--only /artigos] [--concurrency 6]
//        [--name parity] [--out migration/reports] [--site-host example.com.br] [--allow-lovable-canonical]
//
// No external dependencies: native fetch + a small HTML tokenizer/tree builder written here.
// Exit code 1 when any criterion is ❌ (missing), 0 otherwise (2 = tool error).
//
// Paths: migration/source/urls.txt (+ /nao-existe-xyz, expected 404). OLD = snapshot
// migration/source/html/<file>.html ("/" → home.html, "/a/b" → a__b.html, 404 → 404.html);
// NEW = fetch(base + path) with redirect:"manual" (redirect chain is recorded and followed up to 5 hops).
//
// Criteria (✅ equal · ⚠️ different · ❌ missing):
//   status          200 (404 for /nao-existe-xyz) without redirects. Redirect ending OK → ⚠️; wrong status → ❌
//   lang            <html lang>
//   title, description, og:title, og:description, og:type, twitter:card   exact (normalized) string
//   og:image        file name only (Next /_next/image?url=… is unwrapped)
//   canonical       path only (domain ignored); ❌ when the new one points to *.lovable.app
//                   (auto-allowed when --base itself is lovable.app, or with --allow-lovable-canonical)
//   h1, h2, h3      ordered lists of normalized text (whole <body>). Any old item missing → ❌; order/extras → ⚠️
//   text            visible text of <main> (no <main> → <body> minus header/footer); scripts/styles/svg and the
//                   "Edit with Lovable" badge removed, entities decoded, NFC, whitespace collapsed.
//                   Similarity = 2·LCS(words)/(|a|+|b|) (Jaccard of 3-word shingles for huge pages) + first 5
//                   sentence-level diff hunks. Identical → ✅; ≥50% → ⚠️; <50% or new lacks <main> → ❌
//   links           set of internal hrefs (relative, or host = old/base/--site-host/NEXT_PUBLIC_SITE_URL) per region
//                   main / header / footer. Missing → ❌; only extras → ⚠️
//   img-alt         ordered list of <img alt> in <body> (missing alt shown as "(sem alt)"). Same rule as headings
//   jsonld          set of every "@type" found (recursively, incl. @graph and nested nodes). New must contain all
//                   old types (missing → ❌); extras are OK and listed as a note. Invalid JSON → ❌

import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..");
const SOURCE = join(ROOT, "migration", "source");
const OLD_HOST = "dra-marcela-verbena.lovable.app";
const NOT_FOUND_PATH = "/nao-existe-xyz";

const OK = "✅";
const WARN = "⚠️";
const MISS = "❌";

// ---------------------------------------------------------------------------
// CLI
// ---------------------------------------------------------------------------
function parseArgs(argv) {
  const args = {
    base: null,
    only: [],
    concurrency: 6,
    name: "parity",
    out: join(ROOT, "migration", "reports"),
    siteHosts: [],
    allowLovableCanonical: null, // null = auto (true when --base itself is lovable.app)
    timeout: 30000,
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    const next = () => {
      const v = argv[++i];
      if (v === undefined) throw new Error(`Missing value for ${a}`);
      return v;
    };
    if (a === "--base") args.base = next().replace(/\/+$/, "");
    else if (a === "--only") args.only.push(...next().split(",").map(normalizeOnly).filter(Boolean));
    else if (a === "--concurrency") args.concurrency = Math.max(1, parseInt(next(), 10) || 1);
    else if (a === "--name") args.name = next();
    else if (a === "--out") args.out = resolve(next());
    else if (a === "--site-host") args.siteHosts.push(next());
    else if (a === "--allow-lovable-canonical") args.allowLovableCanonical = true;
    else if (a === "--timeout") args.timeout = parseInt(next(), 10) || 30000;
    else if (a === "-h" || a === "--help") {
      console.log(
        "node migration/tools/parity-check.mjs --base <url> [--only /prefix[,/other]] [--concurrency 6]\n" +
          "  [--name parity] [--out migration/reports] [--site-host dominio.com.br] [--allow-lovable-canonical] [--timeout 30000]",
      );
      process.exit(0);
    } else throw new Error(`Unknown argument: ${a}`);
  }
  if (!args.base) throw new Error("--base is required (e.g. --base http://localhost:4800)");
  if (args.allowLovableCanonical === null) {
    args.allowLovableCanonical = new URL(args.base).hostname.endsWith("lovable.app");
  }
  return args;
}

// Git Bash (MSYS) rewrites "/artigos" into "C:/Program Files/Git/artigos" — undo that, and accept "artigos".
function normalizeOnly(s) {
  let v = s.trim().replace(/\\/g, "/");
  if (!v) return null;
  const msys = /^[A-Za-z]:\/.*?\/Git\/(.*)$/i.exec(v);
  if (msys) v = "/" + msys[1];
  if (!v.startsWith("/")) v = "/" + v;
  return v.replace(/\/+$/, "") || "/";
}

// ---------------------------------------------------------------------------
// HTML entities
// ---------------------------------------------------------------------------
const ENTITIES = {
  amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: "\u00a0", ndash: "–", mdash: "—",
  hellip: "…", laquo: "«", raquo: "»", ldquo: "“", rdquo: "”", lsquo: "‘", rsquo: "’", sbquo: "‚",
  bdquo: "„", copy: "©", reg: "®", trade: "™", deg: "°", middot: "·", bull: "•", times: "×",
  divide: "÷", ordf: "ª", ordm: "º", sect: "§", para: "¶", euro: "€", cent: "¢", pound: "£",
  iexcl: "¡", iquest: "¿", shy: "\u00ad", thinsp: "\u2009", ensp: "\u2002", emsp: "\u2003",
  zwj: "\u200d", zwnj: "\u200c", lrm: "\u200e", rlm: "\u200f", minus: "−", plusmn: "±", micro: "µ",
  frac12: "½", frac14: "¼", frac34: "¾", sup2: "²", sup3: "³", sup1: "¹", szlig: "ß", aelig: "æ",
  AElig: "Æ", oslash: "ø", Oslash: "Ø", eth: "ð", thorn: "þ", larr: "←", rarr: "→", uarr: "↑",
  darr: "↓", harr: "↔", le: "≤", ge: "≥", ne: "≠", asymp: "≈", prime: "′", Prime: "″", dagger: "†",
  Dagger: "‡", permil: "‰", lsaquo: "‹", rsaquo: "›", star: "☆", check: "✓", hearts: "♥",
};
{
  const marks = { acute: "\u0301", grave: "\u0300", circ: "\u0302", tilde: "\u0303", uml: "\u0308", cedil: "\u0327", ring: "\u030a" };
  for (const base of "aeiouyncAEIOUYNC") {
    for (const [name, mark] of Object.entries(marks)) {
      const ch = (base + mark).normalize("NFC");
      if (ch.length === 1) ENTITIES[base + name] = ch;
    }
  }
}
function decodeEntities(s) {
  if (!s || s.indexOf("&") === -1) return s;
  return s.replace(/&(#x[0-9a-f]+|#[0-9]+|[a-z][a-z0-9]*);?/gi, (m, body) => {
    if (body[0] === "#") {
      const cp = body[1] === "x" || body[1] === "X" ? parseInt(body.slice(2), 16) : parseInt(body.slice(1), 10);
      if (!Number.isFinite(cp) || cp > 0x10ffff) return m;
      try {
        return String.fromCodePoint(cp);
      } catch {
        return m;
      }
    }
    const v = ENTITIES[body] ?? ENTITIES[body.toLowerCase()];
    return v ?? m;
  });
}

// ---------------------------------------------------------------------------
// Tiny HTML parser -> tree { type:'el'|'text'|'comment', tag, attrs, children, parent }
// ---------------------------------------------------------------------------
const VOID = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"]);
const RAW = new Set(["script", "style", "textarea", "title", "xmp", "noscript"]);
// minimal implied-end rules (enough for hand-written / SSR markup)
const AUTO_CLOSE = {
  p: new Set(["p", "div", "ul", "ol", "h1", "h2", "h3", "h4", "h5", "h6", "section", "article", "header", "footer", "main", "nav", "aside", "table", "blockquote", "figure", "form", "pre", "hr", "dl"]),
  li: new Set(["li"]),
  dt: new Set(["dt", "dd"]),
  dd: new Set(["dt", "dd"]),
  option: new Set(["option"]),
  tr: new Set(["tr"]),
  td: new Set(["td", "th", "tr"]),
  th: new Set(["td", "th", "tr"]),
};

function parseAttrs(src) {
  const attrs = {};
  const re = /([^\s"'>\/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
  let m;
  while ((m = re.exec(src))) {
    const name = m[1].toLowerCase();
    if (name in attrs) continue;
    const raw = m[2] ?? m[3] ?? m[4] ?? "";
    attrs[name] = decodeEntities(raw);
  }
  return attrs;
}

function parseHTML(html) {
  const root = { type: "el", tag: "#root", attrs: {}, children: [], parent: null };
  const stack = [root];
  const cur = () => stack[stack.length - 1];
  const append = (node) => {
    node.parent = cur();
    cur().children.push(node);
  };
  const len = html.length;
  let i = 0;
  while (i < len) {
    const lt = html.indexOf("<", i);
    if (lt === -1) {
      append({ type: "text", text: decodeEntities(html.slice(i)) });
      break;
    }
    if (lt > i) append({ type: "text", text: decodeEntities(html.slice(i, lt)) });
    i = lt;
    if (html.startsWith("<!--", i)) {
      const end = html.indexOf("-->", i + 4);
      const stop = end === -1 ? len : end;
      append({ type: "comment", text: html.slice(i + 4, stop) });
      i = end === -1 ? len : end + 3;
      continue;
    }
    if (html[i + 1] === "!" || html[i + 1] === "?") {
      const end = html.indexOf(">", i);
      i = end === -1 ? len : end + 1;
      continue;
    }
    if (html[i + 1] === "/") {
      const m = /^<\/([a-zA-Z][^\s>\/]*)[^>]*>/.exec(html.slice(i, i + 200));
      if (!m) {
        append({ type: "text", text: "<" });
        i++;
        continue;
      }
      const tag = m[1].toLowerCase();
      for (let k = stack.length - 1; k > 0; k--) {
        if (stack[k].tag === tag) {
          stack.length = k;
          break;
        }
      }
      i += m[0].length;
      continue;
    }
    // start tag: find the closing '>' while respecting quotes
    const tm = /^<([a-zA-Z][^\s\/>]*)/.exec(html.slice(i, i + 100));
    if (!tm) {
      append({ type: "text", text: "<" });
      i++;
      continue;
    }
    let j = i + tm[0].length;
    let q = null;
    while (j < len) {
      const c = html[j];
      if (q) {
        if (c === q) q = null;
      } else if (c === '"' || c === "'") q = c;
      else if (c === ">") break;
      j++;
    }
    const inner = html.slice(i + tm[0].length, j);
    const tag = tm[1].toLowerCase();
    const selfClosing = /\/\s*$/.test(inner);
    const el = { type: "el", tag, attrs: parseAttrs(selfClosing ? inner.replace(/\/\s*$/, "") : inner), children: [], parent: null };
    // implied end tags
    for (let k = stack.length - 1; k > 0; k--) {
      const open = stack[k].tag;
      if (AUTO_CLOSE[open]?.has(tag)) {
        stack.length = k;
        break;
      }
      if (open === "div" || open === "section" || open === "ul" || open === "ol" || open === "table") break;
    }
    append(el);
    i = j + 1;
    if (VOID.has(tag) || selfClosing) continue;
    if (RAW.has(tag)) {
      const close = html.toLowerCase().indexOf(`</${tag}`, i);
      const stop = close === -1 ? len : close;
      const raw = html.slice(i, stop);
      el.children.push({ type: "text", text: tag === "title" || tag === "textarea" ? decodeEntities(raw) : raw, parent: el });
      const gt = close === -1 ? len : html.indexOf(">", close);
      i = gt === -1 ? len : gt + 1;
      continue;
    }
    stack.push(el);
  }
  resolveReactSuspense(root);
  return root;
}

// React streaming: <template id="B:0"></template>(fallback)<!--/$--> ... <div hidden id="S:0">content</div>
// Move streamed content back into place so text/headings are compared in document order.
function resolveReactSuspense(root) {
  const segments = findAll(root, (n) => n.tag === "div" && "hidden" in n.attrs && /^S:/.test(n.attrs.id || ""));
  for (const seg of segments) {
    const id = seg.attrs.id.slice(2);
    const tpl = findFirst(root, (n) => n.tag === "template" && n.attrs.id === `B:${id}`);
    detach(seg);
    if (!tpl) continue;
    const parent = tpl.parent;
    const idx = parent.children.indexOf(tpl);
    // drop fallback siblings until the closing <!--/$--> marker
    let end = idx + 1;
    while (end < parent.children.length && !(parent.children[end].type === "comment" && parent.children[end].text === "/$")) end++;
    if (end >= parent.children.length) end = idx + 1;
    for (const c of seg.children) c.parent = parent;
    parent.children.splice(idx, end - idx, ...seg.children);
  }
}

function detach(node) {
  if (!node.parent) return;
  const arr = node.parent.children;
  const k = arr.indexOf(node);
  if (k !== -1) arr.splice(k, 1);
  node.parent = null;
}

function findAll(node, pred, out = []) {
  if (node.type !== "el") return out;
  for (const c of node.children) {
    if (c.type === "el") {
      if (pred(c)) out.push(c);
      findAll(c, pred, out);
    }
  }
  return out;
}
function findFirst(node, pred) {
  if (node.type !== "el") return null;
  for (const c of node.children) {
    if (c.type === "el") {
      if (pred(c)) return c;
      const r = findFirst(c, pred);
      if (r) return r;
    }
  }
  return null;
}

// ---------------------------------------------------------------------------
// Text helpers
// ---------------------------------------------------------------------------
const SKIP_TEXT = new Set(["script", "style", "svg", "noscript", "template", "head", "title", "iframe", "object", "canvas", "math"]);
const BLOCK = new Set([
  "address", "article", "aside", "blockquote", "br", "dd", "details", "dialog", "div", "dl", "dt", "fieldset",
  "figcaption", "figure", "footer", "form", "h1", "h2", "h3", "h4", "h5", "h6", "header", "hr", "li", "main",
  "nav", "ol", "p", "pre", "section", "summary", "table", "tbody", "thead", "tfoot", "tr", "td", "th", "ul",
  "option", "select", "button", "label", "caption",
]);

function isIgnored(el) {
  // Lovable badge ("Edit with Lovable") and anything aria-hidden-ish we never want
  if (el.attrs.id === "lovable-badge" || el.attrs.id === "lovable-badge-cta") return true;
  if (el.tag === "next-route-announcer") return true;
  return false;
}

function normalizeSpace(s) {
  return s
    .normalize("NFC")
    .replace(/[\u200b-\u200d\u2060\ufeff\u00ad]/g, "")
    .replace(/[\s\u00a0\u2000-\u200a\u202f\u205f\u3000]+/g, " ")
    .trim();
}

/** Visible text with block boundaries marked by "\n". */
function blockText(node, exclude = null) {
  const parts = [];
  const walk = (n) => {
    if (n.type === "text") {
      parts.push(n.text);
      return;
    }
    if (n.type !== "el") return;
    if (SKIP_TEXT.has(n.tag) || isIgnored(n) || exclude?.has(n)) return;
    if (n.tag === "img" || n.tag === "input") return;
    const block = BLOCK.has(n.tag);
    if (block) parts.push("\n");
    for (const c of n.children) walk(c);
    if (block) parts.push("\n");
  };
  walk(node);
  return parts
    .join("")
    .split("\n")
    .map(normalizeSpace)
    .filter(Boolean)
    .join("\n");
}
const inlineText = (node) => normalizeSpace(blockText(node).replace(/\n/g, " "));

function sentences(text) {
  const out = [];
  for (const line of text.split("\n")) {
    for (const s of line.split(/(?<=[.!?…])\s+(?=[^\s])/u)) {
      const t = s.trim();
      if (t) out.push(t);
    }
  }
  return out;
}

const words = (text) => text.split(/\s+/).filter(Boolean);

/** Longest-common-subsequence length (O(n*m) time, O(m) memory). */
function lcsLength(a, b) {
  if (!a.length || !b.length) return 0;
  // map tokens to ints for speed
  const dict = new Map();
  const id = (t) => {
    let v = dict.get(t);
    if (v === undefined) dict.set(t, (v = dict.size));
    return v;
  };
  const A = Int32Array.from(a, id);
  const B = Int32Array.from(b, id);
  let prev = new Uint32Array(B.length + 1);
  let curr = new Uint32Array(B.length + 1);
  for (let i = 1; i <= A.length; i++) {
    const ai = A[i - 1];
    for (let j = 1; j <= B.length; j++) {
      curr[j] = ai === B[j - 1] ? prev[j - 1] + 1 : curr[j - 1] > prev[j] ? curr[j - 1] : prev[j];
    }
    [prev, curr] = [curr, prev];
  }
  return prev[B.length];
}

function shingles(ws, k = 3) {
  const set = new Set();
  for (let i = 0; i + k <= ws.length; i++) set.add(ws.slice(i, i + k).join(" "));
  if (!set.size && ws.length) set.add(ws.join(" "));
  return set;
}

function similarity(aText, bText) {
  const a = words(aText);
  const b = words(bText);
  if (!a.length && !b.length) return { ratio: 1, method: "empty" };
  if (!a.length || !b.length) return { ratio: 0, method: "empty" };
  if (a.length * b.length <= 60_000_000) {
    const l = lcsLength(a, b);
    return { ratio: (2 * l) / (a.length + b.length), method: "lcs-words" };
  }
  const sa = shingles(a);
  const sb = shingles(b);
  let inter = 0;
  for (const s of sa) if (sb.has(s)) inter++;
  return { ratio: inter / (sa.size + sb.size - inter), method: "jaccard-3shingles" };
}

/** Sentence-level diff (LCS backtrack), returns hunks [{removed:[], added:[]}] in document order. */
function sentenceDiff(a, b, maxHunks = 5) {
  const n = a.length;
  const m = b.length;
  if (n * m > 4_000_000) return [{ removed: ["(texto grande demais para diff por frase)"], added: [] }];
  const dp = Array.from({ length: n + 1 }, () => new Uint32Array(m + 1));
  for (let i = n - 1; i >= 0; i--)
    for (let j = m - 1; j >= 0; j--)
      dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const hunks = [];
  let h = null;
  let i = 0;
  let j = 0;
  const flush = () => {
    if (h && (h.removed.length || h.added.length)) hunks.push(h);
    h = null;
  };
  while (i < n || j < m) {
    if (i < n && j < m && a[i] === b[j]) {
      flush();
      i++;
      j++;
    } else if (j < m && (i >= n || dp[i][j + 1] >= dp[i + 1][j])) {
      (h ??= { removed: [], added: [] }).added.push(b[j++]);
    } else {
      (h ??= { removed: [], added: [] }).removed.push(a[i++]);
    }
    if (hunks.length >= maxHunks) break;
  }
  flush();
  return hunks.slice(0, maxHunks);
}

// ---------------------------------------------------------------------------
// Page extraction
// ---------------------------------------------------------------------------
function metaContent(head, key) {
  const el = findFirst(head, (n) => n.tag === "meta" && (n.attrs.name === key || n.attrs.property === key));
  return el ? normalizeSpace(el.attrs.content ?? "") : null;
}

function imageBasename(url) {
  if (!url) return null;
  try {
    let u = new URL(url, "http://x.invalid");
    // Next.js image optimizer: /_next/image?url=%2Fimages%2Ffoo.jpg&w=...
    if (u.pathname.startsWith("/_next/image") && u.searchParams.get("url")) u = new URL(u.searchParams.get("url"), "http://x.invalid");
    const seg = decodeURIComponent(u.pathname.split("/").filter(Boolean).pop() || "");
    return seg || null;
  } catch {
    return url.split(/[?#]/)[0].split("/").pop() || null;
  }
}

function normalizeHref(href, internalHosts) {
  if (href == null) return null;
  const h = href.trim();
  if (!h || h.startsWith("#") || /^(mailto|tel|javascript|data|sms|whatsapp):/i.test(h)) return null;
  let u;
  try {
    u = new URL(h, "http://internal.invalid/");
  } catch {
    return null;
  }
  const isRelative = u.hostname === "internal.invalid";
  if (!isRelative && !internalHosts.has(u.hostname)) return null;
  let p = u.pathname.replace(/\/+$/, "") || "/";
  try {
    p = decodeURIComponent(p);
  } catch {}
  return p + u.search + u.hash;
}

function collectJsonLdTypes(scripts) {
  const types = new Set();
  const errors = [];
  const visit = (v) => {
    if (Array.isArray(v)) return v.forEach(visit);
    if (v && typeof v === "object") {
      const t = v["@type"];
      if (typeof t === "string") types.add(t);
      else if (Array.isArray(t)) t.forEach((x) => typeof x === "string" && types.add(x));
      for (const val of Object.values(v)) visit(val);
    }
  };
  for (const s of scripts) {
    const raw = s.children.map((c) => c.text || "").join("").trim();
    if (!raw) continue;
    try {
      visit(JSON.parse(raw));
    } catch (e) {
      errors.push(String(e.message || e));
    }
  }
  return { types: [...types].sort(), errors };
}

function extractPage(html, internalHosts) {
  const root = parseHTML(html);
  const htmlEl = findFirst(root, (n) => n.tag === "html");
  const head = findFirst(root, (n) => n.tag === "head") || root;
  const body = findFirst(root, (n) => n.tag === "body") || root;
  const titleEl = findFirst(head, (n) => n.tag === "title") || findFirst(root, (n) => n.tag === "title");
  const canonicalEl = findFirst(root, (n) => n.tag === "link" && (n.attrs.rel || "").toLowerCase().split(/\s+/).includes("canonical"));
  const mains = findAll(body, (n) => n.tag === "main");
  const main = mains[0] || null;
  const headers = findAll(body, (n) => n.tag === "header" && !hasAncestor(n, "main"));
  const footers = findAll(body, (n) => n.tag === "footer" && !hasAncestor(n, "main"));
  const notIgnored = (n) => !hasIgnoredAncestor(n);

  const hText = (tag) => findAll(body, (n) => n.tag === tag && notIgnored(n)).map(inlineText);
  const linksOf = (nodes, exclude = null) => {
    const set = new Set();
    for (const node of nodes)
      for (const a of findAll(node, (n) => n.tag === "a" && notIgnored(n) && !(exclude && [...exclude].some((x) => isInside(n, x))))) {
        const p = normalizeHref(a.attrs.href, internalHosts);
        if (p) set.add(p);
      }
    return [...set].sort();
  };
  // without <main>: use <body> minus the site header/footer
  const chrome = new Set([...headers, ...footers]);
  const text = main ? blockText(main) : blockText(body, chrome);
  const imgs = findAll(body, (n) => n.tag === "img" && notIgnored(n));
  const ldScripts = findAll(root, (n) => n.tag === "script" && (n.attrs.type || "").toLowerCase() === "application/ld+json");

  return {
    lang: htmlEl?.attrs.lang ?? null,
    title: titleEl ? normalizeSpace(titleEl.children.map((c) => c.text || "").join("")) : null,
    description: metaContent(head, "description"),
    "og:title": metaContent(head, "og:title"),
    "og:description": metaContent(head, "og:description"),
    "og:type": metaContent(head, "og:type"),
    "og:image": imageBasename(metaContent(head, "og:image")),
    "twitter:card": metaContent(head, "twitter:card"),
    canonical: canonicalEl ? canonicalEl.attrs.href ?? "" : null,
    h1: hText("h1"),
    h2: hText("h2"),
    h3: hText("h3"),
    hasMain: !!main,
    mainCount: mains.length,
    text,
    links: { main: main ? linksOf([main]) : linksOf([body], chrome), header: linksOf(headers), footer: linksOf(footers) },
    alts: imgs.map((n) => ("alt" in n.attrs ? normalizeSpace(n.attrs.alt) : null)),
    jsonld: collectJsonLdTypes(ldScripts),
  };
}

function isInside(n, anc) {
  for (let p = n.parent; p; p = p.parent) if (p === anc) return true;
  return false;
}
function hasAncestor(n, tag) {
  for (let p = n.parent; p; p = p.parent) if (p.tag === tag) return true;
  return false;
}
function hasIgnoredAncestor(n) {
  for (let p = n; p; p = p.parent) if (p.type === "el" && p.attrs && isIgnored(p)) return true;
  return false;
}

// ---------------------------------------------------------------------------
// Comparison
// ---------------------------------------------------------------------------
const CRITERIA = [
  "status", "lang", "title", "description", "og:title", "og:description", "og:type", "og:image", "twitter:card",
  "canonical", "h1", "h2", "h3", "text", "links", "img-alt", "jsonld",
];

function cmpScalar(oldV, newV) {
  if (oldV === newV) return { result: OK };
  if (oldV != null && newV == null) return { result: MISS, detail: `faltando no novo (antigo: ${q(oldV)})` };
  return { result: WARN, detail: `antigo: ${q(oldV)}\nnovo:   ${q(newV)}` };
}

function multisetDiff(a, b) {
  const count = new Map();
  for (const x of b) count.set(x, (count.get(x) || 0) + 1);
  const missing = [];
  for (const x of a) {
    const c = count.get(x) || 0;
    if (c > 0) count.set(x, c - 1);
    else missing.push(x);
  }
  const extra = [];
  for (const [x, c] of count) for (let k = 0; k < c; k++) extra.push(x);
  return { missing, extra };
}

function cmpList(oldL, newL, label = "") {
  if (oldL.length === newL.length && oldL.every((x, i) => x === newL[i])) return { result: OK };
  const { missing, extra } = multisetDiff(oldL, newL);
  const lines = [];
  if (missing.length) lines.push(`${label}faltando (${missing.length}): ${missing.map(q).join(" · ")}`);
  if (extra.length) lines.push(`${label}sobrando (${extra.length}): ${extra.map(q).join(" · ")}`);
  if (!missing.length && !extra.length) lines.push(`${label}mesmos itens, ordem diferente\nantigo: ${oldL.map(q).join(" · ")}\nnovo:   ${newL.map(q).join(" · ")}`);
  return { result: missing.length ? MISS : WARN, detail: lines.join("\n"), missing, extra };
}

function canonicalPath(href) {
  if (href == null) return null;
  try {
    const u = new URL(href, "http://x.invalid");
    return (u.pathname.replace(/\/+$/, "") || "/") + u.search;
  } catch {
    return href;
  }
}

function compare(oldP, newP, ctx) {
  const r = {};
  // 1. status
  {
    const expected = ctx.expectedStatus;
    const chain = ctx.chain;
    const final = chain[chain.length - 1]?.status ?? null;
    const redirected = chain.length > 1;
    if (final === null) r.status = { result: MISS, detail: `falha de rede: ${ctx.error}` };
    else if (!redirected && final === expected) r.status = { result: OK };
    else if (redirected && final === expected)
      r.status = { result: WARN, detail: `redirect: ${chain.map((c) => `${c.status} ${c.url}`).join(" → ")}` };
    else r.status = { result: MISS, detail: `esperado ${expected}, recebido ${chain.map((c) => `${c.status} ${c.url}`).join(" → ")}` };
  }
  if (!newP) {
    for (const c of CRITERIA) if (!r[c]) r[c] = { result: MISS, detail: "página nova indisponível" };
    return r;
  }
  // 9. lang
  r.lang = cmpScalar(oldP.lang, newP.lang);
  // 2. meta
  for (const k of ["title", "description", "og:title", "og:description", "og:type", "og:image", "twitter:card"]) r[k] = cmpScalar(oldP[k], newP[k]);
  // 3. canonical
  {
    const op = canonicalPath(oldP.canonical);
    const np = canonicalPath(newP.canonical);
    let res = cmpScalar(op, np);
    let host = null;
    try {
      host = newP.canonical ? new URL(newP.canonical, ctx.base).hostname : null;
    } catch {}
    if (host && host.endsWith("lovable.app")) {
      if (ctx.allowLovableCanonical) res = { ...res, lovableCanonical: true }; // allowed globally (see report header)
      else res = { result: MISS, detail: `canonical aponta para lovable.app: ${newP.canonical}` };
    }
    if (res.result === OK && newP.canonical && !/^https?:\/\//.test(newP.canonical)) res = { result: WARN, detail: `canonical relativo: ${q(newP.canonical)}` };
    r.canonical = res;
  }
  // 4. headings
  r.h1 = cmpList(oldP.h1, newP.h1);
  if (r.h1.result !== OK && oldP.h1.length && !newP.h1.length) r.h1 = { result: MISS, detail: `faltando no novo (antigo: ${oldP.h1.map(q).join(" · ")})` };
  r.h2 = cmpList(oldP.h2, newP.h2);
  r.h3 = cmpList(oldP.h3, newP.h3);
  // 5. text
  {
    const sim = similarity(oldP.text, newP.text);
    const pct = Math.round(sim.ratio * 10000) / 100;
    const base = { similarity: pct, method: sim.method, oldWords: words(oldP.text).length, newWords: words(newP.text).length };
    if (oldP.text === newP.text) r.text = { result: OK, ...base };
    else {
      const hunks = sentenceDiff(sentences(oldP.text), sentences(newP.text), 5);
      const noMain = oldP.hasMain && !newP.hasMain;
      const result = noMain || sim.ratio < 0.5 ? MISS : WARN;
      const lines = [`similaridade ${pct}% (${sim.method}; palavras antigo=${base.oldWords}, novo=${base.newWords})`];
      if (noMain) lines.push("o novo não tem <main> (comparado com <body>)");
      if (!hunks.length) lines.push("diferença apenas em quebras/espaçamento de blocos");
      hunks.forEach((h, k) => {
        lines.push(`#${k + 1}`);
        for (const s of h.removed) lines.push(`  - ${clip(s)}`);
        for (const s of h.added) lines.push(`  + ${clip(s)}`);
      });
      r.text = { result, detail: lines.join("\n"), ...base, hunks };
    }
  }
  // 6. links
  {
    const parts = [];
    let worst = OK;
    const missingAll = {};
    const extraAll = {};
    for (const region of ["main", "header", "footer"]) {
      const o = oldP.links[region];
      const n = newP.links[region];
      const { missing, extra } = multisetDiff(o, n);
      if (missing.length) {
        worst = MISS;
        missingAll[region] = missing;
        parts.push(`[${region}] faltando (${missing.length}): ${missing.join(" · ")}`);
      }
      if (extra.length) {
        if (worst === OK) worst = WARN;
        extraAll[region] = extra;
        parts.push(`[${region}] sobrando (${extra.length}): ${extra.join(" · ")}`);
      }
    }
    r.links = worst === OK ? { result: OK } : { result: worst, detail: parts.join("\n"), missing: missingAll, extra: extraAll };
  }
  // 7. alts
  {
    const fmt = (l) => l.map((a) => (a === null ? "(sem alt)" : a === "" ? '(alt="")' : a));
    r["img-alt"] = cmpList(fmt(oldP.alts), fmt(newP.alts));
  }
  // 8. JSON-LD
  {
    const o = oldP.jsonld.types;
    const n = new Set(newP.jsonld.types);
    const missing = o.filter((t) => !n.has(t));
    const extra = newP.jsonld.types.filter((t) => !o.includes(t));
    if (newP.jsonld.errors.length) r.jsonld = { result: MISS, detail: `JSON-LD inválido no novo: ${newP.jsonld.errors.join("; ")}` };
    else if (missing.length) r.jsonld = { result: MISS, detail: `faltando: ${missing.join(", ")}${extra.length ? `\nextras: ${extra.join(", ")}` : ""}`, missing, extra };
    else r.jsonld = { result: OK, ...(extra.length ? { note: `extras (OK): ${extra.join(", ")}`, extra } : {}) };
  }
  return r;
}

const q = (s) => (s == null ? "∅" : `“${s}”`);
const clip = (s, n = 220) => (s.length > n ? s.slice(0, n - 1) + "…" : s);

// ---------------------------------------------------------------------------
// IO
// ---------------------------------------------------------------------------
function pathFromUrl(u) {
  const p = new URL(u).pathname.replace(/\/+$/, "");
  return p || "/";
}
function snapshotFile(path) {
  if (path === NOT_FOUND_PATH) return "404.html";
  if (path === "/") return "home.html";
  return path.replace(/^\//, "").split("/").join("__") + ".html";
}

async function fetchChain(base, path, timeout) {
  const chain = [];
  let url = base + path;
  let lastErr = null;
  for (let hop = 0; hop < 6; hop++) {
    let res = null;
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        res = await fetch(url, {
          redirect: "manual",
          headers: { "user-agent": "parity-check/1.0 (+site migration QA)", accept: "text/html,*/*" },
          signal: AbortSignal.timeout(timeout),
        });
        break;
      } catch (e) {
        lastErr = e;
        await new Promise((r) => setTimeout(r, 500 * (attempt + 1)));
      }
    }
    if (!res) return { chain, html: null, error: String(lastErr?.cause?.message || lastErr?.message || lastErr) };
    chain.push({ status: res.status, url: new URL(url).pathname + new URL(url).search });
    if (res.status >= 300 && res.status < 400 && res.headers.get("location")) {
      await res.arrayBuffer().catch(() => {});
      const next = new URL(res.headers.get("location"), url);
      chain[chain.length - 1].location = next.href;
      url = next.href;
      continue;
    }
    const buf = await res.arrayBuffer();
    return { chain, html: new TextDecoder("utf-8").decode(buf), error: null };
  }
  return { chain, html: null, error: "muitos redirects" };
}

async function pool(items, n, fn) {
  const out = new Array(items.length);
  let next = 0;
  const workers = Array.from({ length: Math.min(n, items.length) }, async () => {
    while (next < items.length) {
      const k = next++;
      out[k] = await fn(items[k], k);
    }
  });
  await Promise.all(workers);
  return out;
}

// ---------------------------------------------------------------------------
// Report
// ---------------------------------------------------------------------------
function buildMarkdown(pages, args, started) {
  const L = [];
  const total = pages.length;
  const withMiss = pages.filter((p) => Object.values(p.results).some((r) => r.result === MISS));
  const withWarn = pages.filter((p) => !withMiss.includes(p) && Object.values(p.results).some((r) => r.result === WARN));
  L.push(`# Paridade antigo × novo`);
  L.push("");
  L.push(`- Base nova: \`${args.base}\``);
  L.push(`- Antigo: snapshot \`migration/source/html/\` (27/11/2026)`);
  L.push(`- Gerado em: ${started.toISOString()}${args.only.length ? ` · filtro --only ${args.only.join(",")}` : ""}`);
  if (args.allowLovableCanonical) L.push(`- Canonical em lovable.app **permitido** nesta execução (base é o próprio Lovable).`);
  L.push("");
  L.push(`**Total de páginas:** ${total} · ${OK} 100%: ${total - withMiss.length - withWarn.length} · com ${WARN}: ${withWarn.length} · com ${MISS}: ${withMiss.length}`);
  L.push("");
  L.push(`| Critério | ${OK} | ${WARN} | ${MISS} | % ${OK} |`);
  L.push(`|---|---:|---:|---:|---:|`);
  for (const c of CRITERIA) {
    const counts = { [OK]: 0, [WARN]: 0, [MISS]: 0 };
    for (const p of pages) counts[p.results[c]?.result ?? MISS]++;
    L.push(`| ${c} | ${counts[OK]} | ${counts[WARN]} | ${counts[MISS]} | ${total ? ((counts[OK] / total) * 100).toFixed(1) : "0.0"}% |`);
  }
  L.push("");
  const sims = pages.map((p) => p.results.text?.similarity).filter((x) => typeof x === "number");
  if (sims.length) L.push(`Similaridade de texto do \`<main>\`: mínima ${Math.min(...sims)}% · média ${(sims.reduce((a, b) => a + b, 0) / sims.length).toFixed(2)}%`, "");
  L.push(`## Páginas com ${MISS}`);
  L.push("");
  if (!withMiss.length) L.push("Nenhuma.");
  for (const p of withMiss) {
    const bad = CRITERIA.filter((c) => p.results[c]?.result === MISS);
    L.push(`- [\`${p.path}\`](#${anchor(p.path)}) — ${bad.join(", ")}`);
  }
  L.push("");
  if (withWarn.length) {
    L.push(`## Páginas só com ${WARN}`);
    L.push("");
    for (const p of withWarn) {
      const bad = CRITERIA.filter((c) => p.results[c]?.result === WARN);
      L.push(`- [\`${p.path}\`](#${anchor(p.path)}) — ${bad.join(", ")}`);
    }
    L.push("");
  }
  L.push(`## Detalhes por página`);
  L.push("");
  if (!pages.some((p) => CRITERIA.some((c) => p.results[c] && (p.results[c].result !== OK || p.results[c].note)))) L.push("Nenhuma diferença.", "");
  for (const p of pages) {
    const issues = CRITERIA.filter((c) => p.results[c] && p.results[c].result !== OK);
    const notes = CRITERIA.filter((c) => p.results[c]?.note);
    if (!issues.length && !notes.length) continue;
    L.push(`### ${p.path}`);
    L.push(`<a id="${anchor(p.path)}"></a>`);
    L.push("");
    L.push(`Antigo: \`${p.oldFile}\` · Novo: ${p.chain.map((c) => `${c.status} \`${c.url}\``).join(" → ") || "—"}`);
    L.push("");
    for (const c of issues) {
      const r = p.results[c];
      L.push(`- ${r.result} **${c}**`);
      if (r.detail) L.push("", "  ```", ...r.detail.split("\n").map((l) => "  " + l), "  ```");
      if (r.note) L.push(`  - nota: ${r.note}`);
    }
    for (const c of notes.filter((c) => !issues.includes(c))) L.push(`- ${OK} **${c}** — ${p.results[c].note}`);
    L.push("");
  }
  const perfect = pages.filter((p) => CRITERIA.every((c) => p.results[c]?.result === OK));
  if (perfect.length) {
    L.push(`## Páginas 100% ${OK} (${perfect.length})`);
    L.push("");
    L.push(perfect.map((p) => `\`${p.path}\``).join(" · "));
    L.push("");
  }
  L.push(`---`);
  L.push(`Legenda: ${OK} igual · ${WARN} diferente · ${MISS} faltando. Critérios: ver cabeçalho de \`migration/tools/parity-check.mjs\`.`);
  return L.join("\n") + "\n";
}
const anchor = (path) => "p-" + (path === "/" ? "home" : path.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, ""));

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
async function main() {
  const args = parseArgs(process.argv.slice(2));
  const started = new Date();
  const baseHost = new URL(args.base).hostname;
  const internalHosts = new Set([OLD_HOST, baseHost, ...args.siteHosts]);
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    try {
      internalHosts.add(new URL(process.env.NEXT_PUBLIC_SITE_URL).hostname);
    } catch {}
  }

  const urls = readFileSync(join(SOURCE, "urls.txt"), "utf8").split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
  let paths = [...new Set(urls.map(pathFromUrl))];
  paths.push(NOT_FOUND_PATH);
  if (args.only.length) paths = paths.filter((p) => args.only.some((o) => p === o || p.startsWith(o.replace(/\/+$/, "") + "/") || (o === "/" && p === "/")));
  if (!paths.length) throw new Error("Nenhum caminho após o filtro --only");

  console.log(`parity-check: ${paths.length} caminhos · base ${args.base} · concorrência ${args.concurrency}`);
  let done = 0;
  const pages = await pool(paths, args.concurrency, async (path) => {
    const oldFile = snapshotFile(path);
    const oldAbs = join(SOURCE, "html", oldFile);
    const expectedStatus = path === NOT_FOUND_PATH ? 404 : 200;
    let oldP = null;
    if (existsSync(oldAbs)) oldP = extractPage(readFileSync(oldAbs, "utf8"), internalHosts);
    const fetched = await fetchChain(args.base, path, args.timeout);
    const newP = fetched.html != null ? extractPage(fetched.html, internalHosts) : null;
    let results;
    if (!oldP) {
      results = Object.fromEntries(CRITERIA.map((c) => [c, { result: WARN, detail: `snapshot ausente: ${oldFile}` }]));
    } else {
      results = compare(oldP, newP, { expectedStatus, chain: fetched.chain, error: fetched.error, base: args.base, allowLovableCanonical: args.allowLovableCanonical });
    }
    done++;
    const bad = Object.values(results).filter((r) => r.result === MISS).length;
    const warn = Object.values(results).filter((r) => r.result === WARN).length;
    process.stdout.write(`  [${String(done).padStart(3)}/${paths.length}] ${bad ? MISS : warn ? WARN : OK} ${path}${bad ? ` (${bad}❌)` : ""}${warn ? ` (${warn}⚠️)` : ""}\n`);
    const strip = (p) => p && { ...p, text: undefined, textWords: words(p.text).length };
    return { path, oldFile, expectedStatus, chain: fetched.chain, error: fetched.error, results, old: strip(oldP), new: strip(newP) };
  });

  mkdirSync(args.out, { recursive: true });
  const mdPath = join(args.out, `${args.name}.md`);
  const jsonPath = join(args.out, `${args.name}.json`);
  writeFileSync(mdPath, buildMarkdown(pages, args, started), "utf8");
  const summary = {};
  for (const c of CRITERIA) {
    summary[c] = { [OK]: 0, [WARN]: 0, [MISS]: 0 };
    for (const p of pages) summary[c][p.results[c]?.result ?? MISS]++;
  }
  writeFileSync(jsonPath, JSON.stringify({ base: args.base, generatedAt: started.toISOString(), only: args.only, allowLovableCanonical: args.allowLovableCanonical, total: pages.length, summary, pages }, null, 2), "utf8");

  const anyMiss = pages.some((p) => Object.values(p.results).some((r) => r.result === MISS));
  console.log(`\nRelatório: ${mdPath}\nDados:     ${jsonPath}`);
  for (const c of CRITERIA) console.log(`  ${c.padEnd(15)} ${OK} ${summary[c][OK]}  ${WARN} ${summary[c][WARN]}  ${MISS} ${summary[c][MISS]}`);
  process.exitCode = anyMiss ? 1 : 0;
}

main().catch((e) => {
  console.error(e?.stack || e);
  process.exitCode = 2;
});
