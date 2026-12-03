# Sanity — configuração do painel da cliente

O site funciona **sem** Sanity: enquanto `NEXT_PUBLIC_SANITY_PROJECT_ID` não estiver definido, o
conteúdo vem de `content/seed/content.json` (`lib/content/local.ts`) e `/studio` mostra o aviso
“Painel ainda não configurado”. Quando as variáveis forem preenchidas, `lib/content/index.ts` passa
a usar `lib/sanity/source.ts` automaticamente — nenhuma página precisa mudar.

## O que já está pronto no código

| Peça | Onde |
| --- | --- |
| Studio embutido em `/studio` (fora do grupo `(site)`: sem header/footer, `noindex`) | `app/studio/[[...tool]]/` |
| Configuração do Studio (pt-BR, menu, singleton, Vision só para admin) | `sanity.config.ts`, `sanity/structure.ts` |
| Schemas: `article`, `area`, `cluster`, `author`, `siteSettings` (+ `seo`, `blockContent`, `faqItem`, `referenceItem`, `imageWithAlt`) | `sanity/schemaTypes/` |
| Client de leitura (`useCdn: false`, `perspective: "published"`, sem token) | `lib/sanity/client.ts` |
| Publicação automática pela planilha do Google (`/api/publicar`) | `docs/PUBLICACAO-AUTOMATICA.md` |
| Consultas GROQ e fonte de conteúdo (mesmo contrato de `lib/content/types.ts`) | `lib/sanity/queries.ts`, `lib/sanity/source.ts` |
| Helper de imagens `urlFor()` (já com `auto=format`) | `lib/sanity/image.ts` |
| Importação do conteúdo original | `migration/tools/import-to-sanity.ts` |

## Passo a passo (uma vez)

### 1. Login e criação do projeto

```bash
npx sanity login            # abre o navegador; entre com Google/GitHub/e-mail
npx sanity projects create  # ou crie em https://www.sanity.io/manage → "Create project"
```

- Nome: `Dra. Marcela Verbena`. Plano: **Free**.
- Dataset: **`production`**, visibilidade **pública** (o site lê sem token; rascunhos nunca são
  públicos). Se o projeto foi criado pelo painel web, crie o dataset com
  `npx sanity dataset create production --visibility public`.
- Anote o **Project ID** (em sanity.io/manage → projeto → topo da página).

### 2. Variáveis de ambiente

Copie `.env.example` para `.env.local` e preencha:

```env
NEXT_PUBLIC_SANITY_PROJECT_ID=abc123de
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2026-11-01
SANITY_API_WRITE_TOKEN=sk...        # passo 4
SANITY_REVALIDATE_SECRET=...        # passo 6 (gere com: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))")
```

Na **Vercel** (Settings → Environment Variables), cadastre `NEXT_PUBLIC_SANITY_PROJECT_ID`,
`NEXT_PUBLIC_SANITY_DATASET`, `NEXT_PUBLIC_SANITY_API_VERSION` e `SANITY_REVALIDATE_SECRET`
(Production e Preview). `SANITY_API_WRITE_TOKEN` **também** vai para a Vercel: além da importação, é usado pela
publicação automática (`/api/publicar`), junto com `PUBLISH_API_KEY` (ver `docs/PUBLICACAO-AUTOMATICA.md`). Variáveis `NEXT_PUBLIC_*` entram no build: depois de
alterá-las, faça um novo deploy.

### 3. CORS (obrigatório para o Studio em /studio)

Em sanity.io/manage → projeto → **API → CORS origins → Add CORS origin**, marcando
**Allow credentials** em todas:

- `http://localhost:3000`
- `https://<domínio-definitivo>` (ex.: `https://www.dramarcelaverbena.com.br`)
- `https://<projeto>.vercel.app` (se for usar o Studio na URL da Vercel)

Pela CLI: `npx sanity cors add https://www.seudominio.com.br --credentials`

### 4. Token de escrita (só para a importação)

sanity.io/manage → projeto → **API → Tokens → Add API token** → nome `importacao`, permissão
**Editor**. Copie para `SANITY_API_WRITE_TOKEN` no `.env.local`. Depois da migração você pode
apagar o token.

### 5. Importar o conteúdo do site antigo

```bash
npm run sanity:import:dry   # valida sem gravar: deve mostrar 64 artigos, 13 áreas, 10 clusters
npm run sanity:import       # grava no dataset (lê .env.local)
```

O script cria, com `_id` determinístico e `createOrReplace` (em transações de 20 documentos):

