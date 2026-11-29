# Redesign v3 — briefing comum (branch `redesign`)

Histórico: v1 (bege/serifa, parecia o Lovable) e v2 ("clínica de longevidade", verde/terracota/bento)
foram rejeitadas. **Pedido do usuário agora: "leve em consideração o layout do site da clínica da Dra."**
O site da Dra. Marcela deve parecer da **mesma família visual da Relive Med Clinic**, que ela fundou.

## Referências (OLHE AS IMAGENS antes de começar — use a ferramenta Read nelas)
- `docs/redesign/ref/relive-black-1-hero.jpg` — hero escuro com foto dessaturada ao fundo + vinheta,
  título central gigante em Playfair (romano forte + linha em itálico), rótulos com fio "—— TEXTO ——",
  botão creme preenchido com ícone + botão contorno; bloco escuro com título Jost light grande +
  subtítulo itálico Playfair em taupe; elemento gráfico (calendário de círculos desenhados à mão).
- `docs/redesign/ref/relive-black-2-cards.jpg` — fundo creme com vinheta suave nas bordas; título
  "30 dias, *muitos cuidados.*" (romano bold + itálico); filtros em pílula contornada (ativo preenchido
  carvão); cards creme com cantos ~16px, sombra suave, FOTO no topo, rótulo caixa-alta espaçado + tag em
  pílula contornada, título Playfair bold, texto Jost light, caixas internas (contorno / preenchida linho),
  botão carvão largo em caixa alta.
- `docs/redesign/ref/relive-black-3-unidades.jpg` — caixa contornada fina (CTA), lista numerada fina,
  "Duas casas *em Campinas.*", fotos grandes arredondadas, nome "Relive *Med Clinic.*" (romano + itálico),
  endereço sublinhado, botões "VER NO MAPA ↗" (contorno) e "AGENDAR AQUI" (carvão).
- `docs/redesign/ref/relive-site-principal-hero.jpg` — site principal: hero preto em tela cheia, foto
  escura do prédio e a assinatura "Relive" (script) gigante como marca d'água.

## Identidade v3
- **Paleta** (tokens Tailwind prontos): `carvao` #22211e · `carvao-2` #2e2d29 · `grafite-quente` #353430 ·
  `cinza` #4a463f · `taupe` #8b7f71 · `taupe-claro` #b7a896 · `creme` #f3ece4 (fundo) · `creme-2` #f7f2ec ·
  `linho` #e9e1d7 · `papel` #faf7f3 (cards). Monocromático quente. **Sem verde, terracota, roxo ou cores
  saturadas.** Os nomes v2 (forest, moss, clay, sage, blush…) foram remapeados para esta paleta e ainda
  funcionam, mas troque-os pelos nomes v3 nos arquivos que você tocar.
- **Tipografia**: títulos **Playfair Display** peso 600–700, com uma linha/palavra em *itálico 400*
  (`<em>` em h1/h2/h3 já vira itálico); texto **Jost** peso 300 (light), grande e arejado; rótulos Jost
  caixa alta `tracking-[0.2em]–[0.3em]` 11–12px em `taupe`; `.eyebrow` já é "—— RÓTULO".
- **Componentes**: botões pílula caixa-alta espaçada (`.btn` já ajustado): carvão preenchido em fundo
  claro, creme preenchido em fundo escuro, contorno fino como secundário. Cards `bg-papel`/`bg-creme-2`
  `rounded-2xl` com borda `border-[#d9cfc2]` fina e sombra suave longa. Fotos sempre arredondadas
  (`rounded-2xl`), grandes, com sombra. Tags: pílula **contornada** pequena em caixa alta.
- **Ritmo**: hero escuro (carvão, foto dessaturada/escurecida + vinheta + grão) → seções creme claras com
  vinheta nas bordas → um bloco escuro intermediário → creme → footer escuro. Muito respiro, alinhamento
  à esquerda com container largo, alguns títulos centralizados (hero).
- **Assets novos**: `public/images/relive-fachada.webp` (fachada real da Relive Med Clinic, 1600×1211),
  `public/images/relive-logo-creme.png` (logo Relive creme p/ fundo escuro, 480×311),
  `public/images/relive-logo.jpg` (logo escuro). Fotos da médica: `marcela-portrait.jpg`,
  `marcela-stool.png`, `marcela-office.jpg`.

## O que remover da v2 (não combina com a Relive)
Orbes coloridos, anéis "biomarcador", bento colorido multicolor, cards em tons verde/terracota/rosa,
menu em pílula de vidro flutuante, títulos grotescos gigantes com tracking muito negativo, `.arrow-dot`
colorido. Pode manter: animações de revelação, `ImageSlot` (agora nos tons creme/linho/carvão), rails
horizontais, cards empilhados, Marquee discreto, CountUp, FAQ em `<details>`.

## Regras inegociáveis (iguais)
1. SEO: mesmo `<h1>` (palavras iguais; `<em>` de estilo ok), metadata, JSON-LD, canonical; todo texto no
   HTML do servidor; h1→h2→h3 corretos.
2. Desempenho: Server Components; sem libs novas; sem vídeo; LCP com `preload`+`fetchPriority="high"`,
   nunca `data-reveal` no LCP. Foto de fundo do hero: `next/image` com `fill` + `sizes="100vw"`.
3. CFM 2.336/2023: sem depoimentos, antes/depois, promessas, preços, "especialista"; sem números
   clínicos inventados.
4. Texto novo só se necessário → `docs/redesign/copy-<agente>.md`; ImageSlots → `imagens-<agente>.md`.
5. Contraste AA (taupe #8b7f71 sobre creme é ~3.4:1 → use só em texto ≥ 18px ou rótulos decorativos com
   `aria-hidden`; para texto pequeno legível use `cinza`/`#5e574e`).
6. Next 16; não rodar build/dev/install; validar com `npx tsc --noEmit -p .` e `npx eslint`.
7. Só seu escopo. CSS extra: substitua o SEU bloco no fim de `app/v2.css` (renomeie para `v3`).
