# Fotos sugeridas — Conteúdo (artigos e áreas) · v2

Cada item é um `<ImageSlot id="…">`. As sugestões das 13 áreas ficam em **`components/areas/theme.ts`**
(`AREA_THEMES[slug].hero`) — para trocar o placeholder pela foto real, passe `src` (+ `width`/`height`) ao
`ImageSlot` do hero em `app/(site)/areas/[slug]/page.tsx` (ou adicione um campo `src` ao tema).

Artigos **não** usam fotos: cada card/hero de artigo recebe a **superfície tonal da área** (`.tone-*`) com uma
composição abstrata própria (manchas, anéis, cápsulas — `components/areas/AreaMotif.tsx`). Identidade por tema
sem depender de produção de imagem, e leve (64 cards em /artigos).

Fotos reais reaproveitadas: `marcela-office.jpg` (hero escuro de `/areas-de-atuacao`, card de cantos grandes
com chip de vidro, `preload` + `fetchPriority="high"`) e `marcela-portrait.jpg` (cartão de autoria nos artigos,
recorte oval 112 px).

| id | Página | Tom do hero | Sugestão (cena, luz, enquadramento) | Alt | Proporção | Prioridade |
|---|---|---|---|---|---|---|
| `area-emagrecimento-e-saude-metabolica` | `/areas/emagrecimento-e-saude-metabolica` | clay | Mãos de mulher (40+) amarrando o tênis sobre piso de madeira clara, luz natural da manhã, 50 mm, fundo desfocado em tons creme e terracota. | Mulher amarrando o tênis antes de uma caminhada pela manhã | 4:5 | **Alta** |
| `area-menopausa-e-saude-da-mulher` | `/areas/menopausa-e-saude-da-mulher` | blush | Retrato sereno de mulher de 50 anos olhando pela janela, luz quente de fim de tarde, roupas em tons rosados e creme, plano médio. | Mulher de cerca de 50 anos olhando pela janela em um fim de tarde | 4:5 | **Alta** |
| `area-composicao-corporal` | `/areas/composicao-corporal` | sage | Still life de tecidos dobrados em camadas (linho, lã, algodão) em tons sálvia e creme, luz rasante lateral, macro 85 mm. (Evitar fita métrica/balança.) | Tecidos naturais dobrados em camadas sobrepostas, em tons de sálvia e creme | 4:5 | Média |
| `area-massa-muscular` | `/areas/massa-muscular` | moss | Mulher madura fazendo agachamento com halter em estúdio claro com plantas, luz lateral, foco nos braços e na postura, 35 mm. | Mulher madura fazendo exercício de força com halter em estúdio claro | 4:5 | **Alta** |
| `area-resistencia-insulinica` | `/areas/resistencia-insulinica` (área com mais artigos) | cream | Prato de cerâmica artesanal com legumes, grãos e azeite visto de cima, mesa de madeira clara, luz de janela, sem marcas. | Prato equilibrado com legumes e grãos sobre mesa de madeira | 4:5 | **Alta** |
| `area-saude-hormonal` | `/areas/saude-hormonal` | forest | Dra. Marcela analisando exames impressos à mesa do consultório, caneta na mão, luz lateral, ombro para cima. (Sessão com a médica.) | Dra. Marcela Verbena analisando exames laboratoriais no consultório | 4:5 | **Alta** |
| `area-tireoide` | `/areas/tireoide` | sage | Detalhe do pescoço e colo de uma mulher com blusa de gola canoa, mão tocando levemente a base do pescoço, fundo sálvia, luz difusa. | Mulher tocando levemente a base do pescoço, região da tireoide | 4:5 | Média |
| `area-sono` | `/areas/sono` | forest | Quarto em penumbra com lençóis de linho amarrotados e abajur quente aceso, sem pessoas, 35 mm, verde profundo e luz âmbar. | Quarto em penumbra com cama de lençóis de linho e abajur aceso | 4:5 | Média |
| `area-fadiga` | `/areas/fadiga` | clay | Mulher sentada no sofá segurando uma xícara, olhar distante, luz fria de janela contrastando com interior quente, plano médio. | Mulher sentada no sofá segurando uma xícara, com expressão cansada | 4:5 | Média |
| `area-libido-e-saude-feminina` | `/areas/libido-e-saude-feminina` | blush | Duas mãos entrelaçadas sobre lençol claro, luz suave e quente, close sem rostos, tons rosados — discreto e elegante. | Mãos de um casal entrelaçadas sobre lençol claro | 4:5 | Baixa |
| `area-nutricao` | `/areas/nutricao` | cream | Feira com frutas, folhas e sementes em cestos de palha, luz da manhã, 50 mm, cores naturais sem saturação excessiva. | Frutas, folhas e sementes frescas em cestos de palha | 4:5 | Média |
| `area-longevidade` | `/areas/longevidade` | moss | Mulher de 60 anos caminhando em parque arborizado de Campinas ao amanhecer, plano aberto, luz contra, tons verdes e quentes. | Mulher de cerca de 60 anos caminhando em um parque arborizado ao amanhecer | 4:5 | Média |
| `area-saude-intestinal-e-inflamacao` | `/areas/saude-intestinal-e-inflamacao` | cream | Potes de vidro com alimentos fermentados (iogurte, kefir, vegetais) sobre bancada de pedra clara, luz lateral, still life. | Potes de vidro com alimentos fermentados sobre bancada de pedra | 4:5 | Baixa |

Notas de produção (v2): todas verticais 4:5, exibidas em card de **cantos grandes** (raio ~2rem) dentro de um
painel tonal que quase sangra na tela, com um disco da composição da área sobreposto no canto superior
esquerdo — deixar respiro nesse canto. Exportar ≥ 1200 × 1500 px. Paleta natural e quente: verdes (musgo,
sálvia), creme, terracota e rosado suave; nada de dourado/champanhe.

Compliance (CFM 2.336/2023): nenhuma paciente identificável, nada de antes/depois, nenhum corpo "ideal",
sem balança/fita métrica como promessa de emagrecimento. Modelos só de banco de imagens com licença comercial.
