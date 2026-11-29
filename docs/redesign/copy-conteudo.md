# Texto novo — Conteúdo (artigos e áreas)

Somente microcopy, rótulos e textos institucionais genéricos. **Nenhum artigo nem texto de área foi alterado**
(conteúdo migrado como está). Todo texto abaixo é sóbrio, sem promessa de resultado e sem "especialista".

## `/artigos/[slug]` (todos os artigos)
| Onde | Texto |
|---|---|
| Chips do hero | "{n} min de leitura" · "{n} seções" · "Dra. Marcela Verbena · CRM-SP 121036" |
| Painel do hero | "{n}" + "min de leitura" |
| Sumário (desktop fixo / mobile recolhível) | "Neste artigo" · "Neste artigo · {n} seções" |
| Cartão do tema (envolve a frase original "Este artigo faz parte do tema …") | "Explorar o tema" |
| Compartilhar | "Compartilhar" · "WhatsApp" · "Copiar link" / "Link copiado" · "Mais opções" · prompt de fallback "Copie o link do artigo:" |
| FAQ (agora `<h2>` + acordeão `<details>`) | eyebrow "Dúvidas comuns" + título "Perguntas frequentes" (o rótulo já existia) |
| Cartão de autoria | eyebrow "Autoria e revisão médica" (revisado) / "Autoria" (pendente) · link "Conheça a trajetória da Dra. Marcela" (usa nome, cargo, CRM, bio e pós-graduações de `lib/site.ts`) |
| Relacionados | eyebrow "Continue lendo" + título "Artigos relacionados" · link "Ver a biblioteca completa" |
| CtaBand final | eyebrow "Próximo passo" · título "Informação ajuda. Uma avaliação individualizada orienta." · lead "Cada organismo responde de um jeito. Na consulta, sua história, seus sintomas e seus exames são lidos em conjunto." |

Mantidos exatamente: meta de datas/revisão, "Conteúdo em revisão editorial e médica.", aviso final,
"Próximo passo / Uma avaliação individualizada. / Agendar consulta" (agora no bloco fixo lateral).

## `/artigos`
| Onde | Texto |
|---|---|
| Hero (aside, números institucionais) | "{n} artigos publicados" · "{n} temas" · "{n} em preparação" |
| Destaque | selo "Comece por aqui" · link "Ler o texto de abertura" |
| Filtros | "Todos · {n}", "{Área} · {n}", "Responsividade Biológica™ · {n}" |
| Busca vazia | "Nenhum artigo encontrado neste tema. Tente outra palavra-chave." · "Limpar busca e filtros" |
| Pausa editorial (após o 5º card) | "Um fio conecta todos os textos: a capacidade do organismo de responder, adaptar-se, recuperar-se e encontrar o caminho de volta ao equilíbrio." · botão "Entender o conceito" (→ /responsividade-biologica). Frase adaptada da definição já publicada. |
| Em preparação | título "Próximas pautas do caderno." |
| Cards | "{n} min de leitura" · "Artigo" (fallback) |
| CtaBand | eyebrow "Leu e se reconheceu?" · título "Um texto informa. A consulta individualiza." · lead "Se algum destes temas descreve o que você está vivendo, uma avaliação médica pode ajudar a entender o seu caso." |

## `/areas-de-atuacao`
| Onde | Texto |
|---|---|
| Selo sobre a foto | "{13}" + "territórios clínicos" |
| Eixos (agrupamento editorial das 13 áreas) | **I · Metabolismo e corpo** — "Peso, glicose, músculo e alimentação lidos como partes de um mesmo sistema." |
| | **II · Hormônios e fases da vida** — "Transições hormonais interpretadas dentro da história de cada mulher e de cada corpo." |
| | **III · Energia, recuperação e futuro** — "Sono, cansaço, intestino e prevenção — o que sustenta a capacidade de viver bem por mais tempo." |
| Cards | "{n} artigos no tema" / "Área de acompanhamento" · "Explorar a área" (hover) |
| CtaBand | eyebrow "Por onde começar" · título "Os sintomas raramente cabem em uma única área." · lead "Na avaliação, as áreas se cruzam: sono, hormônios, músculo e metabolismo são lidos em conjunto, a partir da sua história." |

Agrupamento: I = emagrecimento, composição corporal, massa muscular, resistência insulínica, nutrição ·
II = menopausa, saúde hormonal, tireoide, libido · III = sono, fadiga, longevidade, saúde intestinal.
(O JSON-LD ItemList continua na ordem original.)

## `/areas/[slug]` (as 13 áreas, mesmo texto)
| Onde | Texto |
|---|---|
| Hero | botões "Agendar avaliação" · "{n} artigos sobre o tema"; selo "Área {nn} de 13" |
| Navegação lateral | "Nesta página": "Visão geral" · "Como esta área é lida" · "Artigos ({n})" · "Outras áreas" |
| Seção 02 | eyebrow "Responsividade Biológica™" · título "Como esta área é lida na consulta" · lead "Esta área não é avaliada isoladamente. A pergunta central é como o seu organismo está respondendo aos desafios — e o que ajuda a recuperar essa capacidade." |
| Quatro lentes | **Desafio** — "O que está exigindo mais do organismo hoje — rotina, sono, fase da vida, estresse, alimentação, medicamentos." |
| | **Adaptação** — "Como o corpo vem compensando: o que os sintomas e os exames contam sobre esse esforço ao longo do tempo." |
| | **Recuperação** — "O que precisa ser priorizado para que o organismo volte a encontrar uma faixa funcional." |
| | **Equilíbrio** — "Acompanhamento contínuo, com ajustes do plano à medida que o organismo responde." |
| Artigos | eyebrow "{n} textos no caderno" + título "Artigos relacionados"/"Artigo relacionado" · "Deslize para ver mais →" |
| Outras áreas | eyebrow "Atlas clínico" · link "Ver todas as áreas" |
| CtaBand | eyebrow = nome da área · título "Cada história pede uma leitura própria." · lead (padrão do CtaBand) |
