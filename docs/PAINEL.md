# Painel do site (`/painel`)

Painel próprio para a cliente gerenciar o conteúdo, no visual do site. O Sanity continua sendo o
**banco de dados + API**; o Sanity Studio (`/studio`) fica só para manutenção técnica (sem link no site).

## Primeiro acesso

1. Variáveis (local em `.env.local`, produção na Vercel):
   - `SANITY_API_WRITE_TOKEN`: o painel lê e grava com ele (já usado pela planilha).
   - `PANEL_SESSION_SECRET`: 32+ caracteres aleatórios, que assinam o cookie de login.
     Gere com `node -e "console.log(require('crypto').randomBytes(32).toString('base64url'))"`.
     Trocar esse valor desconecta todo mundo.
2. Crie o primeiro usuário pelo terminal. A senha provisória aparece uma única vez:
   ```
   npm run painel:usuario -- --email pessoa@exemplo.com --nome "Nome da Pessoa"
   ```
   O mesmo comando com um e-mail já existente gera uma senha nova. Use isso se ninguém conseguir entrar.
3. Entre em `/painel`. Os demais usuários são criados em **Usuários**, dentro do painel.

## O que tem

| Tela | O que faz |
| --- | --- |
| Início | Contadores (publicados, revisão pendente, rascunhos, alterações não publicadas), editados recentemente, atalhos |
| Posts | Busca e filtros (situação, revisão, área), ordenação; inclui os posts vindos da planilha |
| Editor de post | Título, endereço, resumo · tópicos com editor de texto (negrito, itálico, link, H3, listas, citação, imagem com alt) · perguntas frequentes · referências · área · revisão médica e datas · Google e redes sociais (prévia do resultado, título/descrição com contador, imagem de compartilhamento, esconder do Google) · checklist ao vivo · prévia real (computador/celular) · colar texto pronto no formato da planilha |
| Áreas | Nome, H1, resumo, parágrafos, ordem, mostrar na home, título/descrição para o Google. Salvar publica na hora |
| Usuários | Adicionar (senha provisória), gerar nova senha, remover |
| Minha conta | Nome, e-mail e trocar a própria senha |

Todos os usuários têm acesso total, por decisão da cliente.

## Como funciona

- **Rascunho × publicado**: é o mesmo modelo do Sanity Studio, por isso os dois continuam compatíveis.
  - O editor salva automaticamente em `drafts.<id>` (1,5 s depois da última alteração). O site só lê a versão publicada.
  - **Publicar** copia o rascunho para a versão publicada e atualiza o site na hora (`updateTag`).
  - Um post novo entra no topo da lista. Num post já publicado, a opção "Levar para o topo" faz o mesmo.
  - Ao publicar, a data de publicação vazia vira hoje. Republicar um post já publicado atualiza `dateModified`.
- **O endereço trava depois da 1ª publicação**, porque mudá-lo quebraria links e a posição no Google.
- **Checklist**: usa as mesmas regras do Studio e da planilha (`sanity/lib/articleChecks.ts`). Item vermelho bloqueia Publicar.
- **Prévia**: `/painel/previa/<id>` renderiza o rascunho com `components/articles/ArticleView.tsx`, o mesmo componente da página pública.
- **Edição simultânea**: cada salvamento confere a revisão (`_rev`). Se outra aba ou outra pessoa salvou antes, o salvamento pausa e pede para recarregar.
- **Imagens**: são reduzidas no navegador (até 2400 px) e enviadas por Server Action (limite de 4 MB). Ficam nos assets do Sanity.

## Segurança

- Senhas usam scrypt com sal por usuário (`lib/painel/password.ts`).
- Após 5 tentativas erradas, o login fica bloqueado por 15 minutos.
- Sessão: cookie `painel_session` httpOnly, assinado com HMAC, válido por 7 dias (`lib/painel/token.ts`). Trocar a senha derruba todas as sessões daquele usuário.
- `proxy.ts` redireciona `/painel/*` sem sessão. Além disso, **toda página e toda Server Action** conferem a sessão no servidor (`lib/painel/auth.ts`).
- Usuários ficam no Sanity como `panelUser`, com `_id` `panel.user.<uuid>`. Ids com ponto são privados: a API pública do dataset não os retorna (verificado).
- `/painel` está fora do sitemap, tem `noindex` e está no `Disallow` do robots.

## Arquivos

- Rotas: `app/painel/**`.
  - `(app)/` contém as telas com menu.
  - `entrar/` é o login.
  - `previa/[id]` é a prévia.
  - `actions.ts` reúne as Server Actions.
- Dados: `lib/painel/` (`auth`, `token`, `password`, `users`, `posts`, `areas`, `preview`, `article-model`).
- Interface: `components/painel/` (`PostEditor`, `RichTextEditor` com `@portabletext/editor`, `ListEditors`, `Checklist`, `PostList`, `AreaForm`, `UsersManager`, `AccountForm`, `PanelNav`, `ui`).
- Client de escrita compartilhado: `lib/sanity/write-client.ts`. A planilha (`lib/publishing/publish.ts`) também usa.

## Fora da v1

Histórico de versões/desfazer, agendamento de publicação, redirect ao trocar endereço, recuperação de
senha por e-mail (hoje outro usuário gera uma nova senha) e edição das configurações gerais do site.
