# Redesign (branch `redesign`) — o que entregar para a cliente aprovar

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

## Resultado técnico (build local, 29/11/2026)
- Lighthouse mobile: home 94 / LCP 3,1 s · artigo 100 / LCP 0,9 s · /artigos 100 / LCP 1,1 s.
  SEO 100 e Best Practices 100 em todas; CLS 0.
- Animações: CSS + 1 IntersectionObserver global (`components/motion/RevealObserver.tsx`), sem libs.
  Sem JS o conteúdo aparece todo; `prefers-reduced-motion` desliga tudo.
- `/agendar` ganhou FAQPage no JSON-LD.
- Paridade com o original **não se aplica** a esta branch (o layout e alguns textos mudaram de propósito).
