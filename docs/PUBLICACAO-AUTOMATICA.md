# Publicação automática: planilha do Google → site

Substitui o fluxo antigo do Lovable (gerar post → aprovar na planilha → mandar para o Lovable).

```
gerador de posts (IA/automação) ──preenche──▶ Planilha Google (uma linha por post)
                                                  │ cliente muda Status para “Aprovado”
                                                  ▼
                              script da planilha (integrations/google-sheets/publicar.gs)
                                                  │ POST /api/publicar  (chave secreta)
                                                  ▼
                 site: valida → converte → grava no Sanity (publicado) → atualiza o site
                                                  │
                             planilha recebe “Publicado” + link  (ou “Erro” + motivo)
```

- O post entra **publicado**, no **topo** da lista de artigos, com revisão médica **“Pendente”**
  (o site mostra “Conteúdo em revisão editorial e médica.”). Depois da revisão da Dra. Marcela,
  basta marcar “Revisado” + data no painel (`/studio`) — as datas passam a aparecer no artigo e no Google.
- Aparece no site em ~2–5 s: lista de artigos, página da área, sitemap e a página do artigo.
- Correções depois de publicado são feitas no painel (`/studio`). Reenviar a mesma linha não
  duplica: a planilha mostra “Erro — já existe um artigo com este endereço”.

## 1. Configuração no servidor (uma vez, no deploy)

Na Vercel (Settings → Environment Variables, Production e Preview):

| Variável | Valor |
| --- | --- |
| `PUBLISH_API_KEY` | chave da publicação (está no `.env.local`; para gerar outra: `node -e "console.log(require('crypto').randomBytes(24).toString('base64url'))"`) |
| `SANITY_API_WRITE_TOKEN` | token Editor do Sanity (está no `.env.local`) — agora **também** é necessário na Vercel |
| `NEXT_PUBLIC_SITE_URL` | domínio definitivo (o link devolvido à planilha usa este endereço) |

A chave dá poder de publicar no site: guarde-a só no script da planilha e na Vercel. Para trocá-la,
gere outra, atualize na Vercel (novo deploy) e em *Site → Configurar conexão* na planilha.

## 2. Configuração da planilha (uma vez)

1. Abra a planilha de posts no Google Sheets (ou crie uma nova).
2. **Extensões → Apps Script**. Apague o conteúdo de `Código.gs`, cole todo o arquivo
   `integrations/google-sheets/publicar.gs` e clique em **Salvar**.
3. Volte à planilha e recarregue a página. Aparece o menu **Site**.
4. **Site → Configurar planilha**: cria as colunas que faltarem, a lista de Status e a lista de Áreas.
5. **Site → Configurar conexão**: endereço do site (ex.: `https://www.dominio.com.br`) e a chave.
6. **Site → Ativar publicação automática**: o Google pede autorização (a conta que autoriza é a
   que “publica”). Pronto.

Colunas (a ordem é livre; o script acha pelo nome da linha 1):

| Coluna | Obrigatória | Observação |
| --- | --- | --- |
| **Status** | sim | Rascunho → **Aprovado** → Publicando… → Publicado / Erro |
| **Título** | sim | Vira o H1 e o endereço (`/artigos/titulo-sem-acentos`) |
| **Resumo** | sim | 1–2 frases; aparece na lista e no Google |
| **Área** | sim | Uma das 13 áreas do site (lista de opções na célula) |
| **Conteúdo** | sim | Texto no formato abaixo |
| Título para o Google | não | Até 60 caracteres. Vazio → “Título \| Dra. Marcela Verbena” |
| Descrição para o Google | não | Até 160 caracteres. Vazio → usa o Resumo |
| Endereço (slug) | não | Só se quiser um endereço diferente do gerado pelo título |
| Data de publicação | não | Vazio → data do dia da publicação |
| Resultado | — | Preenchida pelo script (sucesso, erros, sugestões) |
| Link | — | Preenchida pelo script |

**Site → Validar linha selecionada** confere uma linha sem publicar (o resultado aparece em Resultado).
O script também publica, a cada 5 minutos, linhas que outra automação tenha marcado “Aprovado”.

## 3. Formato da coluna “Conteúdo”

Markdown simples. Cada `##` é um **tópico** (subtítulo no site e item do sumário). Duas seções
especiais no fim: **Perguntas frequentes** e **Referências**.

