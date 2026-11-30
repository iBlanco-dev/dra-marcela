# Prompts de imagem — redesign Dra. Marcela Verbena (Magnific)

Um prompt por espaço de imagem (`ImageSlot`) que existe hoje no código da branch `redesign`. Os prompts
estão em inglês porque os modelos de imagem respondem melhor assim; o resto está em português.

## Como usar

1. Copie o **prompt** e acrescente o **estilo base** logo abaixo no final de cada um.
2. Gere na **proporção** indicada, com pelo menos **1600 px no lado maior** (os de 4:5 com 1200 × 1500 ou mais).
3. Salve como `public/images/<id>.jpg` (ex.: `public/images/area-sono.jpg`) e me avise: eu ligo cada
   arquivo ao seu `ImageSlot` e confiro recorte, `alt` e peso.

### Estilo base (colar no fim de todo prompt)

```
editorial lifestyle photography, natural window light, soft shadows, calm and minimalist, neutral palette of ivory, warm sand, oatmeal linen, soft graphite and muted bronze-taupe accents, low saturation, subtle film grain, shot on 35mm full-frame, shallow depth of field, clean uncluttered composition with breathing room at the edges, no text, no logos, no watermark
```

### Negativo (se o modelo aceitar negative prompt)

```
green tones, orange, terracotta, purple, pink neon, gold, saturated colors, plastic skin, over-retouched, stock-photo smile, text, logo, brand names, watermark, scale, measuring tape, before and after, body shaming, hospital, syringe, pills close-up, extra fingers, deformed hands
```

### Regras (identidade + CFM 2.336/2023)

- Paleta **neutra** (marfim, areia, grafite, taupe/bronze). Nada de verde, laranja, terracota, roxo ou rosa forte.
  A cor de cada tema já vem do fundo do site, então a foto deve ficar neutra.
- Nenhum paciente identificável, nada de antes/depois, nenhum corpo "ideal", sem balança nem fita métrica.
- Mulheres maduras **reais**: pele com textura, rugas leves, cabelos com fios brancos. Nada de modelo de 25 anos.

---

## ⚠️ Fotografar, não gerar

Estes espaços mostram **lugares ou pessoas reais**. Uma imagem gerada por IA no lugar deles apresentaria
como real algo inventado (a fachada da Relive, a própria Dra. Marcela), o que engana a paciente e é
problema de publicidade médica. Recomendo uma **sessão de fotos de meio dia na Relive**:

| id | Página | O que fotografar |
|---|---|---|
| `relive-fachada` | /relive-med-clinic | Fachada real, Rua Sir Alexander Fleming, 686 (21:9) |
| `home-clinica-fachada` | / (Onde atendo) | Recepção ou fachada real (4:3) |
| `relive-detalhe-logo-parede` | /relive-med-clinic | Logo da Relive na parede (4:5) |
| `sobre-conversa-consulta` | /sobre | Dra. Marcela em consulta, paciente de costas (16:9) |
| `sobre-estudo-mesa` | /sobre | Mãos da Dra. Marcela anotando (4:3) |
| `sobre-detalhe-jaleco` | /sobre | Jaleco com o nome bordado (4:3) |
| `area-saude-hormonal` | /areas/saude-hormonal | Dra. Marcela analisando exames (4:5) |

Os ambientes internos da Relive (recepção, consultório, sala de avaliação, detalhes) também ficam melhores
fotografados. Mesmo assim, coloquei prompts para eles mais abaixo, na seção **"Ambientes"**. Se forem gerados,
o `alt` deixa de dizer "Recepção da Relive Med Clinic" e passa a descrever um ambiente genérico. Eu ajusto
isso quando ligar as imagens.

---

## Home (`/`)

### `home-novo-olhar` · 4:5 · bento "O que mudou no seu corpo?"
```
A woman in her early 50s standing in profile beside a large window in soft morning side light, wearing a cream knit sweater, gentle thoughtful expression looking outside, natural grey strands in her hair, real skin texture, medium shot, vertical, face centered so it can be cropped square, linen curtain softly diffusing the light
```
Alt: Mulher madura de perfil junto à janela, em luz natural da manhã, em um momento de reflexão sobre a própria saúde

