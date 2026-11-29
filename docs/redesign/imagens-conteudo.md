# Fotos sugeridas — Conteúdo (artigos e áreas)

Cada item é um `<ImageSlot id="…">`. As sugestões das 13 áreas ficam em **`components/areas/theme.ts`**
(`AREA_THEMES[slug].hero`) — para trocar o placeholder pela foto real, basta passar `src` (+ `width`/`height`)
ao `ImageSlot` do hero em `app/(site)/areas/[slug]/page.tsx` (ou adicionar um campo `src` ao tema).

Artigos **não** usam fotos: cada card/hero de artigo recebe o **painel da área** (tom + motivo SVG abstrato
de `components/areas/AreaMotif.tsx`), o que dá identidade visual por tema sem depender de produção de imagem.

Fotos reais reaproveitadas: `marcela-office.jpg` (hero de `/areas-de-atuacao`, moldura em arco, preload) e
`marcela-portrait.jpg` (cartão de autoria nos artigos, recorte oval 96 px).

| id | Página | Sugestão (cena, luz, enquadramento) | Alt | Proporção | Prioridade |
|---|---|---|---|---|---|
| `area-emagrecimento-e-saude-metabolica` | `/areas/emagrecimento-e-saude-metabolica` (hero, arco) | Mãos de mulher (40+) amarrando o tênis sobre piso de madeira clara, luz natural da manhã, 50 mm, fundo desfocado. | Mulher amarrando o tênis antes de uma caminhada pela manhã | 4:5 | **Alta** |
| `area-menopausa-e-saude-da-mulher` | `/areas/menopausa-e-saude-da-mulher` | Retrato sereno de mulher de 50 anos olhando pela janela, luz dourada de fim de tarde, roupas em tons areia, plano médio. | Mulher de cerca de 50 anos olhando pela janela em um fim de tarde | 4:5 | **Alta** |
| `area-composicao-corporal` | `/areas/composicao-corporal` | Still life de tecidos dobrados em camadas (linho, lã, algodão) em tons areia e oliva, luz rasante lateral, macro 85 mm — metáfora das camadas do corpo. (Evitar fita métrica/balança.) | Tecidos naturais dobrados em camadas sobrepostas, em tons de areia e oliva | 4:5 | Média |
| `area-massa-muscular` | `/areas/massa-muscular` | Mulher madura fazendo agachamento com halter em estúdio claro, luz lateral, foco nos braços e na postura, 35 mm. | Mulher madura fazendo exercício de força com halter em estúdio claro | 4:5 | **Alta** |
| `area-resistencia-insulinica` | `/areas/resistencia-insulinica` (área com 20 artigos — a mais lida) | Prato de cerâmica artesanal com legumes, grãos e azeite visto de cima, mesa de madeira, luz de janela, sem marcas. | Prato equilibrado com legumes e grãos sobre mesa de madeira | 4:5 | **Alta** |
| `area-saude-hormonal` | `/areas/saude-hormonal` | Dra. Marcela analisando exames impressos à mesa do consultório, caneta na mão, luz lateral, enquadramento de ombro para cima. (Sessão de fotos com a médica.) | Dra. Marcela Verbena analisando exames laboratoriais no consultório | 4:5 | **Alta** |
| `area-tireoide` | `/areas/tireoide` | Detalhe do pescoço e colo de uma mulher com blusa de gola canoa, mão tocando levemente a base do pescoço, fundo areia, luz difusa. | Mulher tocando levemente a base do pescoço, região da tireoide | 4:5 | Média |
| `area-sono` | `/areas/sono` | Quarto em penumbra com lençóis de linho amarrotados e abajur quente aceso, sem pessoas, 35 mm, tons cocoa. | Quarto em penumbra com cama de lençóis de linho e abajur aceso | 4:5 | Média |
| `area-fadiga` | `/areas/fadiga` | Mulher sentada no sofá segurando uma xícara, olhar distante, luz fria de janela contrastando com interior quente, plano médio. | Mulher sentada no sofá segurando uma xícara, com expressão cansada | 4:5 | Média |
| `area-libido-e-saude-feminina` | `/areas/libido-e-saude-feminina` | Duas mãos entrelaçadas sobre lençol claro, luz dourada suave, close sem rostos, tons champagne — discreto e elegante. | Mãos de um casal entrelaçadas sobre lençol claro | 4:5 | Baixa |
| `area-nutricao` | `/areas/nutricao` | Feira com frutas, folhas e sementes em cestos de palha, luz da manhã, 50 mm, cores naturais sem saturação excessiva. | Frutas, folhas e sementes frescas em cestos de palha | 4:5 | Média |
| `area-longevidade` | `/areas/longevidade` | Mulher de 60 anos caminhando em parque arborizado de Campinas ao amanhecer, plano aberto, luz contra, tons verdes e dourados. | Mulher de cerca de 60 anos caminhando em um parque arborizado ao amanhecer | 4:5 | Média |
| `area-saude-intestinal-e-inflamacao` | `/areas/saude-intestinal-e-inflamacao` | Potes de vidro com alimentos fermentados (iogurte, kefir, vegetais) sobre bancada de pedra, luz lateral, still life. | Potes de vidro com alimentos fermentados sobre bancada de pedra | 4:5 | Baixa |

Notas de produção: todas verticais 4:5, recortadas em **arco** (topo arredondado) — deixar respiro acima do
assunto. Exportar ≥ 1200 × 1500 px. Paleta quente e dessaturada (areia, champanhe, oliva, cocoa).

Compliance (CFM 2.336/2023): nenhuma paciente identificável, nada de antes/depois, nenhum corpo "ideal",
sem balança/fita métrica como promessa de emagrecimento. Modelos só de banco de imagens com licença comercial.
