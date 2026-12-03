# Site Dra. Marcela Verbena — reconstrução

Reconstrução do site https://dra-marcela-verbena.lovable.app/ (feito no Lovable: TanStack Start +
Vite + Tailwind v4 + shadcn, conteúdo hardcoded no bundle). Médica, CRM-SP 121036, Relive Med Clinic
(Campinas). **Objetivo nº 1 da cliente: ranquear no Google com os artigos do blog.**

Plano completo, fases e divisão de subagents: **`docs/PLANO.md`** (ler antes de qualquer trabalho).

## Stack (decidida — não rediscutir)
- Next.js (App Router, TypeScript), Server Components por padrão, SSG + revalidação por tag.
- Sanity (plano Free) como CMS; Studio embutido em `/studio`. **Sem Supabase.**
- Imagens: Sanity Assets/CDN (`auto=format` → WebP/AVIF) + `next/image`.
- Tailwind CSS v4 com os tokens do site original (ver `docs/PLANO.md` §3).
- Deploy na Vercel com domínio próprio (`NEXT_PUBLIC_SITE_URL`).

## Regras do projeto
- **Fidelidade primeiro**: o visual e o texto devem replicar o site atual. Referência oficial:
  `migration/source/html/*.html` (HTML SSR de todas as 88 URLs). Copie as classes Tailwind de lá.
- **Conteúdo migrado como está** (decisão do usuário): não reescrever nem "corrigir" artigos.
  Preservar slugs, datas, `medicalReviewStatus` (pendente → "Conteúdo em revisão editorial e médica.").
- **URLs idênticas** às atuais (`migration/source/urls.txt`). Nunca mudar um slug sem redirect 301.
- Nunca usar o domínio `lovable.app` em canonical/OG/sitemap; sempre `NEXT_PUBLIC_SITE_URL`.
- Todo metadado via `lib/seo/metadata.ts`; todo JSON-LD via `lib/seo/jsonld.ts`.
- Imagens sempre com `alt` descritivo; `priority` só no hero.
- Compliance médico (CFM 2.336/2023): manter CRM visível, aviso médico, sem promessa de resultado,
  sem se apresentar como especialista (ela não tem RQE — só pós-graduações).
- `migration/source/` é snapshot imutável — não editar.
- Idioma do código: inglês; textos/UI: pt-BR. Responder ao usuário em português.

## Mapa
- `migration/source/content.json` — 64 artigos + 13 áreas extraídos do bundle original.
- `migration/tools/extract-bundle.cjs` — extrator do bundle.
- `migration/reports/parity.md` — resultado da comparação antigo × novo (gerado na fase 3).
- `docs/PLANO.md` — plano mestre, schemas, checklist de SEO, pendências.

## Decisões técnicas (Fase 1)
- Next.js **16.4.6** com `cacheComponents: true` e **`partialPrefetching: false`** (de propósito: com ele
  ligado, slug inexistente devolvia 200 + shell na 1ª visita = soft 404. Desligado → 404 real e HTML completo).
- Rotas `[slug]`: `generateStaticParams` + `await params` no topo + `notFound()`. Nada de `dynamicParams`.
- Conteúdo via `lib/content` (`'use cache'` + `cacheTag`). Sem env do Sanity → fonte local
  `content/seed/content.json`; com `NEXT_PUBLIC_SANITY_PROJECT_ID` → `lib/sanity/source.ts`.
- Imagens fixas do layout em `public/images/` servidas por `next/image` (AVIF/WebP automático).
- Porta 3123 está ocupada por outro projeto local; use outra (ex.: 4800) para `next start`.
- O site original usa **™** (não ®) em "Responsividade Biológica™".
- Briefing dos subagents: `docs/AGENT-BRIEF.md`.

## Status
- [x] Fase 0 — Inventário e snapshot do site atual (27/11/2026)
- [x] Fase 1 — Fundação (Next.js, tokens, layout, camada de conteúdo, helpers SEO) — commit `2a7292f`
- [x] Fase 2 — Construção paralela (subagents A–G) — todas as 88 URLs + 404 + Studio + webhook
- [x] Fase 3 — Verificação (27/11/2026):
  - Paridade (`node migration/tools/parity-check.mjs --base http://localhost:4800`): 89/89 páginas,
    **0 ❌**, texto 100% idêntico, title/description/canonical/H1-H3/JSON-LD 100%.
    3 ⚠️ intencionais: og:image da home (corrigida p/ OG 1200×630), logo Relive .jpg, 404 com header/footer.
  - Baseline do original contra ele mesmo: `migration/reports/parity-baseline-lovable.md` (89/89 ✅).
  - Lighthouse mobile (local, simulado): home 93, área 90+, artigo 95; SEO 100, Best Practices 100,
    A11y 98–100, CLS 0. LCP ~3 s simulado em localhost → **remedir na Vercel** (meta < 2,5 s).
  - Screenshots desktop/mobile da home e de um artigo: visualmente idênticos ao original.
