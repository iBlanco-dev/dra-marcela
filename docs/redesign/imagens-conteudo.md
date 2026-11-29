# Fotos sugeridas — Conteúdo (artigos e áreas) · v3 (família Relive)

Cada item é um `<ImageSlot id="…">`. As sugestões das 13 áreas ficam em **`components/areas/theme.ts`**
(`AREA_THEMES[slug].hero`) — para trocar o placeholder pela foto real, passe `src` (+ `width`/`height`) ao
`ImageSlot` do hero escuro em `app/(site)/areas/[slug]/page.tsx` (ou adicione um campo `src` ao tema).

Cards de artigo e de área **não** usam fotos (64 cards em /artigos — peso baixo): o "visual" do topo, no lugar
da foto dos cards do catálogo Relive, é uma superfície quente neutra (creme, linho, taupe-claro ou carvão —
`.tone-*`) com um **desenho de linha fina monocromático** próprio da área (`components/areas/AreaMotif.tsx`).
Se a cliente quiser fotos reais nos cards, a mesma lista abaixo serve (recorte 16:10).

Fotos reais reaproveitadas: `marcela-portrait.jpg` (cartão de autoria nos artigos, moldura arredondada 4:5).

| id | Página | Superfície do card | Sugestão (cena, luz, enquadramento) | Alt | Proporção | Prioridade |
|---|---|---|---|---|---|---|
| `area-emagrecimento-e-saude-metabolica` | `/areas/emagrecimento-e-saude-metabolica` | linho | Mãos de mulher (40+) amarrando o tênis sobre piso de madeira clara, luz natural da manhã, 50 mm, fundo desfocado em creme e linho, tratamento levemente dessaturado. | Mulher amarrando o tênis antes de uma caminhada pela manhã | 4:5 | **Alta** |
| `area-menopausa-e-saude-da-mulher` | `/areas/menopausa-e-saude-da-mulher` | creme | Retrato sereno de mulher de 50 anos olhando pela janela, luz quente de fim de tarde, roupas em linho cru e creme, plano médio. | Mulher de cerca de 50 anos olhando pela janela em um fim de tarde | 4:5 | **Alta** |
| `area-composicao-corporal` | `/areas/composicao-corporal` | taupe | Still life de tecidos dobrados em camadas (linho, lã, algodão) em creme, areia e taupe, luz rasante lateral, macro 85 mm — metáfora das camadas do corpo. | Tecidos naturais dobrados em camadas sobrepostas, em tons de creme e taupe | 4:5 | Média |
| `area-massa-muscular` | `/areas/massa-muscular` | carvão | Mulher madura fazendo agachamento com halter em estúdio claro de paredes off-white, luz lateral, foco nos braços e na postura, 35 mm. | Mulher madura fazendo exercício de força com halter em estúdio claro | 4:5 | **Alta** |
| `area-resistencia-insulinica` | `/areas/resistencia-insulinica` (área com mais artigos) | creme | Prato de cerâmica artesanal creme com legumes, grãos e azeite visto de cima, mesa de madeira clara, luz de janela, sem marcas. | Prato equilibrado com legumes e grãos sobre mesa de madeira | 4:5 | **Alta** |
| `area-saude-hormonal` | `/areas/saude-hormonal` | carvão | Dra. Marcela analisando exames impressos à mesa do consultório da Relive, caneta na mão, luz lateral, enquadramento de ombro para cima. | Dra. Marcela Verbena analisando exames laboratoriais no consultório | 4:5 | **Alta** |
| `area-tireoide` | `/areas/tireoide` | linho | Detalhe do pescoço e colo de uma mulher com blusa de gola canoa em linho, mão tocando levemente a base do pescoço, fundo creme, luz difusa. | Mulher tocando levemente a base do pescoço, região da tireoide | 4:5 | Média |
| `area-sono` | `/areas/sono` | carvão | Quarto em penumbra com lençóis de linho amarrotados e abajur quente aceso, sem pessoas, 35 mm, tons carvão e luz âmbar suave. | Quarto em penumbra com cama de lençóis de linho e abajur aceso | 4:5 | Média |
| `area-fadiga` | `/areas/fadiga` | taupe | Mulher sentada no sofá segurando uma xícara, olhar distante, luz fria de janela contrastando com interior quente em tons de areia, plano médio. | Mulher sentada no sofá segurando uma xícara, com expressão cansada | 4:5 | Média |
| `area-libido-e-saude-feminina` | `/areas/libido-e-saude-feminina` | creme | Duas mãos entrelaçadas sobre lençol de linho claro, luz suave e quente, close sem rostos — discreto e elegante. | Mãos de um casal entrelaçadas sobre lençol claro | 4:5 | Baixa |
| `area-nutricao` | `/areas/nutricao` | linho | Frutas, folhas e sementes em cestos de palha sobre bancada clara, luz da manhã, 50 mm, cores naturais levemente dessaturadas. | Frutas, folhas e sementes frescas em cestos de palha | 4:5 | Média |
| `area-longevidade` | `/areas/longevidade` | taupe | Mulher de 60 anos caminhando em parque arborizado de Campinas ao amanhecer, plano aberto, luz contra, tratamento quente e dessaturado. | Mulher de cerca de 60 anos caminhando em um parque arborizado ao amanhecer | 4:5 | Média |
| `area-saude-intestinal-e-inflamacao` | `/areas/saude-intestinal-e-inflamacao` | creme | Potes de vidro com alimentos fermentados (iogurte, kefir, vegetais) sobre bancada de pedra clara, luz lateral, still life em tons creme. | Potes de vidro com alimentos fermentados sobre bancada de pedra | 4:5 | Baixa |

Notas de produção (v3): no hero escuro (carvão) de cada área, a foto entra vertical 4:5 à direita, em moldura
arredondada (~16px) com sombra longa — como as fotos das "Duas casas em Campinas" da Relive. Exportar
≥ 1200 × 1500 px. Paleta quente e neutra (creme, linho, areia, taupe, carvão), tratamento levemente dessaturado;
nada de verdes, terracota ou cores saturadas.

Compliance (CFM 2.336/2023): nenhuma paciente identificável, nada de antes/depois, nenhum corpo "ideal",
sem balança/fita métrica como promessa de emagrecimento. Modelos só de banco de imagens com licença comercial.