- `author-marcela-verbena` (dados de `doctor` em `lib/site.ts` + foto `public/images/marcela-portrait.jpg`)
- (IDs sem ponto de propósito: no Sanity, `_id` com `.` fica privado e o site, que lê sem token, não o enxerga.)
- `siteSettings` (dados de `clinic`/`site` + logo `relive-logo.jpg` + OG padrão `public/og/og-dra-marcela-verbena.png`)
- `area-<slug>` × 13 (`order` = posição original; `saude-intestinal-e-inflamacao` com `showOnHome: false`)
- `cluster-1` … `cluster-10` (nome “Cluster N”; pilar = `pillarSlug` mais frequente do grupo; o 9 fica vazio)
- `article-<slug>` × 64 — `sections` convertidas para Portable Text exatamente como em
  `lib/content/local.ts` (`h2` + parágrafos), `order` = índice original (0–63), refs para área,
  cluster, artigo-pilar e revisora; datas, slugs e `medicalReviewStatus` preservados.

É **idempotente** (pode rodar de novo sem duplicar), mas **sobrescreve** as edições feitas no Studio
nesses documentos. Use só na migração inicial.

Depois, abra `http://localhost:3000/studio` e confira.

### 6. Webhook de revalidação (conteúdo publicado aparece no site em segundos)

O site é estático (prerenderizado) e cada consulta tem uma tag de cache (`articles`,
`article:<slug>`, `areas`, `area:<slug>`). A rota `/api/revalidate` (implementada pelo Agente F)
verifica a assinatura e chama `revalidateTag` conforme o `_type`/`slug` recebidos.

sanity.io/manage → projeto → **API → Webhooks → Create webhook**:

| Campo | Valor |
| --- | --- |
| Name | `Revalidar site` |
| URL | `https://<domínio-definitivo>/api/revalidate` |
| Dataset | `production` |
| Trigger on | **Create**, **Update**, **Delete** |
| Filter | `_type in ["article", "area", "cluster", "author", "siteSettings"]` |
| Projection | `{_type, "slug": slug.current}` |
| Status | Enabled |
| HTTP method | `POST` |
| API version | `v2025-02-19` (ou mais recente) |
| Drafts | **desligado** (só documentos publicados) |
| Versions | **desligado** |
| Secret | o mesmo valor de `SANITY_REVALIDATE_SECRET` |

O corpo enviado fica `{ "_type": "article", "slug": "sono-oficina-do-corpo" }` (`slug` é `null`
para `cluster`, `author` e `siteSettings`), e o Sanity assina com o header
`sanity-webhook-signature` usando o Secret. Para testar: publique uma alteração no Studio e veja
em **Webhooks → Revalidar site → Attempts log** se a resposta foi `200`.

> Mudar o slug de um artigo publicado quebra a URL antiga (e o ranqueamento). Se for
> inevitável, cadastre um redirect 301 antes de publicar.

### 7. Convidar a cliente

sanity.io/manage → projeto → **Members → Invite members** → e-mail da Dra. Marcela, papel
**Editor** (pode criar, editar e publicar conteúdo; não mexe em tokens, CORS, webhooks nem
cobrança). O plano Free inclui até 20 usuários. Ela acessa o painel em
`https://<domínio-definitivo>/studio`.

## Como o conteúdo é organizado no Studio

- **Configurações do site** — documento único (não pode ser duplicado nem excluído).
- **Artigos com revisão médica pendente** — em destaque no topo; enquanto “Pendente”, o artigo
  mostra “Conteúdo em revisão editorial e médica.”. Ao marcar “Revisado”, a data da revisão passa a
  ser obrigatória.
- **Todos os artigos (ordem do site)**, **por data de publicação**, **revisados** e **por área**.
- **Áreas de atuação**, **Grupos temáticos (clusters)**, **Autoras / revisoras**.

### Editor de artigos (painel de publicação)

Cada artigo abre com três abas no topo:

| Aba | O que faz |
| --- | --- |
| **Editar** | Formulário dividido em grupos: *Principal* (título, endereço, resumo), *Tópicos*, *Perguntas frequentes*, *Referências científicas*, *Organização*, *Revisão médica e datas*, *SEO*. |
| **Prévia** | Mostra o rascunho como vai ficar no site: área, título, resumo, aviso de revisão, sumário, tópicos (com “Resposta rápida” em destaque), FAQ e referências. Botão “Abrir no site” quando já publicado. |
| **Checklist** | Lista o que falta antes de publicar (vermelho = incompleto; amarelo = sugestão de qualidade/SEO), atualizada enquanto se edita. Regras em `sanity/lib/articleChecks.ts`. |