### `home-consultorio` · 16:10 · "Como funciona a primeira consulta"
```
A calm doctor's consultation desk in a bright room, open notebook with a fountain pen, a few printed lab reports with no legible data, a ceramic cup of tea, two upholstered chairs facing each other across a light oak table, soft side light from a window with linen curtains, eye-level view, no people
```
Alt: Mesa de consultório preparada para uma consulta, com caderno, exames e duas cadeiras frente a frente

### `home-area-emagrecimento-e-saude-metabolica` · 4:5 · trilho de áreas
```
Overhead flat lay of a balanced, colorful but natural-looking meal on a handmade ivory ceramic plate: roasted vegetables, grains, legumes and a drizzle of olive oil, on a pale oatmeal linen tablecloth, linen napkin and simple cutlery, soft diffused daylight
```
Alt: Refeição equilibrada sobre mesa de linho clara, em luz natural

### `home-area-menopausa-e-saude-da-mulher` · 4:5 · trilho de áreas
```
A woman in her early 50s walking outdoors at golden hour on a quiet tree-lined path, medium shot from the side, warm low sun, light neutral clothing in sand and ivory, serene relaxed expression, natural grey hair, softly blurred background, vertical
```
Alt: Mulher na faixa dos 50 anos caminhando ao ar livre ao entardecer, com expressão serena

