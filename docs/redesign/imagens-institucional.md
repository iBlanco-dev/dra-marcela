# Fotos sugeridas — páginas institucionais (Agente Institucional, v3 — família Relive)

Cada `ImageSlot` mostra um painel com a sugestão até a foto existir. Para trocar: salvar o arquivo em
`public/images/` (ou Sanity) e passar `src` (+ `width`/`height`) no `ImageSlot` com o mesmo `id`.
Regras: sem pacientes identificáveis, sem antes/depois, sem marcas de equipamentos visíveis.
Direção v3 (como os cards do catálogo Relive): luz natural, tons quentes neutros (creme, linho, madeira, carvão),
nada saturado; o layout recorta em cantos ~16px e aplica sombra suave. Nos cards, a foto fica no topo (4/3).

| id | página | sugestão (cena, luz, lente/enquadramento) | alt | proporção | prioridade |
|---|---|---|---|---|---|
| `relive-recepcao` | /relive-med-clinic (card "Ambiente") | Recepção com poltronas, plantas e luz natural pela janela; sem pessoas ou recepcionista desfocada; plano aberto horizontal, 24–35 mm. | Recepção da Relive Med Clinic, em Campinas, com ambiente claro e acolhedor | 4/3 | alta |
| `relive-consultorio` | /relive-med-clinic (card "Filosofia") | Consultório da Dra. Marcela: mesa de madeira, duas cadeiras frente a frente, estante com livros; luz suave da tarde; a partir da porta, sem pacientes. | Consultório da Dra. Marcela Verbena na Relive Med Clinic | 4/3 | alta |
| `relive-sala-avaliacao` | /relive-med-clinic (card "Estrutura") | Sala de avaliação limpa e organizada, maca e equipamento de avaliação corporal ao fundo sem marca visível; luz difusa, plano médio. | Sala de avaliação da Relive Med Clinic com estrutura para atendimento individualizado | 4/3 | média |
| `relive-detalhe-luz` | /relive-med-clinic | Luz natural atravessando cortina de linho sobre poltrona da recepção; close, profundidade de campo rasa. | Detalhe da recepção da Relive Med Clinic com luz natural | 4/5 | baixa |
| `relive-detalhe-plantas` | /relive-med-clinic | Vaso com planta e livros sobre aparador de madeira no corredor; luz lateral suave, vertical. | Detalhe decorativo com planta e livros no corredor da Relive Med Clinic | 4/5 | baixa |
| `relive-detalhe-logo-parede` | /relive-med-clinic | Logotipo da Relive na parede da recepção, plano fechado levemente diagonal; luz quente, fundo neutro. | Logotipo da Relive Med Clinic na parede da recepção | 4/5 | média |
| `relive-detalhe-cha` | /relive-med-clinic | Xícara de chá e copo d'água na mesinha da sala de espera; close, luz natural da manhã. | Mesa da sala de espera da Relive Med Clinic com chá servido | 4/5 | baixa |
| `sobre-conversa-consulta` | /sobre (Bastidores) | Dra. Marcela conversando com paciente à mesa do consultório; paciente de costas, não identificável; plano médio horizontal, luz natural. (Autorização de imagem do figurante.) | Dra. Marcela Verbena conversando com uma paciente durante consulta na Relive Med Clinic | 4/3 | alta |
| `sobre-estudo-mesa` | /sobre (Bastidores) | Close das mãos da Dra. Marcela anotando em caderno na mesa do consultório, artigos científicos ao lado; luz natural lateral, 50 mm, fundo desfocado. | Mãos da Dra. Marcela Verbena fazendo anotações clínicas sobre a mesa do consultório | 4/3 | média |
| `sobre-detalhe-jaleco` | /sobre (Bastidores) | Jaleco branco com o nome bordado e estetoscópio apoiado na cadeira; tons neutros, luz suave da janela, horizontal fechado. | Detalhe do jaleco da Dra. Marcela Verbena com estetoscópio | 4/3 | baixa |
| `abordagem-mesa-consulta` | /abordagem (O método, só desktop) | Mesa do consultório vista de cima: prontuário aberto, exames impressos marcados a lápis, caneta e xícara de chá; luz da manhã, 35 mm. (Exames fictícios/sem dados legíveis.) | Mesa de consultório com prontuário e exames organizados para uma avaliação médica individualizada | 4/3 | média |

Removidos na v3: `relive-fachada` (agora usa a foto real) e `agendar-recepcao-boas-vindas` (o hero de /agendar usa foto de fundo).

## Fotos reais usadas (v3)
- Heros (foto de fundo dessaturada e escurecida pelo `PageHero`, LCP com preload):
  `/sobre` → `marcela-office.jpg` (+ retrato `marcela-stool.png` à direita, eager/high);
  `/abordagem` → `marcela-portrait.jpg`; `/relive-med-clinic` → `relive-fachada.webp`; `/agendar` → `marcela-stool.png`;
  `/responsividade-biologica` → sem foto (curva de resposta em taupe sobre carvão).
- `/sobre`: biografia `marcela-portrait.jpg` (4/5); trajetória `marcela-office.jpg` (4/3).
- `/relive-med-clinic` e `/agendar`: cartão da clínica com `relive-fachada.webp` em cor (4/3) + mapa;
  `/relive-med-clinic`: bloco escuro com `relive-logo-creme.png` (logo visível + marca d'água gigante a 6%).
Uma sessão de fotos de meio dia na Relive cobre todos os slots acima.
