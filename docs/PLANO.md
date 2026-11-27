# Plano de reconstrução — Site Dra. Marcela Verbena

> Objetivo: clonar o site atual (Lovable) **com fidelidade visual e de conteúdo**, sobre uma base
> durável (Next.js + Sanity), com SEO técnico impecável e painel para a cliente publicar artigos.
> Prioridade de negócio: **ranquear no Google pelos artigos do blog.**

---

## 0. Inventário do site atual (CONCLUÍDO em 27/11/2026)

Site de origem: https://dra-marcela-verbena.lovable.app/

Stack detectada: TanStack Start (SSR) + Vite + Tailwind CSS v4.2 + shadcn/ui. Todo o conteúdo
(64 artigos + 13 áreas) fica hardcoded no bundle JS principal (766 KB, baixado por todo visitante).

Snapshot salvo em `migration/source/`:

| Arquivo | Conteúdo |
|---|---|
| `content.json` | `areas` (13) e `articles` (64) extraídos do bundle — **fonte da migração** |
| `html/*.html` | HTML SSR de todas as 88 URLs do sitemap + `404.html` (referência visual e de texto) |
| `urls.txt` / `sitemap.xml` | Lista oficial de URLs (todas devem existir no site novo, mesmo caminho) |
| `assets/` | Imagens originais (retrato, stool, office, logo Relive, OG) + favicon |
| `css/styles.css` | CSS compilado — tokens de cor/fonte (ver §3) |
| `migration/tools/extract-bundle.cjs` | Script que gerou o `content.json` |

### Rotas (14 templates, 88 URLs)
`/`, `/sobre`, `/abordagem`, `/responsividade-biologica`, `/areas-de-atuacao`, `/areas/[slug]` (13),
`/artigos`, `/artigos/[slug]` (64), `/relive-med-clinic`, `/agendar`, `/politica-de-privacidade`,
`/termos-de-uso`, `/aviso-medico`, 404.

### Modelo de dados atual
- **Área**: `slug, title, h1, short, paragraphs[]`
- **Artigo**: `slug, title, excerpt, cluster (1–10), pillarSlug, areaSlug, areaLinkOverride,
  medicalReviewStatus ('revisado'|'pendente'), medicalReviewDate, datePublished, dateModified,
  seoTitle, metaDescription, seoIntent, medicalConditionName, sections[{heading, body[]}],
  faq[{question, answer}], references[{label, url}]`
- 50 de 64 artigos estão `pendente` → exibem "Conteúdo em revisão editorial e médica." em vez do
  bloco "Revisão médica · Dra. Marcela…". **Replicar esse comportamento.**
- Área `saude-intestinal-e-inflamacao` existe e está no sitemap, mas não aparece na home.

---

## 1. Decisões de arquitetura (fechadas com o usuário)

| Tema | Decisão | Motivo |
|---|---|---|
| Framework | **Next.js (App Router, TypeScript, última versão estável)** | Pedido do usuário; SSG/ISR ideal p/ SEO |
| CMS | **Sanity (plano Free)**, Studio embutido em `/studio` | Uso estimado ~300 docs (limite 10k); sem Supabase |
| Imagens | **Sanity Assets + CDN** (`auto=format` → WebP/AVIF) + `next/image` | Atende "toda imagem em WebP" na entrega, sem pipeline próprio |
| Estilo | **Tailwind CSS v4** + mesmos tokens do site atual | Permite copiar classes do HTML original 1:1 |
| Hospedagem | **Vercel** + domínio próprio da cliente | — |
| Conteúdo dos artigos | **Migrar como está** (sem revisão de conteúdo) | Decisão do usuário |
| Supabase | **Não usado** | Sanity cobre conteúdo + imagens |

### O que vai para o Sanity (editável pela cliente)
- `article`, `area`, `author` (Dra. Marcela — E-E-A-T), `siteSettings` (singleton: WhatsApp,
  endereço, Instagram, CRM, textos de rodapé, OG padrão), `cluster` (nome + artigo pilar).

### O que fica em código na fase 1 (fidelidade primeiro)
- Textos das páginas institucionais (home, sobre, abordagem, responsividade, relive, agendar,
  legais). **Fase 5 opcional**: migrar para singletons do Sanity se a cliente quiser editar.

---

## 2. Estrutura do projeto

