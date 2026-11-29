# Texto novo — Conteúdo (artigos e áreas) · v3 (família Relive)

Somente microcopy, rótulos e textos institucionais genéricos. **Nenhum artigo nem texto de área foi alterado**
(conteúdo migrado como está). Todo texto abaixo é sóbrio, sem promessa de resultado e sem "especialista".
Números exibidos são só contagens de conteúdo (artigos, temas, áreas) — nenhum dado clínico.

H1s: mesmas palavras do original; alguns ganham `<em>` de estilo (Playfair itálico) e quebra em duas linhas:
"Artigos da / *Dra. Marcela*" · "Onde meu olhar clínico / *está mais concentrado.*" · artigos e áreas sem `<em>`.

Rótulos em caixa alta são só CSS (`text-transform`) — no HTML o texto continua em caixa normal.

## `/artigos/[slug]` (todos os artigos)
| Onde | Texto |
|---|---|
| Hero escuro | rótulo-link "—— {tema}" (→ área) · pílulas contornadas "{n} min de leitura" · "{n} seções" · "Dra. Marcela Verbena · CRM-SP 121036" |
| Sumário (card contornado fixo no desktop / recolhível no mobile) | "Neste artigo" (+ nº de seções) · "Neste artigo · {n} seções" |
| Cartão do tema (frase original "Este artigo faz parte do tema …") | "Explorar o tema →" |
| Compartilhar (pílulas contornadas) | "Compartilhar" · "WhatsApp" · "Copiar link" / "Link copiado" · "Mais opções" · prompt "Copie o link do artigo:" |
| FAQ (`<h2>` + `<details>` contornados) | rótulo "Dúvidas comuns" + título "Perguntas frequentes" |
| Autoria | rótulo "Autoria e revisão médica" (revisado) / "Autoria" (pendente) · botão "Conheça a trajetória da Dra. Marcela" |
| Card lateral carvão | "Próximo passo" · "Uma avaliação *individualizada.*" · "Agendar consulta" |
| Relacionados | rótulo "Continue lendo" + título "Artigos *relacionados*" · botão "Ver a biblioteca completa" · cards "Ler artigo →" |
| CtaBand | eyebrow "Próximo passo" · "Informação ajuda. Uma avaliação individualizada orienta." · "Cada organismo responde de um jeito. Na consulta, sua história, seus sintomas e seus exames são lidos em conjunto." |

Mantidos exatamente: datas/revisão ("Publicado em:", "Última atualização:", linha de revisão médica),
"Conteúdo em revisão editorial e médica.", aviso final (CRM + "Conteúdo educativo…"), "Referências científicas".

## `/artigos`
| Onde | Texto |
|---|---|
| Hero escuro centralizado | rótulo "—— Caderno de Responsividade ——" · lead original · números "{n} artigos publicados" · "{n} temas" · "{n} em preparação" |
| Busca (campo contornado no hero) | rótulo (sr-only) "Buscar na biblioteca" · placeholder "Buscar por tema, sintoma ou palavra-chave…" · botão "Limpar busca" (aria) |
| Catálogo (fundo creme) | rótulo "—— Biblioteca da Responsividade Biológica™" · filtros "Todos {n}", "{Área} {n}", "Responsividade Biológica™ {n}" · "{n} artigos encontrados" · "Limpar" (com filtro/busca ativos) |
| Destaque (card largo) | rótulo "Comece por aqui" · botão "Ler artigo →" |
| Cards | rótulo = tema · pílula "{n} min" · botão "Ler artigo →" |
| Busca vazia | "Nenhum artigo encontrado neste tema." / "… para “{busca}”." · "Tente outra palavra-chave." · "Limpar busca e filtros" |
| Caixa contornada | rótulo "O fio condutor" · "Um fio conecta todos os textos: a capacidade do organismo de responder, adaptar-se, recuperar-se e encontrar o caminho de volta ao equilíbrio." · botão "Entender o conceito" (→ /responsividade-biologica) |
| Em preparação (lista numerada fina) | rótulo "Em preparação" · título "Próximas pautas do *caderno.*" · "Em revisão médica." |
| CtaBand | "Leu e se reconheceu?" · "Um texto informa. A consulta individualiza." · "Se algum destes temas descreve o que você está vivendo, uma avaliação médica pode ajudar a entender o seu caso." |