```markdown
## Resposta rápida
Resumo direto em 2 a 4 frases. Aceita **negrito**, *itálico* e [links](https://exemplo.org).

## Primeiro tópico
Parágrafo. Linha em branco separa parágrafos.

### Subtítulo menor (opcional)
- item de lista
- outro item

1. passo numerado
2. outro passo

> Citação em destaque (opcional).

## Perguntas frequentes
### A pergunta termina com interrogação?
Resposta curta e direta, em um parágrafo.

### Outra pergunta?
Outra resposta.

## Referências
1. Autor A, Autor B. Título do estudo. Revista. 2023;12(3):45-67. https://doi.org/10.xxxx/xxxxx
2. Sociedade Brasileira de X. Diretriz de Y. 2022. https://www.exemplo.org.br/diretriz
```

Regras:
- Não repita o título com `#` no conteúdo (se vier, é ignorado).
- Texto antes do primeiro `##` vira um tópico “Introdução”.
- Perguntas também podem vir como `**Pergunta?**` ou `P: … / R: …`.
- Em referências, o último link da linha vira o link clicável; linhas sem link são aceitas.
- Links internos começam com `/` (ex.: `[sarcopenia](/artigos/o-que-e-sarcopenia)`).

O que **impede** publicar (Status vira “Erro”): falta título, resumo, área ou conteúdo; área que não
existe; nenhum tópico `##`; tópico sem texto; pergunta sem resposta é ignorada (vira sugestão);
endereço já usado por outro artigo. As **sugestões** (não impedem) são as mesmas da aba Checklist
do painel: menos de 3 tópicos, texto curto, sem perguntas, referências sem link, título/descrição longos.

## 4. Prompt para o gerador de posts

Qualquer automação/IA que preencha a planilha deve produzir as colunas acima. Prompt de referência:

> Escreva um artigo para o blog da Dra. Marcela Verbena (médica, CRM-SP 121036, Relive Med Clinic,
> Campinas) sobre: **{TEMA}**. Público: mulheres adultas leigas. Tom: acolhedor, claro, baseado em
> evidências, sem sensacionalismo.
>
> Regras obrigatórias (CFM 2.336/2023): não prometer resultados; não usar “especialista” nem
> “especialidade” para a Dra. (ela não tem RQE); não citar preços, antes/depois ou depoimentos;
> deixar claro que a avaliação é individual. Não invente estudos: cite apenas referências reais e
> verificáveis, com link para PubMed, DOI ou o site oficial da sociedade médica.
>
> Responda em JSON com as chaves: `titulo` (até 70 caracteres), `resumo` (1–2 frases, até 200
> caracteres), `area` (exatamente uma de: Composição corporal; Emagrecimento e saúde metabólica;
> Fadiga; Libido e saúde feminina; Longevidade e prevenção; Massa muscular; Menopausa e saúde da
> mulher; Nutrição; Resistência insulínica; Saúde hormonal; Saúde intestinal e inflamação; Sono e
> recuperação; Tireoide), `tituloGoogle` (até 60 caracteres), `descricaoGoogle` (até 155
> caracteres) e `conteudo` em Markdown: começa com `## Resposta rápida` (2–4 frases), depois 4 a 7
> tópicos `##` (800–1500 palavras no total; `###`, listas e negrito quando ajudarem), depois
> `## Perguntas frequentes` com 3 a 5 perguntas `###` e respostas curtas, e por fim
> `## Referências` com 3 a 8 referências numeradas, cada uma com link.

## 5. Outras automações (Make, n8n, Zapier)

O endpoint aceita qualquer cliente HTTP:

```http
POST https://<domínio>/api/publicar
Authorization: Bearer <PUBLISH_API_KEY>
Content-Type: application/json

{ "titulo": "...", "resumo": "...", "area": "Menopausa e saúde da mulher", "conteudo": "## Resposta rápida\n...",
  "tituloGoogle": "...", "descricaoGoogle": "...", "slug": "...", "dataPublicacao": "2026-12-01",
  "validarApenas": false }
```

| Código | Significado |
| --- | --- |
| 201 | Publicado. `{ ok, publicado: true, slug, url, topicos, perguntas, referencias, avisos[] }` |
| 200 | Validado sem publicar (`validarApenas: true`) |
| 401 | Chave inválida |
| 409 | Já existe artigo com esse endereço (`url` do existente) |
| 422 | Conteúdo incompleto: `{ ok: false, erros[], avisos[] }` |
| 400 / 500 | JSON inválido / erro de configuração ou do Sanity |

## Arquivos

- `app/api/publicar/route.ts` — endpoint (autenticação, revalidação imediata do site).
- `lib/publishing/publish.ts` — validação (mesmo checklist do painel) e gravação no Sanity.
- `lib/publishing/markdown.ts` — conversão do Markdown em tópicos/FAQ/referências.
- `integrations/google-sheets/publicar.gs` — script da planilha.
