# Briefing comum — subagents da Fase 2

Leia também `CLAUDE.md` e `docs/PLANO.md`. Projeto: `C:\Users\enzoa\Desktop\Projetos\Sites\dra marcela`.

## Objetivo
Clonar o site https://dra-marcela-verbena.lovable.app/ **com fidelidade 1:1** (texto, estrutura,
classes Tailwind, ordem das seções, alt das imagens, metadados) em Next.js, com SEO técnico impecável.

## Stack (já instalada — NÃO rode `npm install`, exceto o agente E)
- Next.js **16.4.6**, App Router, TypeScript, Tailwind v4, `cacheComponents: true`,
  `partialPrefetching: false`. **Esta versão tem APIs novas**: antes de usar qualquer API do Next,
  consulte `node_modules/next/dist/docs/` (ver `AGENTS.md`).
- `lucide-react` (mesmos ícones do original: ArrowRight, MessageCircle, MapPin, Instagram, Menu, X…).
- `@portabletext/react` para o corpo dos artigos.

## Referências do site original (somente leitura, em `migration/source/`)
- `pretty/<página>.html` — **HTML formatado do `<body>`** de cada URL (fonte principal para markup/classes/texto).
  Nomes: `home.html`, `sobre.html`, `areas__sono.html`, `artigos__<slug>.html` etc.
- `html/<página>.html` — HTML bruto completo, incluindo `<head>` (title, description, og:*, canonical) e
  JSON-LD (`<script type="application/ld+json">`). Use para copiar metadados exatos.
- `js/*.js` — chunks originais (minificados, mas legíveis): um por rota (`sobre-*.js`, `agendar-*.js`,
  `artigos.index-*.js`, `artigos._slug-*.js`, `areas._slug-*.js`, …). Use para entender **lógica e
  estados interativos** (filtros, busca, accordions, condicionais) que o HTML estático não mostra.
- `content.json` — dados originais (64 artigos, 13 áreas). Na app, os dados vêm de `@/lib/content`.

## O que já existe (use, não recrie)
- `lib/site.ts` — `site`, `doctor`, `clinic`, `whatsappUrl()`, `absoluteUrl()`, `mainNav`, `SITE_URL`.
- `lib/seo/metadata.ts` — **`buildMetadata()`**: toda página exporta `metadata`/`generateMetadata` via ele.
  O root layout usa `title.template = "%s"` → passe o `<title>` final exatamente como no original.
- `lib/seo/jsonld.ts` — builders `graph()`, `websiteNode()`, `physicianNode()`, `clinicNode()`,
  `webPageNode()`, `breadcrumbNode()`, `itemListNode()`, `articleNodes()`, `faqNode()`.
  Renderize com `<JsonLd data={graph(...)} />` (`components/seo/JsonLd.tsx`).
  Replique os tipos de JSON-LD que o original tem naquela página; melhorias são bem-vindas
  (ex.: FAQPage, BreadcrumbList), mas nunca remova algo que o original tinha.
- `components/layout/PageHero.tsx` (hero padrão), `components/layout/Breadcrumb.tsx` (+ `simpleCrumbs()`;
  já emite JSON-LD BreadcrumbList — não duplique no graph da página),
  `components/articles/ArticleCard.tsx`. Header/Footer já estão no layout `app/(site)/layout.tsx`.
- `lib/content` — `getAreas()`, `getArea(slug)`, `getArticleSummaries()`, `getArticle(slug)`,
  `getArticlesByArea(areaSlug)`. Tipos em `lib/content/types.ts`. Já usam `'use cache'` + tags.
- Imagens locais em `public/images/`: `marcela-portrait.jpg` (1280×1920), `marcela-stool.png` (1086×1448),
  `marcela-office.jpg` (1080×1920), `relive-logo.jpg` (941×961). OG padrão: `/og/og-dra-marcela-verbena.png`.

## Padrão VERIFICADO de rota dinâmica (Next 16.4 + cacheComponents)
Ver `app/(site)/areas/[slug]/page.tsx` (protótipo). Regras:
- `generateStaticParams()` lista todos os slugs; `await params` **no topo** do componente (sem Suspense);
  slug inexistente → `notFound()` (gera 404 real).
- **NÃO** exportar `dynamic`, `dynamicParams`, `revalidate` (incompatíveis com cacheComponents).
- Não usar `cookies()`/`headers()`/`searchParams` em páginas de conteúdo (quebram o estático).
  Filtros/busca da listagem de artigos devem ser client-side.

## Regras de implementação
- Server Components por padrão; `"use client"` só no menor componente interativo possível.
- Links internos com `next/link`; externos com `<a>` (manter `href` igual ao original).
- Imagens com `next/image` (width/height reais, `sizes` adequado, `priority` só na imagem LCP/hero).
- Copie o texto **exatamente** (acentos, “aspas”, —, ™, `<em>`, `<strong>`). Não reescreva conteúdo.
- Copie as classes Tailwind do `pretty/*.html` sem "melhorar" o design.
- Escopo: crie/edite **somente** os arquivos do seu escopo. Se precisar mudar algo compartilhado
  (lib/, components/layout, components/seo), **não mude** — descreva no relatório.
- **Não rode** `next build`, `next dev`, `next start` nem `npm install` (outros agentes trabalham em
  paralelo na mesma pasta). Valide com:
  - `npx tsc --noEmit -p .` (ignore erros de arquivos fora do seu escopo)
  - `npx eslint <seus arquivos>`
- Não faça commits.

## Relatório final (curto)
1. Arquivos criados/alterados. 2. Desvios em relação ao original e por quê. 3. Pendências ou pedidos de
mudança em arquivos compartilhados. 4. Qualquer comportamento do original que você não conseguiu replicar.
