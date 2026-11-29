# Redesign v2 — briefing comum (branch `redesign`)

> **Atualização (29/11/2026) — paleta neutra.** O layout v2 (banner arredondado, menu em pílula, bento)
> foi mantido, mas **verde e terracota foram removidos**: a paleta agora é neutra e minimalista
> (marfim, areia, nude, grafite quente e um bronze-taupe discreto como acento), no gosto da Dra.
> Os nomes de token v2 (moss, forest, clay, sage…) continuam, mas apontam para tons neutros — ver
> `app/globals.css`. **Não usar cores saturadas (verde, laranja, roxo, rosa).** A Relive Med Clinic é
> referência de gosto (minimalista, sóbrio), **não** de identidade: não copiar cores, fontes nem
> elementos dela nem da campanha Black November. Uma tentativa v3 nesse sentido foi descartada.


**Feedback do usuário sobre a v1:** "ainda parece o mesmo site". A cliente **não quer ver o site do
Lovable de novo**. A v2 tem que parecer um site NOVO, feito do zero, por outro estúdio.
Mantemos só: URLs, conteúdo (textos e artigos), H1/metadados/JSON-LD (SEO) e compliance médico.

Direção escolhida pelo usuário: **"Clínica de longevidade"** — moderno, premium, caloroso, à la clínicas
de longevidade / medicina de precisão contemporâneas.

## Identidade v2
- **Paleta** (tokens em `app/globals.css`, utilitários Tailwind prontos):
  `forest` (verde quase preto, fundo escuro) · `moss` (verde-musgo, cor principal) · `cream` (fundo claro)
  · `paper` (cards) · `clay` (terracota — acento, CTAs) · `clay-soft` · `sage` / `sage-soft` (sálvia)
  · `blush` (rosado suave) · `mist`. Os nomes antigos (gold, graphite, champagne…) foram remapeados, mas
  **escreva com os nomes novos**.
- **Tipografia**: títulos em **Bricolage Grotesque** (grotesca, peso 500, tracking negativo, GRANDE);
  texto em **Geist**; palavras de acento em `<em>` dentro de títulos viram **Instrument Serif itálico**
  automaticamente (use 1 palavra-chave por título, em `text-clay` quando fizer sentido).
  Classes: `.display-2xl` `.display-xl` `.display-lg` `.display-md` `.lead`.
- **Formas**: cantos grandes (`rounded-[1.75rem]`, `.card-soft`, `.card-sage`, `.card-moss`,
  `.card-clay`, `.card-blush`), painéis que quase sangram na tela (`.panel-bleed`), pílulas (`.tag`,
  `.tag-dark`, `.tag-clay`, `.tag-dot`), vidro fosco (`.glass`, `.glass-dark`).
- **Composição**: bento grids (`.bento` = 6 colunas no md+, use `md:col-span-*`), seções escuras
  (`.section-dark`/`.section-moss` dentro de `.panel-bleed`), fotos grandes, rolagem horizontal com snap
  (`.rail`), cards empilhados ao rolar (`.stack-card` + `--i`), orbes de luz desfocados (`.orb .orb-clay|sage|blush`
  posicionados absolutos), anéis decorativos (`.ring` com `--p`), seta em círculo (`.arrow-dot` em `.group`),
  elevação no hover (`.lift`). Botões: `<ButtonLink variant="primary|clay|light|outline|ghost-light">`.
- Ferramentas da v1 que continuam valendo: `data-reveal`/`data-stagger`/`data-draw` (RevealObserver),
  `intro-line`/`intro-fade`, `ImageSlot` (tons novos: cream, sage, moss, clay, blush), `ResponseCurve`
  (agora terracota; use com moderação), `Marquee`, `CountUp`, `CtaBand`, `SectionHeading` (pode
  reestilizar — escopo do agente Shell). CSS em `app/motion.css` e `app/v2.css`.

## PROIBIDO (é a cara do site antigo)
- Fios dourados finos, grids separados por linhas de 1px (`gap-px bg-border`), "hairline".
- Eyebrow em CAIXA ALTA espaçada sobre título serifado em todas as seções.
- Layout de revista com muito texto corrido em colunas, numerais vazados como único recurso visual.
- Moldura em arco (`frame-arch`) — era a identidade da v1. Fotos agora: cantos grandes, recortes
  sangrados, sobreposição com chips de vidro.
- Fundos bege/champagne chapados seção após seção. Alterne: cream → forest (escuro) → sage → paper.

## Regras inegociáveis (iguais à v1)
1. **SEO**: mesmo `<h1>` (texto pode ganhar `<em>` de estilo, mas as palavras são as mesmas), mesmos
   `metadata`, JSON-LD e canonical. Todo texto de conteúdo continua no HTML do servidor (pode ser
   reorganizado/mesclado quando repetido). Hierarquia h1→h2→h3 correta.
2. **Desempenho**: Server Components por padrão, client pequeno. Sem novas libs de animação/UI, sem
   vídeo, sem fontes novas. LCP: imagem do hero com `preload` + `fetchPriority="high"`, nunca
   `data-reveal` no LCP. Orbes: poucos, `aria-hidden`, nunca acima do conteúdo.
3. **CFM 2.336/2023**: sem depoimentos, antes/depois, promessa de resultado, preços, "especialista".
   Anéis/gráficos são decorativos — **nunca mostrar números clínicos inventados** (ex.: "87% de melhora").
4. Texto novo permitido (sóbrio, pt-BR) — registre em `docs/redesign/copy-<agente>.md` (pode reaproveitar
   o que já está lá da v1). Todo `ImageSlot` registrado em `docs/redesign/imagens-<agente>.md`.
5. Acessibilidade AA (cuidado com texto `clay` pequeno sobre `cream`: use `text-[oklch(48%_0.13_40)]` ou
   tamanho ≥ 18px), foco visível, `prefers-reduced-motion`.
6. Next 16: `cacheComponents` ligado; sem `dynamic`/`revalidate`; `priority` depreciado (use `preload`).
7. Código em inglês, UI pt-BR. Não rodar `npm install`, `next build`, `next dev`. Valide com
   `npx tsc --noEmit -p .` e `npx eslint <arquivos>`.
8. Edite apenas seu escopo. CSS extra: só no **fim de `app/v2.css`**, num bloco `/* --- Agente X v2 --- */`.
   Pode apagar o seu bloco antigo `/* --- Agente X --- */` de `app/motion.css` se não usar mais.
