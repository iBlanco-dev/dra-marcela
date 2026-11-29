# Redesign — briefing comum (branch `redesign`)

O clone 1:1 está em `master`. Nesta branch fazemos uma versão **mais completa, profissional e viva**.
Crítica do usuário ao site atual: "sopa de letras", poucos elementos, poucas animações, poucas imagens,
seções repetidas. Objetivo: surpreender — sem perder o SEO, o desempenho e o compliance médico.

## Direção de arte: "editorial clínico"
Revista de saúde de luxo encontra consultório sereno. Paleta original mantida (bone, sand, champagne,
gold, cocoa, graphite, olive — ver `app/globals.css`), Cormorant Garamond nos títulos, **Instrument Sans**
no corpo. Ritmo alternando fundos claros, faixas champagne e blocos grafite escuros com grão.

Elementos de assinatura (use-os, com parcimônia e intenção):
- **Curva de resposta** (`components/ui/ResponseCurve.tsx`): linha dourada que desce (desafio), vira e
  volta ao equilíbrio. É a metáfora visual da Responsividade Biológica™.
- **Moldura em arco** (`.frame-arch`) e oval (`.frame-oval`) para fotos; fios dourados finos; numerais
  grandes vazados (`.numeral-outline`); índices "01 —".
- **Grão de papel** (`.grain`, `.grain-dark`) em blocos de cor.
- Composição assimétrica, sobreposições, elementos que "quebram" o grid, muito respiro.

Evite: cards genéricos todos iguais, ícones de stock em círculo, gradientes roxos, carrossel automático,
parallax exagerado, qualquer coisa que pareça template.

## Ferramentas prontas (não recriar)
| O quê | Onde | Como |
|---|---|---|
| Revelar ao rolar | qualquer elemento | `data-reveal` (`""`, `fade`, `left`, `right`, `scale`, `blur`, `mask`) + `style={{"--d":"120ms"}}` p/ atraso |
| Stagger de filhos | container | `data-stagger` + `style={{"--i": i}}` em cada filho |
| Desenhar SVG ao rolar | `<svg data-draw>` | paths com `className="draw-path"` e `style={{"--len":N}}` |
| Entrada do hero | texto | `<span className="intro-line"><span style={{"--d":"100ms"}}>…</span></span>`; `.intro-fade` |
| Botões | `components/ui/Button.tsx` | `<ButtonLink href variant="primary|outline|light|ghost-light" external?>` |
| Foto sugerida | `components/ui/ImageSlot.tsx` | `<ImageSlot id suggestion alt aspect tone frameClassName>` |
| Curva | `components/ui/ResponseCurve.tsx` | `<ResponseCurve mode="scroll|load" labels tone>` |
| Faixa rolante | `components/ui/Marquee.tsx` | `<Marquee items={[…]} />` |
| Cabeçalho de seção | `components/ui/SectionHeading.tsx` | `index eyebrow title lead dark align` |
| CTA final único | `components/ui/CtaBand.tsx` | **use no lugar de blocos "agende" repetidos** |
| Contador | `components/ui/CountUp.tsx` (client) | `<CountUp to={2005} />` |
| Hover | classes | `.link-grow`, `.img-zoom`, `.parallax-y` (`--py`) |
CSS de tudo isso: `app/motion.css`. Pode acrescentar classes lá **somente no fim do arquivo, num bloco
comentado com o nome do seu agente** (outros agentes editam em paralelo).

Fotos reais existentes (`public/images/`): `marcela-portrait.jpg` (1280×1920, vertical, jaqueta branca,
fundo cinza), `marcela-stool.png` (1086×1448, sentada em banqueta), `marcela-office.jpg` (1080×1920,
estudando no consultório), `relive-logo.jpg`. Reaproveite com recortes/molduras diferentes; para o resto
use `ImageSlot` com uma sugestão de foto **concreta e produzível** (o que, onde, luz, enquadramento).

## Regras inegociáveis
1. **SEO**: manter em cada página o mesmo `<h1>`, `metadata` (buildMetadata), JSON-LD e canonical.
   Todo texto de conteúdo existente continua no HTML do servidor (pode ser reorganizado, mesclado
   quando repetido, mas não apagado sem motivo). Hierarquia h1 → h2 → h3 correta. Animações nunca
   escondem conteúdo sem JS (o sistema `data-reveal` já garante).
2. **Desempenho**: Server Components por padrão; `"use client"` só para interação real e pequeno.
   Nada de bibliotecas novas de animação (sem framer-motion/GSAP). Imagem do hero com `preload` +
   `fetchPriority="high"`; nunca `data-reveal` no elemento LCP (use `intro-line`/`mask`).
   Sem vídeos de fundo, sem fontes novas.
3. **Compliance médico (CFM 2.336/2023)**: sem depoimentos de pacientes, sem antes/depois, sem promessa
   de resultado, sem "especialista" (ela não tem RQE), sem preços, sem sensacionalismo. CRM visível.
   Números permitidos são fatos institucionais (ex.: formada em 2005, 13 áreas, nº de artigos).
4. **Texto novo** é permitido para dar corpo às páginas (microcopy, legendas, etapas da consulta,
   perguntas frequentes institucionais), sempre sóbrio, em pt-BR, coerente com o tom dela. **Registre todo
   texto novo** em `docs/redesign/copy-<agente>.md` (página → texto) para aprovação da cliente.
5. **Toda `ImageSlot`** registrada em `docs/redesign/imagens-<agente>.md`: id, página, sugestão
   detalhada (cena, luz, lente/enquadramento, proporção), alt, prioridade (alta/média/baixa).
6. Acessibilidade: contraste AA, foco visível, `aria-hidden` em decoração, `prefers-reduced-motion` ok.
7. Next 16 (ver AGENTS.md e `node_modules/next/dist/docs/`): `cacheComponents` ligado; nada de
   `dynamic`/`revalidate` exports; `priority` em next/image está depreciado (use `preload`).
8. Código em inglês, UI em pt-BR. Não rodar `npm install`, `next build` ou `next dev` (o coordenador faz).
   Valide com `npx tsc --noEmit -p .` e `npx eslint <seus arquivos>`.
9. Edite **apenas os arquivos do seu escopo**. Precisa de algo fora? Descreva no relatório final.
