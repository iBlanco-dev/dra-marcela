# Imagens — Agente Shell

Nenhuma `ImageSlot` foi usada na casca do site (header, rodapé, hero interno, 404, documentos
institucionais). Os elementos visuais são tipográficos/vetoriais e não dependem de foto:

- Curva de resposta (`ResponseCurve`) como divisor do rodapé e decoração discreta do hero interno.
- Curva "perdida" (com laço) na página 404 — SVG inline em `app/not-found.tsx`.
- Numerais vazados (`.numeral-outline`) no hero (prop opcional `index`), na 404 e nas seções jurídicas.
- Assinatura gigante "Marcela Verbena" na base do rodapé (CSS).

O `PageHero` aceita `aside` para que cada página coloque sua própria foto/ImageSlot — essas sugestões
ficam registradas nos catálogos dos respectivos agentes.