- **Tópicos** (`sections`, tipo `articleSection`): cada um tem *Título do tópico* (vira o H2 e um item
  do sumário no site) e *Texto do tópico* (parágrafos, H3, citação, listas, links e imagens com alt).
  Arrastar reordena. Um tópico chamado “Resposta rápida” vira o card de resumo em destaque.
  O site achata os tópicos em `h2` + blocos (`lib/sanity/source.ts#topicsToBody`), no mesmo
  formato da fonte local — o HTML dos 64 artigos importados é idêntico ao da fonte local.
- **Artigo novo** já começa com o tópico “Resposta rápida” e revisão “Pendente”.
- **Publicar** preenche a *Data de publicação* com a data de hoje se estiver vazia
  (`sanity/actions/publishWithDates.ts`).
- **SEO → Imagem de compartilhamento** vira o og:image do artigo (recortada em 1200×630 respeitando o
  ponto de foco) e **Esconder do Google** aplica `noindex` e tira o artigo do sitemap.

Validações: slug obrigatório e único; alt obrigatório em toda imagem; “Título para o Google” com
contador e aviso acima de 60 caracteres; “Descrição para o Google” com contador e aviso acima de
160 (avisos não bloqueiam a publicação); links do texto aceitam caminhos internos (`/artigos/...`)
ou `https://`.

### Ordem dos artigos

A lista de artigos segue o campo **`order`** (crescente). A importação grava o índice original
(0–63), preservando exatamente a ordem editorial do site antigo. Artigos **sem** `order` (novos,
criados sem preencher o campo) vão para o **fim**, do mais recente para o mais antigo
(`datePublished` desc, depois data de criação). Para pôr um artigo novo no topo, use um número
negativo (ex.: `-1`). Ver `lib/sanity/queries.ts`.

Áreas seguem `order` crescente (importadas com 0–12); sem `order`, vão para o fim em ordem
alfabética.

## Imagens em WebP/AVIF

O Sanity guarda o **arquivo original** (JPG/PNG) e o CDN `cdn.sanity.io` gera variações sob demanda.
`urlFor()` em `lib/sanity/image.ts` sempre adiciona `auto=format`, então o CDN entrega **AVIF ou WebP**
a todo navegador que aceita (todos os atuais), e só cai para o formato original em navegadores
antigos. Combinado com `next/image` (`images.formats = ["image/avif", "image/webp"]` e
`cdn.sanity.io` liberado em `next.config.ts`), isso atende ao requisito “toda imagem em WebP” sem a
cliente precisar converter nada antes do upload.

```ts
import { urlFor } from "@/lib/sanity/image";
const src = urlFor(image).width(1200).height(630).fit("crop").url();
// https://cdn.sanity.io/images/<id>/production/<hash>-1200x630.jpg?w=1200&h=630&fit=crop&auto=format
```

## Notas técnicas

- `/studio` é client-only: `Studio.tsx` carrega o Studio com `next/dynamic({ ssr: false })`, então o
  pacote `sanity` nunca roda no servidor nem entra no bundle das páginas do site. A página não lê
  params/cookies/headers e não exporta `dynamic`/`revalidate` (compatível com `cacheComponents`).
- Leitura sempre com `perspective: "published"` (rascunhos nunca vazam) e pela API **ao vivo**
  (`useCdn: false`): o cache é o do Next (`'use cache'` + `cacheTag` em `lib/content/index.ts`), e o
  Sanity só é consultado no build e ao revalidar. Com a API CDN, a revalidação logo após publicar
  pegava a lista antiga (o CDN levou mais de 20 s em teste) e a página ficava em cache sem o artigo.
- Artigos: `seo.ogImage` e `seo.noindex` fazem parte do contrato (`ogImage`, `noindex` em
  `lib/content/types.ts`). Em áreas eles ainda não são usados.
- Imagens no texto: a consulta expande `asset->{url, metadata{dimensions, lqip}}` e
  `components/articles/ArticleBody.tsx` as renderiza com `next/image`.
- As consultas ao Sanity usam `cache: "no-store"` (`lib/sanity/source.ts`): o cache fica só no
  `'use cache'`. Com o cache de fetch do Next, respostas antigas ficavam em `.next/cache/fetch-cache`
  e eram reaproveitadas no build seguinte (inclusive na Vercel, que restaura esse cache).
- Documentos antigos com o campo `body` (corpo único) continuam funcionando: sem `sections`, o site usa `body`.
