# Fotos sugeridas — Home (`/`) · redesign v2

Cada item é um `<ImageSlot id="…">` em `components/home/*`. Quando a foto existir, basta passar `src`
(e `width`/`height`) ao `ImageSlot` correspondente. Fotos reais já usadas na home:
`marcela-portrait.jpg` (hero, card de cantos grandes com chips de vidro — LCP), `marcela-office.jpg`
(bento "Conheça a Dra. Marcela"), `relive-logo.jpg` (card da clínica).

Molduras v2: cantos grandes (`rounded-[1.4–2rem]`), nada de arco/oval. Deixe respiro nas bordas: chips e
textos podem ser sobrepostos.

| id | Onde | Sugestão (cena, luz, enquadramento) | Alt | Proporção | Tom do placeholder | Prioridade |
|---|---|---|---|---|---|---|
| `home-clinica-fachada` | "Onde atendo" — abaixo do card da clínica | Recepção ou fachada da Relive Med Clinic (Rua Sir Alexander Fleming, 686) em luz natural do fim da manhã; horizontal amplo, lente 24–35 mm, sem pacientes, ambiente arrumado. | Recepção da Relive Med Clinic, em Nova Campinas, com ambiente claro e acolhedor | 4:3 | cream | **Alta** |
| `home-consultorio` | "Como funciona a primeira consulta" — ao lado do título | Mesa do consultório: caderno aberto, caneta, exames impressos; duas cadeiras frente a frente; luz natural suave de janela lateral; lente 35 mm, altura dos olhos, sem pessoas. | Mesa do consultório da Relive Med Clinic preparada para uma consulta, com caderno, exames e duas cadeiras frente a frente | 16:10 | blush | **Alta** |
| `home-novo-olhar` | Bento "O que mudou no seu corpo?" (tile de imagem) | Mulher de 45–55 anos de perfil junto a uma janela ampla, luz lateral da manhã, roupa clara, olhar pensativo e natural (sem pose de "antes"). Plano médio, vertical; no desktop o tile pode ficar mais quadrado (centralizar o rosto). Pode ser banco de imagens licenciado. | Mulher madura de perfil junto à janela, em luz natural da manhã, em um momento de reflexão sobre a própria saúde | 4:5 | sage | Média |
| `home-area-emagrecimento-e-saude-metabolica` | Trilho de áreas (card alto) | Prato equilibrado e colorido sobre mesa de linho clara, vista de cima (flat lay), luz natural difusa. Sem balança, fita métrica ou "antes/depois". | Refeição equilibrada e colorida sobre mesa de linho clara, em luz natural | 4:5 | sage | Média |
| `home-area-menopausa-e-saude-da-mulher` | Trilho de áreas (card alto) | Mulher de 50 e poucos anos caminhando ao ar livre ao entardecer, plano médio, luz quente lateral, expressão serena; vertical. | Mulher na faixa dos 50 anos caminhando ao ar livre ao entardecer, com expressão serena | 4:5 | clay | Média |
| `home-area-composicao-corporal` | Trilho de áreas (card alto) | Detalhe de mãos femininas segurando halteres leves em estúdio/academia clara, luz suave, foco no gesto — sem exposição do corpo. | Mãos femininas segurando halteres leves durante um exercício de força, em ambiente claro | 4:5 | blush | Baixa |

As demais áreas do trilho usam um painel de cor com o motivo gráfico da área (`AreaMotif`) — não precisam
de foto, mas aceitam uma no futuro.

Removido da v1: `home-sobre-detalhe` (oval sobreposto no "Sobre") — não existe mais na composição v2.

Observações de compliance (CFM 2.336/2023): nenhuma foto de paciente identificável, nada de antes/depois,
nenhum corpo "ideal" em destaque. Se usar modelos, preferir banco de imagens com licença comercial.