```
/                       (raiz do projeto Next.js)
├─ app/
│  ├─ (site)/           layout público (Header, Footer)
│  │  ├─ page.tsx                       home
│  │  ├─ sobre/ abordagem/ responsividade-biologica/ relive-med-clinic/ agendar/
│  │  ├─ areas-de-atuacao/page.tsx
│  │  ├─ areas/[slug]/page.tsx          generateStaticParams via Sanity
│  │  ├─ artigos/page.tsx
│  │  ├─ artigos/[slug]/page.tsx        generateStaticParams via Sanity
│  │  ├─ politica-de-privacidade/ termos-de-uso/ aviso-medico/
│  │  └─ not-found.tsx
│  ├─ studio/[[...tool]]/page.tsx       Sanity Studio embutido
│  ├─ api/revalidate/route.ts           webhook Sanity → revalidateTag
│  ├─ sitemap.ts  robots.ts  manifest.ts
│  └─ opengraph-image.tsx (fallback)
├─ components/          ui/ (botões, cards), layout/ (Header, Footer, Breadcrumb), seo/ (JsonLd)
├─ lib/
│  ├─ sanity/           client.ts, queries.ts (GROQ), image.ts, live/fetch com tags
│  ├─ seo/              metadata.ts (buildMetadata), jsonld.ts (builders tipados)
│  └─ site.ts           constantes (URL base via env NEXT_PUBLIC_SITE_URL)
├─ sanity/
│  ├─ schemaTypes/      article.ts, area.ts, author.ts, cluster.ts, siteSettings.ts, blocks/
│  ├─ sanity.config.ts  structure (singleton siteSettings), plugins
│  └─ env.ts
├─ migration/
│  ├─ source/           snapshot do site antigo (NÃO editar)
│  ├─ tools/            extract-bundle.cjs, import-to-sanity.ts, parity-check.ts
│  └─ reports/          saídas dos checks de paridade
├─ public/              favicon, imagens fixas do layout (se não forem para o Sanity)
├─ docs/PLANO.md        este arquivo
└─ CLAUDE.md
```

---

## 3. Design tokens (copiar exatamente para `app/globals.css`, `@theme`)

```css
--font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
--font-serif: "Cormorant Garamond", "Playfair Display", ui-serif, Georgia, serif;
--radius: .375rem;
--bone: oklch(98.5% .006 85);      /* background */
--sand: oklch(94.5% .014 80);      /* muted */
--champagne: oklch(90% .024 78);   /* secondary */
--graphite: oklch(24% .008 60);    /* foreground / primary */
--olive: oklch(50% .03 110);
--cocoa: oklch(32% .03 45);
--gold: oklch(68% .09 78);         /* accent / ring */
--muted-foreground: oklch(42% .012 60);
--border / --input: oklch(88% .012 78);
--card / --popover: oklch(100% 0 0);
--destructive: oklch(55% .2 27);
theme-color: #f7f4ec
```
- `.font-serif` tem `letter-spacing:-.01em; font-weight:400`.
- Fontes via `next/font/google`: Cormorant Garamond (300,400,500,600 + itálico 300,400) e Inter
  (300,400,500,600). **Não** usar `<link>` do Google Fonts (performance).
- Animações existentes: accordion-down/up (FAQ), enter/exit, pulse.
- Conferir o restante dos utilitários customizados em `migration/source/css/styles.css`.

---

## 4. Schemas Sanity (espelham o `content.json`)

**article**
- `title`*, `slug`* (único), `excerpt`*, `area` (ref → area), `areaLinkOverride` (string),
  `cluster` (ref → cluster), `isPillar` (bool) / `pillar` (ref → article),
- `medicalReviewStatus` (`revisado|pendente`, default `pendente`), `medicalReviewDate`,
  `reviewedBy` (ref → author), `datePublished`, `dateModified`,
- `body` (Portable Text: h2, h3, parágrafo, listas, links, negrito, citação, imagem com alt obrigatório),
- `faq[]` {question, answer}, `references[]` {label, url},
- `seo` {seoTitle (≤60), metaDescription (≤160), ogImage, noindex}, `seoIntent` (interno),
  `medicalConditionName`.
- Validações no Studio: contador de caracteres p/ title/description, alt obrigatório, slug único.

