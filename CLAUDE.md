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
- `migration/tools/extract-bundle.js` — extrator do bundle.
- `migration/reports/parity.md` — resultado da comparação antigo × novo (gerado na fase 3).
- `docs/PLANO.md` — plano mestre, schemas, checklist de SEO, pendências.

## Status
- [x] Fase 0 — Inventário e snapshot do site atual (27/11/2026)
- [ ] Fase 1 — Fundação (Next.js, tokens, layout, Sanity, helpers SEO)
- [ ] Fase 2 — Construção paralela (subagents A–F)
- [ ] Fase 3 — Verificação de paridade, Lighthouse, JSON-LD
- [ ] Fase 4 — Publicação (Vercel, domínio, Search Console, despublicar Lovable)
- [ ] Comparação com o código-fonte Lovable quando a cliente liberar acesso (PLANO §7)

## Comparação futura com o código-fonte original
Quando o código do Lovable chegar: colocar em `migration/lovable-src/`, seguir `docs/PLANO.md` §7 e
registrar aqui o que está igual e o que falta (estados interativos, animações, rotas ocultas, etc.).
