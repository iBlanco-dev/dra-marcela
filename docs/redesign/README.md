# Redesign v3 (branch `redesign`) — o que entregar para a cliente aprovar

> v3 (29/11/2026) — **identidade da família Relive**, a pedido do usuário ("leve em consideração o layout
> do site da clínica"). Referência: black.reliveclinic.com.br (prints em `ref/`). Carvão quente + creme +
> taupe, Playfair Display + Jost, rótulos "——" em caixa alta, cards com foto no topo, pílulas contornadas.
> v1 (bege/serifa, parecia o Lovable) e v2 (verde/terracota/bento) foram descartadas.
>
> ⚠️ Confirmar com a cliente o uso da **foto da fachada** (`public/images/relive-fachada.webp`) e do
> **logo Relive creme** (`public/images/relive-logo-creme.png`), baixados do site Black November.
> ⚠️ CEP 13092-140 no card da clínica veio do site da Relive — confirmar.

A `master` tem o clone 1:1 do site Lovable. A branch `redesign` é uma proposta de versão mais rica:
mesmas URLs, mesmos H1/metadados/JSON-LD, mesmo conteúdo dos artigos, com nova camada visual.

## Arquivos
- `../REDESIGN-BRIEF.md` — direção de arte, primitivas e regras (SEO, desempenho, CFM).
- `imagens-*.md` — **35 fotos sugeridas** (`ImageSlot`), com cena, luz, enquadramento, alt e prioridade:
  - `imagens-home.md` (7) · `imagens-institucional.md` (13, 8 delas da clínica) · `imagens-conteudo.md` (13, uma por área).
  - Uma sessão de fotos na Relive Med Clinic (fachada, recepção, consultório, detalhes, mãos da médica)
    cobre ~15 delas; o resto pode vir de banco de imagens com licença comercial.
  - Para trocar: passar `src`, `width`, `height` no `<ImageSlot id="…">` correspondente.
- `copy-*.md` — **todo texto novo** (microcopy, etapas da consulta, FAQ do /agendar, o que levar,
  legendas). Itens marcados ⚠️ precisam de confirmação da clínica.

## Pontos para a cliente confirmar
- Etapas da primeira consulta (home) batem com a prática real?
- FAQ do /agendar: "não precisa de exames antes" e "WhatsApp só administrativo" são política da clínica?
- Nota em /sobre: as pós-graduações são lato sensu (não equivalem a RQE)?
- Lista "o que levar no dia" está completa?

## Resultado técnico v3 (build local, 29/11/2026)
- Lighthouse mobile: home 93 / LCP 3,3 s · artigo 100 / LCP 1,2 s · /artigos 93 · /relive-med-clinic 92.
  SEO 100, Best Practices 100, Acessibilidade 100 (após correção de contraste do rótulo); CLS 0.
  O LCP da home é a foto de fundo do hero — remedir na Vercel.
- Animações: CSS + 1 IntersectionObserver global (`components/motion/RevealObserver.tsx`), sem libs.
- `/agendar` tem FAQPage no JSON-LD.