**area**: `title, slug, h1, short, paragraphs[] (ou Portable Text), order, showOnHome (bool), seo`.
**cluster**: `number, name, pillar (ref article)`.
**author**: `name, crm, credentials[], bio, photo, alumniOf, sameAs[]`.
**siteSettings** (singleton): `whatsapp, phoneE164, address{street, district, city, state, zip, geo},
instagram, clinicName, clinicUrl, footerTagline, disclaimer, defaultOgImage`.

Conversão na migração: `sections[{heading, body[]}]` → Portable Text (`h2` + blocos de parágrafo).
Datas e slugs preservados **exatamente**.

---

## 5. SEO — requisitos (checklist de aceite)

- [ ] Todas as 88 URLs existem com **o mesmo caminho** (sem trailing slash, igual ao atual).
- [ ] `title`, `description`, `canonical`, `h1` por página **iguais ou melhores** que os atuais
      (o parity-check compara).
- [ ] Canonical/OG/sitemap usam `NEXT_PUBLIC_SITE_URL` (domínio próprio, nunca lovable.app).
- [ ] Páginas estáticas (SSG) + revalidação por tag via webhook do Sanity ao publicar.
- [ ] `sitemap.ts` dinâmico com `lastModified` = `dateModified`; `robots.ts` apontando o sitemap;
      `/studio` e `/api` com `noindex`/disallow.
- [ ] JSON-LD (via `components/seo/JsonLd`):
  - global: `WebSite`, `Physician` (CRM, credenciais, alumniOf) ligado a `MedicalClinic`
    (endereço completo + CEP + geo + telefone + sameAs).
  - artigo: `Article`/`MedicalWebPage` + `author`/`reviewedBy` (Person), `datePublished`,
    `dateModified`, `about` (`medicalConditionName`), `FAQPage`, `BreadcrumbList`.
  - áreas e institucionais: `WebPage` + `BreadcrumbList`.
- [ ] OG image 1200×630 correta em todas as páginas (corrigir bug atual da home que usa retrato
      vertical declarando 1200×630).
- [ ] `next/image` em tudo, `priority` só na imagem do hero, `sizes` corretos, alt descritivo.
- [ ] Core Web Vitals: LCP < 2,0 s mobile, CLS < 0,05, JS mínimo (Server Components por padrão).
- [ ] Lighthouse ≥ 95 em Performance/SEO/Acessibilidade/Boas práticas (home, 1 área, 1 artigo).
- [ ] Links internos: artigo → área, artigo → pilar do cluster, relacionados do mesmo cluster
      (mesma lógica do site atual), áreas → artigos relacionados.
- [ ] 404 real (status 404) com `noindex`.
- [ ] `lang="pt-BR"`, `theme-color`, favicon, manifest.
- [ ] Sem selo "Edit with Lovable".
- [ ] Link do WhatsApp com mensagem pré-preenchida (`?text=`) — confirmar texto com a cliente.
- [ ] Analytics (GA4 ou Vercel Analytics) + banner LGPD — **confirmar com a cliente antes**.

---

## 6. Execução com subagents

### Fase 1 — Fundação (agente principal, sequencial — bloqueia o resto)
1. Scaffold Next.js (`create-next-app --ts --tailwind --app --eslint --yes`), sem `src/`.
2. `globals.css` com os tokens do §3; fontes com `next/font`.
3. Layout público: `Header` (nav + CTA "Agendar consulta" + menu mobile), `Footer`, `Breadcrumb`,
   `PageShell` — copiando a marcação de `migration/source/html/home.html`.
4. Sanity: `npm create sanity@latest` embutido (precisa do login do usuário — ver §8), schemas do §4,
   `lib/sanity/*`, Studio em `/studio`, singleton `siteSettings`.
5. `lib/seo/metadata.ts` e `lib/seo/jsonld.ts` (API que os agentes da fase 2 vão consumir).
6. Commit inicial. **Só então disparar a fase 2.**

### Fase 2 — Construção em paralelo (subagents, cada um com escopo de arquivos exclusivo)

Regra para todos: **fidelidade 1:1** ao HTML de `migration/source/html/` (mesmas classes Tailwind,
mesma ordem de seções, mesmo texto, mesmos alt). Server Components por padrão. Usar os helpers de
SEO da fase 1. Não editar arquivos fora do escopo; se precisar de algo compartilhado, reportar.

