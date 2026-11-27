/* eslint-disable @typescript-eslint/no-require-imports -- script CommonJS de migração */
// Extrai os arrays de dados (areas, articles) do bundle Vite do site Lovable.
// Uso: node extract-bundle.js <bundle.js> <saida.json>
const fs = require('fs');
const s = fs.readFileSync(process.argv[2], 'utf8');

function grab(start) {
  let d = 0, q = null;
  for (let i = start; i < s.length; i++) {
    const ch = s[i];
    if (q) {
      if (ch === '\\') { i++; continue; }
      if (ch === q) q = null;
      else if (q === '`' && ch === '$' && s[i + 1] === '{') throw new Error('template expr at ' + i);
      continue;
    }
    if (ch === '"' || ch === "'" || ch === '`') { q = ch; continue; }
    if (ch === '[' || ch === '{') d++;
    else if (ch === ']' || ch === '}') { d--; if (d === 0) return s.slice(start, i + 1); }
  }
  throw new Error('unterminated');
}

const markers = { areas: '[{slug:`emagrecimento-e-saude-metabolica`', articles: '[{slug:`seu-corpo-ainda-responde`' };
const out = {};
for (const [name, marker] of Object.entries(markers)) {
  const st = s.indexOf(marker);
  if (st < 0) { console.log(name, 'not found'); continue; }
  const txt = grab(st);
  out[name] = Function('return ' + txt)();
  console.log(name, out[name].length, 'itens; depois do array:', JSON.stringify(s.slice(st + txt.length, st + txt.length + 120)));
}
fs.writeFileSync(process.argv[3], JSON.stringify(out, null, 2));
