# Fotos — Home (`/`) · redesign v3 (família Relive)

Cada item pendente é um `<ImageSlot id="…">` em `components/home/*`. Quando a foto existir, basta passar
`src` (e `width`/`height`) ao `ImageSlot` correspondente.

## Fotos reais já usadas
| Arquivo | Onde | Tratamento |
|---|---|---|
| `marcela-portrait.jpg` | Fundo do hero (LCP: `preload` + `fetchPriority="high"`, `fill`, `sizes="100vw"`) | P&B quente (grayscale + sépia leve), escurecido, gradiente carvão + vinheta + grão — como a foto do hero do Relive Black November |
| `marcela-office.jpg` | "Conheça a Dra. Marcela" | Foto grande `rounded-2xl` com sombra longa, cor natural |
| `relive-fachada.webp` | "Onde atendo" — ao lado do mapa (padrão "Duas casas em Campinas") | Cor natural, `rounded-2xl` |

## Direção de arte (v3)
Paleta neutra e quente (creme, linho, bege, madeira, carvão), luz natural suave, nada saturado; fotos
em `rounded-2xl` com sombra suave, sem molduras em arco/oval. Placeholders agora em tons neutros.

| id | Onde | Sugestão (cena, luz, enquadramento) | Alt | Proporção | Tom do placeholder | Prioridade |
|---|---|---|---|---|---|---|
| `home-consultorio` | "Como funciona a primeira consulta" — ao lado do título | Mesa do consultório na Relive: caderno aberto, caneta, exames impressos; duas cadeiras frente a frente; luz natural suave de janela lateral; lente 35 mm, sem pessoas; tons neutros quentes. | Mesa do consultório da Relive Med Clinic preparada para uma consulta, com caderno, exames e duas cadeiras frente a frente | 16:10 | sand | **Alta** |
| `home-area-emagrecimento-e-saude-metabolica` | Catálogo de áreas (foto no topo do card) | Prato equilibrado sobre mesa de linho cru, vista de cima, luz natural difusa, paleta neutra. Sem balança, fita métrica ou "antes/depois". | Refeição equilibrada sobre mesa de linho clara, em luz natural | 4:3 | cream | Média |
| `home-area-menopausa-e-saude-da-mulher` | Catálogo de áreas | Mulher de 50 e poucos anos caminhando ao ar livre ao entardecer, plano médio, luz quente lateral, expressão serena; cor dessaturada e quente. | Mulher na faixa dos 50 anos caminhando ao ar livre ao entardecer, com expressão serena | 4:3 | graphite | Média |
| `home-area-composicao-corporal` | Catálogo de áreas | Mãos femininas segurando halteres leves em estúdio claro de paredes bege, luz suave, foco no gesto — sem exposição do corpo. | Mãos femininas segurando halteres leves durante um exercício de força, em ambiente claro | 4:3 | sand | Baixa |

As demais áreas do catálogo usam um painel linho com o motivo gráfico da área (`AreaMotif`) em taupe/carvão
e o número da área — não precisam de foto, mas aceitam uma no futuro (4:3).

Removidos da v2: `home-novo-olhar` (tile do bento de sintomas) e `home-clinica-fachada` (substituído pela
foto real `relive-fachada.webp`).

Compliance (CFM 2.336/2023): nenhuma foto de paciente identificável, nada de antes/depois, nenhum corpo
"ideal" em destaque. Se usar modelos, preferir banco de imagens com licença comercial.