## `/areas-de-atuacao`
| Onde | Texto |
|---|---|
| Topo do catálogo | rótulo "—— Áreas de interesse e acompanhamento" · lead original · lista numerada dos 3 eixos (título + descrição abaixo) |
| Eixos | **Metabolismo e corpo** — "Peso, glicose, músculo e alimentação lidos como partes de um mesmo sistema." |
| | **Hormônios e fases da vida** — "Transições hormonais interpretadas dentro da história de cada mulher e de cada corpo." |
| | **Energia, recuperação e futuro** — "Sono, cansaço, intestino e prevenção — o que sustenta a capacidade de viver bem por mais tempo." |
| Filtros | "Todas {13}" · "{Eixo} {n}" |
| Cards (h2 = título da área, como no original) | rótulo = eixo · pílula "{n} artigos" / "Acompanhamento" · resumo `area.short` · botão "Conhecer a área →" |
| CtaBand | "Por onde começar" · "Os sintomas raramente cabem em uma única área." · "Na avaliação, as áreas se cruzam: sono, hormônios, músculo e metabolismo são lidos em conjunto, a partir da sua história." |

Eixos: Metabolismo = emagrecimento, composição corporal, massa muscular, resistência insulínica, nutrição ·
Hormônios = menopausa, saúde hormonal, tireoide, libido · Energia = sono, fadiga, longevidade, saúde intestinal.
(O JSON-LD ItemList continua na ordem original.)

## `/areas/[slug]` (as 13 áreas, mesmo texto)
| Onde | Texto |
|---|---|
| Hero escuro | rótulo "—— Área {nn} de 13 · {eixo}" · botões "Agendar avaliação" · "{n} artigos sobre o tema" |
| Card lateral fixo | "Nesta página": "Visão geral" · "Como esta área é lida" · "Artigos ({n})" · "Outras áreas" · "Próximo passo / Uma avaliação *individualizada.* / Agendar consulta" |
| Visão geral | `<h2>` em rótulo "—— Visão geral" |
| Seção "Como é lida" | rótulo "Responsividade Biológica™" · título "Como esta área é *lida* na consulta" · lead "Esta área não é avaliada isoladamente. A pergunta central é como o seu organismo está respondendo aos desafios — e o que ajuda a recuperar essa capacidade." |
| Quatro lentes (caixas contornadas / linho) | **Desafio** — "O que está exigindo mais do organismo hoje — rotina, sono, fase da vida, estresse, alimentação, medicamentos." |
| | **Adaptação** — "Como o corpo vem compensando: o que os sintomas e os exames contam sobre esse esforço ao longo do tempo." |
| | **Recuperação** — "O que precisa ser priorizado para que o organismo volte a encontrar uma faixa funcional." |
| | **Equilíbrio** — "Acompanhamento contínuo, com ajustes do plano à medida que o organismo responde." |
| Artigos (grade de cards) | rótulo "{n} textos no caderno" + título "Artigos relacionados"/"Artigo relacionado" |
| Outras áreas | rótulo "Atlas clínico" · título "Outras *áreas*" · botão "Ver todas as áreas" · mini-cards "Ver área →" |
| CtaBand | eyebrow = nome da área · "Cada história pede uma leitura própria." · lead padrão |

## 404 de artigo/área
Textos do original mantidos ("Artigo não encontrado" / "Área não encontrada", "Confira …", "Ver todos os artigos" /
"Ver todas as áreas").
