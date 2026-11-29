# Texto novo — Conteúdo (artigos e áreas) · v2

Somente microcopy, rótulos e textos institucionais genéricos. **Nenhum artigo nem texto de área foi alterado**
(conteúdo migrado como está). Todo texto abaixo é sóbrio, sem promessa de resultado e sem "especialista".
Números exibidos são só contagens de conteúdo (artigos, temas, áreas) — nenhum dado clínico.

H1s: mesmas palavras do original; algumas ganham `<em>` de estilo (Instrument Serif itálico):
"Artigos da *Dra. Marcela*" · "Onde meu *olhar clínico* está mais concentrado." · artigos e áreas sem `<em>`.

## `/artigos/[slug]` (todos os artigos)
| Onde | Texto |
|---|---|
| Hero | pílula-link com o nome do tema (→ área) · pílulas "{n} min de leitura" · "{n} seções" · "Dra. Marcela Verbena · CRM-SP 121036" |
| Sumário (card fixo no desktop / recolhível no mobile) | "Neste artigo" (+ nº de seções) · "Neste artigo · {n} seções" |
| Cartão do tema (frase original "Este artigo faz parte do tema …") | "Explorar o tema" |
| Compartilhar | "Compartilhar" · "WhatsApp" · "Copiar link" / "Link copiado" · "Mais opções" · prompt "Copie o link do artigo:" |
| FAQ (`<h2>` + `<details>` em cards) | pílula "Dúvidas comuns" + título "Perguntas frequentes" |
| Autoria | pílula "Autoria e revisão médica" (revisado) / "Autoria" (pendente) · link "Conheça a trajetória da Dra. Marcela" |
| Card lateral | "Próximo passo" · "Uma avaliação individualizada." · "Agendar consulta" |
| Relacionados | pílula "Continue lendo" + título "Artigos *relacionados*" · botão "Ver a biblioteca completa" |
| CtaBand | eyebrow "Próximo passo" · "Informação ajuda. Uma avaliação individualizada orienta." · "Cada organismo responde de um jeito. Na consulta, sua história, seus sintomas e seus exames são lidos em conjunto." |

Mantidos exatamente: datas/revisão ("Publicado em:", "Última atualização:", linha de revisão médica),
"Conteúdo em revisão editorial e médica.", aviso final (CRM + "Conteúdo educativo…"), "Referências científicas".

## `/artigos`
| Onde | Texto |
|---|---|
| Hero escuro | pílula "Caderno de Responsividade" · chips "{n} artigos publicados" · "{n} temas" · "{n} em preparação" |
| Busca | rótulo (sr-only) "Buscar na biblioteca" · placeholder "Buscar por tema, sintoma ou palavra-chave…" · botão "Limpar busca" (aria) |
| Filtros | "Todos · {n}", "{Área} · {n}", "Responsividade Biológica™ · {n}" |
| Destaque (bento) | "Comece por aqui" · "Ler o texto de abertura" |
| Tile ao lado do destaque | pílula "O fio condutor" · "Um fio conecta todos os textos: a capacidade do organismo de responder, adaptar-se, recuperar-se e encontrar o caminho de volta ao equilíbrio." · botão "Entender o conceito" (→ /responsividade-biologica) |
| Grade | pílula "Biblioteca da Responsividade Biológica™" · "{n} artigos encontrados" |
| Busca vazia | "Nenhum artigo encontrado neste tema." / "… para “{busca}”." · "Tente outra palavra-chave." · "Limpar busca e filtros" |
| Cards | "{n} min de leitura" · "Ler artigo" |
| Em preparação | pílula "Em preparação" · título "Próximas pautas do *caderno*." · "Em revisão médica." |
| CtaBand | "Leu e se reconheceu?" · "Um texto informa. A consulta individualiza." · "Se algum destes temas descreve o que você está vivendo, uma avaliação médica pode ajudar a entender o seu caso." |

## `/areas-de-atuacao`
| Onde | Texto |
|---|---|
| Hero escuro | pílula "Áreas de interesse e acompanhamento" · chip sobre a foto "{13} territórios clínicos" |
| Eixos (3 cards de vidro no hero; pílula em cada tile) | **Metabolismo e corpo** — "Peso, glicose, músculo e alimentação lidos como partes de um mesmo sistema." |
| | **Hormônios e fases da vida** — "Transições hormonais interpretadas dentro da história de cada mulher e de cada corpo." |
| | **Energia, recuperação e futuro** — "Sono, cansaço, intestino e prevenção — o que sustenta a capacidade de viver bem por mais tempo." |
| Tiles do bento (h2 = título da área, como no original) | "{n} artigos no tema" / "Área de acompanhamento" · resumo `area.short` (revelado no hover nos tiles pequenos) |
| CtaBand | "Por onde começar" · "Os sintomas raramente cabem em uma única área." · "Na avaliação, as áreas se cruzam: sono, hormônios, músculo e metabolismo são lidos em conjunto, a partir da sua história." |

Eixos: Metabolismo = emagrecimento, composição corporal, massa muscular, resistência insulínica, nutrição ·
Hormônios = menopausa, saúde hormonal, tireoide, libido · Energia = sono, fadiga, longevidade, saúde intestinal.
(O JSON-LD ItemList continua na ordem original.)

## `/areas/[slug]` (as 13 áreas, mesmo texto)
| Onde | Texto |
|---|---|
| Hero tonal | pílulas "{título da área}" · "Área {nn} de 13" · botões "Agendar avaliação" · "{n} artigos sobre o tema" |
| Card lateral fixo | "Nesta página": "Visão geral" · "Como esta área é lida" · "Artigos ({n})" · "Outras áreas" · "Próximo passo / Uma avaliação individualizada. / Agendar consulta" |
| Visão geral | `<h2>` em pílula "Visão geral" (antes era rótulo `<p>`) |
| Seção "Como é lida" | pílula "Responsividade Biológica™" · título "Como esta área é *lida* na consulta" · lead "Esta área não é avaliada isoladamente. A pergunta central é como o seu organismo está respondendo aos desafios — e o que ajuda a recuperar essa capacidade." |
| Quatro lentes (bento de cards) | **Desafio** — "O que está exigindo mais do organismo hoje — rotina, sono, fase da vida, estresse, alimentação, medicamentos." |
| | **Adaptação** — "Como o corpo vem compensando: o que os sintomas e os exames contam sobre esse esforço ao longo do tempo." |
| | **Recuperação** — "O que precisa ser priorizado para que o organismo volte a encontrar uma faixa funcional." |
| | **Equilíbrio** — "Acompanhamento contínuo, com ajustes do plano à medida que o organismo responde." |
| Artigos (painel escuro) | pílula "{n} textos no caderno" + título "Artigos relacionados"/"Artigo relacionado" · "Deslize para ver mais →" |
| Outras áreas | pílula "Atlas clínico" · título "Outras *áreas*" · botão "Ver todas as áreas" |
| CtaBand | eyebrow = nome da área · "Cada história pede uma leitura própria." · lead padrão |

## 404 de artigo/área
Textos do original mantidos ("Artigo não encontrado" / "Área não encontrada", "Confira …", "Ver todos os artigos" /
"Ver todas as áreas"); o link virou botão.
