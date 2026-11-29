# Texto novo — Home (`/`) · redesign v3 (família Relive)

Todo o texto original da home foi mantido (H1 "Seu corpo ainda responde?" com as mesmas palavras,
metadados e JSON-LD inalterados). Abaixo, **somente o texto novo** em relação ao site original, para
aprovação da cliente. Arquivos: `app/(site)/page.tsx`, `components/home/*`.

| Local | Texto novo |
|---|---|
| Sintomas (bloco escuro) — contador decorativo | "12/12" (eco do "29/30" do calendário Relive; `aria-hidden`) |
| Sintomas — nota abaixo dos círculos | "Sinais que parecem isolados costumam caminhar juntos. Reconhecer quais deles fazem parte da sua rotina já é um ponto de partida para a consulta." |
| Conceito — caixa do aviso | Rótulo "Nota" acima do aviso original da Responsividade Biológica™ |
| Avaliação — texto de apoio | "Na avaliação, estas doze dimensões são lidas em conjunto — porque nenhuma delas, sozinha, explica como você está." |
| Primeira consulta | Rótulo "Primeira consulta"; título "Como funciona a primeira consulta"; subtítulo "Um encontro pensado para compreender o contexto antes de qualquer conduta."; rótulo "Etapa" nos cards |
| Primeira consulta — 01 Escuta | "Começamos pela sua história: o que mudou, quando mudou e o que você já tentou até aqui." |
| Primeira consulta — 02 Avaliação integrada | "Sintomas, exames anteriores, medicamentos, rotina, sono, alimentação e exercício são analisados em conjunto — não como peças isoladas." |
| Primeira consulta — 03 Prioridades | "Com o quadro completo, definimos o que precisa ser investigado, ajustado ou tratado primeiro." |
| Primeira consulta — 04 Acompanhamento | "O plano é revisto ao longo do tempo, de acordo com a forma como o seu organismo responde." |
| Primeira consulta — nota | "A duração, os exames solicitados e o plano variam conforme cada caso. Veja como agendar." |
| Áreas — filtros em pílula | "Todas" + os eixos já usados no atlas de áreas ("Metabolismo e corpo", "Hormônios e fases da vida", "Energia, recuperação e futuro"), com contagem |
| Áreas — botão dentro de cada card | "Conhecer a área" |
| Sobre — legenda da foto | "Médica · CRM-SP 121036" |
| Sobre — caixas de fatos | "2005 — Formada em Medicina pela UNIMES" · "N — Áreas de interesse clínico" · "N — Artigos de educação em saúde" (os dois últimos vêm do CMS) |
| Do blog | Rótulo "Do blog"; título "Leituras para compreender o próprio corpo."; subtítulo "Artigos de educação em saúde, com revisão médica, sobre metabolismo, músculo, sono, menopausa e longevidade."; botão "Ver todos os artigos" (só artigos **revisados**) |
| Onde atendo | Rótulo "Nova Campinas · Campinas/SP"; botões "Ver no mapa ↗" (Google Maps) e "Agendar aqui" (/agendar), como no site Relive |

**Reorganizações (sem texto novo):** o bloco "Um novo olhar" virou um bloco escuro: o título em Jost
light grande, o lead original e a frase "Meu trabalho começa pela investigação…" como subtítulo em
Playfair itálico. "O que mudou no seu corpo?" foi para a direita do mesmo bloco, com os 12 sintomas
originais circulados à mão (traço desenhado ao rolar). "Meu pensamento" voltou a ser uma lista numerada
(1–8) em Playfair itálico, como as listas finas da Relive. O bloco final usa o `CtaBand` compartilhado.

**Removido da v2:** pílulas de temas no hero, chips de vidro sobre o retrato, títulos dos grupos de
sintomas ("Peso e metabolismo" etc.), card "Reconhece algum destes sinais?", centro da órbita
("12 dimensões / uma só pessoa"), letreiro rolante.

**Pontos para a cliente confirmar**
- A descrição das etapas da primeira consulta reflete como ela de fato conduz a consulta?
- "com revisão médica" no subtítulo do blog: verdadeiro enquanto a seção listar só artigos `revisado`.