- [ ] Fase 4 — Publicação (Vercel, domínio, Search Console, despublicar Lovable)
- [ ] Comparação com o código-fonte Lovable quando a cliente liberar acesso (PLANO §7)

## Branch `redesign` (proposta visual, 29/11/2026)
Versão mais rica (animações, fotos sugeridas, seções novas) sobre o mesmo conteúdo/SEO. Na `redesign`
a regra "fidelidade primeiro" é substituída por `docs/REDESIGN-BRIEF.md`; o resumo para aprovação está
em `docs/redesign/README.md`. Primitivas: `components/ui/*`, `app/motion.css`, `RevealObserver`.
Layout v2 (banner/menu arredondados, bento; Bricolage Grotesque + Geist + Instrument Serif) com **paleta neutra** (marfim/areia/grafite/bronze-taupe) — sem verde/terracota e sem copiar a identidade da Relive (ver nota no topo de docs/REDESIGN-BRIEF.md). `master` continua sendo o clone 1:1.

## Pontos em aberto (para discutir com a cliente)
- **50 de 64 artigos estão `pendente`**: o original (e o clone, fielmente) não exibe datas nem
  `datePublished` no JSON-LD desses artigos → enfraquece SEO. Ao revisá-los no Sanity (status `revisado`
  + data de revisão), as datas passam a aparecer automaticamente.
- og:image de /sobre usa a foto vertical (1086×1448) como no original; trocar por OG 1200×630 se quiserem
  card de compartilhamento sem corte.
- `siteSettings`, `seo.ogImage`, `seo.noindex`, `reviewedBy` existem no Studio, mas ainda não estão no
  contrato `lib/content/types.ts` (as páginas usam `lib/site.ts`). Ligar quando a cliente quiser editar isso.
- Webhook usa `revalidateTag(tag, "max")` (stale-while-revalidate): a 1ª visita após publicar ainda vê a
  versão antiga. Trocar para `{ expire: 0 }` se quiserem atualização imediata.
- Sanity configurado (02/12/2026): projeto `ugmntz5c`, dataset `production` público, conteúdo importado. Falta: webhook, CORS do domínio, env na Vercel, convite da cliente (`docs/SANITY.md` §3, §6, §7).
- Publicação automática (02/12/2026): planilha Google → `POST /api/publicar` → Sanity (publicado, revisão
  "pendente", topo da lista). Ver `docs/PUBLICACAO-AUTOMATICA.md`. Na Vercel: `PUBLISH_API_KEY` e
  `SANITY_API_WRITE_TOKEN`. Artigos no Studio são estruturados em tópicos (`sections`), não `body`.
  Site lê o Sanity com `useCdn: false` (o CDN atrasava >20 s e a revalidação pegava dado velho).
- **Painel próprio `/painel`** (03/12/2026): a cliente achou o Studio confuso.
  - O painel é a interface oficial de edição; o Studio fica só para manutenção. Ver `docs/PAINEL.md`.
  - Login próprio (e-mail/senha, usuários `panel.user.*` privados no Sanity); todos com acesso total.
  - Rascunho/publicado no mesmo modelo do Studio; prévia real via `components/articles/ArticleView.tsx` (extraído da página
    de artigo, HTML idêntico nos 64 artigos).
  - Na Vercel: `PANEL_SESSION_SECRET`. Primeiro usuário: `npm run painel:usuario -- --email … --nome "…"`.
  - `@portabletext/editor` não suporta SSR (carregado com `next/dynamic` `ssr:false`).

## Comparação futura com o código-fonte original
Quando o código do Lovable chegar: colocar em `migration/lovable-src/`, seguir `docs/PLANO.md` §7 e
registrar aqui o que está igual e o que falta (estados interativos, animações, rotas ocultas, etc.).