### `home-area-composicao-corporal` · 4:5 · trilho de áreas
```
v3 (pilates, para não repetir o halter do card 04):
```
A fit, youthful-looking woman in her 40s doing a controlled leg exercise on a light wooden pilates reformer in a bright minimalist studio, toned healthy body in fitted full-length sand-colored activewear, smooth glowing skin, sleek low bun, calm focused expression, soft side light from tall windows, medium shot from a three-quarter angle, subject centered with breathing room around her, vertical
```
Alt: Mulher fazendo exercício de pilates no reformer em estúdio claro

Alternativa (hidratação depois do treino):
```
A fit, youthful-looking woman in her 40s sitting on a pale wooden bench after a workout, drinking water from a clear glass bottle, fitted graphite activewear, smooth glowing skin, a rolled sand-colored yoga mat beside her, relaxed confident expression, soft window light in a minimalist studio, medium shot, vertical
```
Alt: Mulher bebendo água sentada em um banco depois do treino

Negativo extra: `dumbbell, dumbbells, kettlebell, weights, barbell, gym machines`

---

## Áreas (`/areas/<slug>`) · todas 4:5, hero da área

O layout coloca um disco gráfico sobre o **canto superior esquerdo**, então deixe esse canto calmo
(parede, céu, fundo desfocado).

### `area-emagrecimento-e-saude-metabolica`
```
Close-up of a woman in her 40s tying her running shoe on a pale wooden floor, morning light, 50mm lens, softly blurred background in cream and sand tones, calm top-left area of the frame, vertical
```
Alt: Mulher amarrando o tênis antes de uma caminhada pela manhã

### `area-menopausa-e-saude-da-mulher`
```
Serene portrait of a woman around 50 looking out of a window in warm late-afternoon light, ivory and sand clothing, medium shot, natural grey strands, real skin texture, quiet and dignified mood, empty softly lit wall in the top-left of the frame, vertical
```
Alt: Mulher de cerca de 50 anos olhando pela janela em um fim de tarde

### `area-composicao-corporal`
```
Still life of natural fabrics folded in stacked layers — linen, wool, cotton — in ivory, oatmeal and warm grey, raking side light revealing texture, macro 85mm, minimalist, plain backdrop with empty top-left area, vertical
```
Alt: Tecidos naturais dobrados em camadas sobrepostas, em tons neutros

### `area-massa-muscular`
```
A mature woman in her late 50s doing a goblet squat with a dumbbell in a bright minimalist studio, side light, focus on posture and arms, neutral sand and graphite workout clothing, real athletic but natural body, 35mm, vertical, calm wall in the top-left
```
Alt: Mulher madura fazendo exercício de força com halter em estúdio claro

### `area-resistencia-insulinica`
```
Overhead view of a handmade ceramic plate with vegetables, whole grains, chickpeas and olive oil on a light oak table, window light, linen napkin, no brands, minimalist, empty table surface in the top-left, vertical
```
Alt: Prato equilibrado com legumes e grãos sobre mesa de madeira

### `area-saude-hormonal` → **fotografar** (é a Dra. Marcela). Alternativa genérica, sem pessoa:
```
A doctor's desk with printed lab reports with no legible data, a pen and reading glasses resting on top, soft side light, light oak and ivory paper tones, shallow depth of field, vertical, calm top-left area
```
Alt (versão genérica): Exames laboratoriais impressos sobre a mesa do consultório

### `area-tireoide`
```
Close-up of a woman's neck and collarbone in a soft ivory boat-neck blouse, her fingertips lightly touching the base of the neck, plain warm-grey backdrop, diffused light, elegant and clinical-free, face out of frame, vertical
```
Alt: Mulher tocando levemente a base do pescoço, região da tireoide

### `area-sono`
```
A bedroom in soft dusk light, rumpled ivory linen sheets on a low bed, a warm bedside lamp glowing, graphite and sand tones, quiet and cozy, no people, 35mm, vertical, dark calm wall in the top-left
```
Alt: Quarto em penumbra com cama de lençóis de linho e abajur aceso

### `area-fadiga`
```
A woman in her late 40s sitting on a sofa holding a ceramic mug with both hands, distant tired gaze, cool window light contrasting with a warm neutral interior, sand and ivory cushions, medium shot, vertical
```
Alt: Mulher sentada no sofá segurando uma xícara, com expressão cansada

### `area-libido-e-saude-feminina`
```
Close-up of two hands gently intertwined resting on a light ivory linen sheet, soft warm light, no faces, discreet and elegant, neutral tones, vertical
```
Alt: Mãos de um casal entrelaçadas sobre lençol claro

### `area-nutricao`
```
Fresh fruits, leafy greens and seeds in woven straw baskets at a morning market stall, natural colors with low saturation, soft morning light, 50mm, vertical, calm blurred background top-left
```
Alt: Frutas, folhas e sementes frescas em cestos de palha

### `area-longevidade`
```
A woman around 60 walking alone along a wide tree-lined park path at sunrise, wide shot, soft backlight and haze, warm neutral tones, light clothing, sense of autonomy and calm, vertical, open sky in the top-left
```
Alt: Mulher de cerca de 60 anos caminhando em um parque arborizado ao amanhecer

### `area-saude-intestinal-e-inflamacao`
```
Still life of glass jars with fermented foods — plain yogurt, kefir, pickled vegetables — on a pale stone countertop, side light, linen cloth, minimalist, neutral tones, vertical, empty wall top-left
```
Alt: Potes de vidro com alimentos fermentados sobre bancada de pedra

---

## Ambientes (melhor fotografar na Relive; gerar só como provisório)

### `relive-recepcao` · 16:10 · /relive-med-clinic
```
A bright, welcoming clinic reception area with upholstered armchairs in oatmeal fabric, a light oak side table, a few plants in ceramic pots, natural light through large windows with linen curtains, no people, wide shot, 24mm, calm and residential rather than hospital-like
```
Alt (se gerada): Recepção de clínica clara e acolhedora

### `relive-consultorio` · 4:3 · /relive-med-clinic
```
A doctor's office seen from the doorway: wooden desk, two chairs facing each other, a bookshelf with medical books, soft afternoon light, neutral ivory walls, no people, residential warmth
```
Alt (se gerada): Consultório médico com mesa de madeira e duas cadeiras frente a frente

### `relive-sala-avaliacao` · 16:10 · /relive-med-clinic
```
A clean, organized medical assessment room with an examination couch in neutral upholstery and a body composition device in the background with no visible brand, diffused light, ivory walls, medium shot, calm and modern
```
Alt (se gerada): Sala de avaliação organizada para atendimento individualizado

### `relive-detalhe-luz` · 4:5 · /relive-med-clinic
```
Close-up of natural light filtering through a linen curtain onto an oatmeal armchair, shallow depth of field, soft shadows, minimalist, vertical
```

### `relive-detalhe-plantas` · 4:5 · /relive-med-clinic
```
A ceramic vase with a leafy plant and a small stack of books on a light wooden console in a corridor, soft side light, vertical, minimalist, muted foliage tones
```

### `relive-detalhe-cha` · 4:5 · /relive-med-clinic
```
Close-up of a ceramic cup of tea and a glass of water on a small side table in a waiting room, morning light, linen and light wood, shallow depth of field, vertical
```

### `abordagem-mesa-consulta` · 4:3 · /abordagem
```
Overhead view of a consultation desk: an open patient notebook, printed lab reports with pencil marks and no legible data, a pen and a cup of tea, morning light, light oak surface, 35mm, tidy composition
```
Alt: Mesa de consultório com prontuário e exames organizados para uma avaliação médica individualizada

### `agendar-recepcao-boas-vindas` · 4:5 · /agendar (hero)
```
Close-up of a reception counter with a smartphone showing a blurred, unreadable chat screen next to a paper appointment book and a pen, soft natural light, vertical, calm empty areas at the top and bottom of the frame for overlaid cards
```
Alt (se gerada): Balcão de recepção com celular e agenda para marcar consultas

---

### Já existem (não gerar)
`marcela-portrait.jpg`, `marcela-office.jpg`, `marcela-stool.png` (fotos reais da Dra. Marcela) e `relive-logo.jpg`.

---

## Home · trilho "Minhas principais áreas de interesse clínico" (cards 05–13) · todas 4:5

Os cards 01–04 já têm foto (prato, caminhada, halteres, kettlebell). Estes seguem a mesma linguagem:
**detalhe, gesto ou natureza-morta**, sem repetir a foto do topo de cada área. O assunto vai **centralizado**
(o card tem título e texto abaixo da foto, não sobre ela). Salvar como `public/images/slots/home-area-<slug>.webp`.

### 05 · `home-area-resistencia-insulinica`
```
A mature woman climbing a few outdoor stone steps after a meal, cropped from the knees down, light linen trousers and white sneakers, warm afternoon sun, soft shadows on pale stone, sense of light movement, vertical
```
Alt: Mulher madura subindo degraus ao ar livre em uma caminhada leve

### 06 · `home-area-saude-hormonal`
```
A woman in her late 40s writing in a linen-covered journal at a wooden table by a window, face out of frame, focus on her hand and the pen, a ceramic cup of tea beside the notebook, soft morning light, vertical
```
Alt: Mulher anotando em um diário à mesa, junto à janela, em luz da manhã

### 07 · `home-area-tireoide`
```
A woman in her 40s stretching her arms gently upward beside a window in early morning light, seen from behind at shoulder height, ivory knit sweater, soft glow, calm sense of energy returning, vertical
```
Alt: Mulher se espreguiçando junto à janela no início da manhã

### 08 · `home-area-sono`
```
Close-up of a hand reaching to switch off a warm bedside lamp at night, ivory linen pillow softly out of focus, graphite and amber tones, quiet and intimate, vertical
```
Alt: Mão apagando o abajur ao lado da cama, à noite

### 09 · `home-area-fadiga`
```
Close-up of a woman's hand opening a linen curtain to let soft morning light into a calm room, light falling across her forearm and the fabric, ivory and sand tones, vertical
```
Alt: Mão abrindo a cortina de linho para a luz da manhã entrar

### 10 · `home-area-libido-e-saude-feminina`
```
A breakfast tray on an unmade ivory linen bed with two ceramic cups of coffee, morning light, two hands just touching at the edge of the frame, no faces, warm and discreet, vertical
```
Alt: Bandeja de café da manhã com duas xícaras sobre a cama, em luz da manhã

### 11 · `home-area-nutricao`
```
Close-up of a mature woman's hands chopping fresh herbs and vegetables on a wooden cutting board in a bright kitchen, natural low-saturation colors, soft window light, vertical
```
Alt: Mãos preparando legumes e ervas frescas sobre uma tábua de madeira

### 12 · `home-area-longevidade`
```
Close-up of an older woman's hands repotting a small plant into a matte sand-colored ceramic pot on a sunlit garden table, soil on her fingers, natural textures, sense of care and autonomy, vertical
```
Alt: Mãos de uma mulher mais velha replantando uma muda em um vaso de cerâmica

### 13 · `home-area-saude-intestinal-e-inflamacao`
```
Overhead view of a ceramic bowl of plain yogurt topped with seeds and a few berries, a wooden spoon resting on a linen napkin, light stone surface, soft daylight, minimalist, vertical
```
Alt: Tigela de iogurte natural com sementes sobre mesa clara