| Agente | Escopo (arquivos) | Referência | Entrega |
|---|---|---|---|
| **A — Home** | `app/(site)/page.tsx`, `components/home/*` | `html/home.html` | Home idêntica |
| **B — Institucionais** | `sobre/`, `abordagem/`, `responsividade-biologica/`, `relive-med-clinic/`, `agendar/` | respectivos HTML | 5 páginas idênticas |
| **C — Áreas** | `areas-de-atuacao/`, `areas/[slug]/`, `components/areas/*` | `html/areas*.html` | Índice + template, dados do Sanity, artigos relacionados |
| **D — Blog** | `artigos/`, `artigos/[slug]/`, `components/articles/*` | `html/artigos*.html` | Listagem (incl. busca/filtro existentes), template com revisão médica/pendente, FAQ (accordion), referências, relacionados |
| **E — Migração** | `migration/tools/import-to-sanity.ts` | `content.json`, `assets/` | Script idempotente: content.json → NDJSON/mutations; upload das imagens; clusters; author; siteSettings |
| **F — SEO infra + legais** | `sitemap.ts`, `robots.ts`, `manifest.ts`, `opengraph-image`, `api/revalidate`, `not-found.tsx`, páginas legais | `sitemap.xml`, `html/politica*`, `termos*`, `aviso*`, `404.html` | Infra SEO completa + 3 legais + 404 |

Dependência: C e D precisam do import (E) para testar com dados reais — enquanto isso, usam
`content.json` via um adapter mock com o mesmo formato das queries GROQ.

### Fase 3 — Verificação (agente G + principal)
1. **parity-check** (`migration/tools/parity-check.ts`): para cada URL de `urls.txt`, compara
   snapshot antigo × build novo: status, title, description, canonical (ignorando domínio), H1,
   lista de H2, texto visível normalizado (diff), links internos, alts, tipos de JSON-LD.
   Saída: `migration/reports/parity.md` (✅ igual / ⚠️ diferente / ❌ faltando).
2. Screenshots lado a lado (desktop 1440 + mobile 390) de home, sobre, 1 área, artigos, 1 artigo.
3. Lighthouse mobile nas 3 páginas-chave; link checker; validação de JSON-LD (Rich Results).
4. Corrigir divergências → repetir até parity sem ❌.

### Fase 4 — Publicação
Vercel (env vars do Sanity + `NEXT_PUBLIC_SITE_URL`), webhook Sanity → `/api/revalidate`,
domínio próprio, Google Search Console (enviar sitemap; a verificação atual é
`google-site-verification=0fQb8xE455fq5jTqPqCnooqJZpCUuTBkCC-jNgiK8VA`), CORS do Sanity p/ o domínio.
**Despublicar o site Lovable** (ou redirecionar) para não gerar conteúdo duplicado.

### Fase 5 — Pós-lançamento (opcional)
Pré-visualização de rascunhos (Draft Mode + Presentation tool), páginas institucionais editáveis,
melhorias de conteúdo das áreas (FAQ, mais texto), revisão dos artigos pendentes.

---

## 7. Comparação com o código-fonte original (próxima sessão)

Quando a cliente liberar o acesso ao projeto Lovable (GitHub/ZIP):
1. Colocar o código em `migration/lovable-src/` (não versionar se tiver segredos).
2. Conferir se há algo **que o snapshot SSR não captura**: estados interativos (menu mobile,
   accordions, busca/filtro de artigos), animações, hover, rotas não listadas no sitemap,
   componentes condicionais, metadados por rota, `article.js` (confirmar que bate com `content.json`
   — mesma contagem e slugs), imagens não referenciadas, variáveis de ambiente, integrações.
3. Atualizar `migration/reports/parity.md` e a seção "Status" do `CLAUDE.md`.

---

## 8. Pendências do usuário / cliente
- [ ] Login no Sanity (`npx sanity login`) e criação do projeto/dataset `production`.
- [ ] Conta/projeto Vercel.
- [ ] Domínio próprio definido (e acesso ao DNS).
- [ ] Acesso ao código Lovable (para a etapa §7).
- [ ] Texto da mensagem pré-preenchida do WhatsApp.
- [ ] Decisão sobre Analytics + banner de cookies.
- [x] ~~Confirmar ® no INPI~~ — o site já usa **™** (verificado em 27/11/2026). Se registrarem a marca, trocar para ®.
- [ ] CEP da clínica e horário de atendimento (para o JSON-LD e SEO local).
