# Fotos sugeridas — páginas institucionais (Agente Institucional, v2)

Cada `ImageSlot` mostra um painel com a sugestão até a foto existir. Para trocar: salvar o arquivo em
`public/images/` (ou Sanity) e passar `src` (+ `width`/`height`) no `ImageSlot` com o mesmo `id`.
Regras: sem pacientes identificáveis, sem antes/depois, sem marcas de equipamentos visíveis.
Direção v2: luz natural, paleta verde/creme/terracota do ambiente real, cantos grandes (o recorte é feito
pelo layout), espaço livre nas bordas para os chips de vidro.

| id | página | sugestão (cena, luz, lente/enquadramento) | alt | proporção | tom do placeholder | prioridade |
|---|---|---|---|---|---|---|
| `relive-fachada` | /relive-med-clinic | Fachada da Relive na Rua Sir Alexander Fleming, 686, letreiro legível; fim de tarde (golden hour), céu limpo; frontal horizontal, 24 mm, sem carros. Deixar céu livre no canto superior direito (chip de endereço). | Fachada da Relive Med Clinic na Rua Sir Alexander Fleming, Nova Campinas, Campinas | 21/9 (bento largo) | sage | alta |
| `relive-recepcao` | /relive-med-clinic | Recepção com poltronas, plantas e luz natural pela janela; sem pessoas ou recepcionista desfocada; plano aberto horizontal, 24–35 mm. | Recepção da Relive Med Clinic, em Campinas, com ambiente claro e acolhedor | 16/10 | cream | alta |
| `relive-consultorio` | /relive-med-clinic | Consultório da Dra. Marcela: mesa de madeira, duas cadeiras frente a frente, estante com livros; luz suave da tarde; a partir da porta, sem pacientes. | Consultório da Dra. Marcela Verbena na Relive Med Clinic | 4/3 | blush | alta |
| `relive-sala-avaliacao` | /relive-med-clinic | Sala de avaliação limpa e organizada, maca e equipamento de avaliação corporal ao fundo sem marca visível; luz difusa, plano médio. | Sala de avaliação da Relive Med Clinic com estrutura para atendimento individualizado | 16/10 | moss | média |
| `relive-detalhe-luz` | /relive-med-clinic | Luz natural atravessando cortina de linho sobre poltrona da recepção; close, profundidade de campo rasa. | Detalhe da recepção da Relive Med Clinic com luz natural | 4/5 | cream | baixa |
| `relive-detalhe-plantas` | /relive-med-clinic | Vaso com planta e livros sobre aparador de madeira no corredor; luz lateral suave, vertical. | Detalhe decorativo com planta e livros no corredor da Relive Med Clinic | 4/5 | sage | baixa |
| `relive-detalhe-logo-parede` | /relive-med-clinic | Logotipo da Relive na parede da recepção, plano fechado levemente diagonal; luz quente, fundo neutro. | Logotipo da Relive Med Clinic na parede da recepção | 4/5 | clay | média |
| `relive-detalhe-cha` | /relive-med-clinic | Xícara de chá e copo d'água na mesinha da sala de espera; close, luz natural da manhã. | Mesa da sala de espera da Relive Med Clinic com chá servido | 4/5 | blush | baixa |
| `sobre-conversa-consulta` | /sobre | Dra. Marcela conversando com paciente à mesa do consultório; paciente de costas, não identificável; plano médio horizontal, luz natural, clima de escuta. (Autorização de imagem do figurante.) | Dra. Marcela Verbena conversando com uma paciente durante consulta na Relive Med Clinic | 16/9 | moss | alta |
| `sobre-estudo-mesa` | /sobre | Close das mãos da Dra. Marcela anotando em caderno na mesa do consultório, artigos científicos ao lado; luz natural lateral, 50 mm, fundo desfocado. | Mãos da Dra. Marcela Verbena fazendo anotações clínicas sobre a mesa do consultório | 4/3 | cream | média |
| `sobre-detalhe-jaleco` | /sobre | Jaleco branco com o nome bordado e estetoscópio apoiado na cadeira; tons neutros, luz suave da janela, horizontal fechado. | Detalhe do jaleco da Dra. Marcela Verbena com estetoscópio | 4/3 | sage | baixa |
| `abordagem-mesa-consulta` | /abordagem | Mesa do consultório vista de cima: prontuário aberto, exames impressos marcados a lápis, caneta e xícara de chá; luz da manhã, 35 mm. (Exames fictícios/sem dados legíveis.) Só desktop. | Mesa de consultório com prontuário e exames organizados para uma avaliação médica individualizada | 4/3 | sage | média |
| `agendar-recepcao-boas-vindas` | /agendar (hero) | Balcão da recepção com celular mostrando conversa de WhatsApp desfocada e agenda de papel ao lado; luz natural suave, plano fechado vertical. Deixar topo e base com áreas calmas (chips e cartão de endereço sobrepostos). Placeholder sem legenda (`showCaption={false}`) porque o cartão cobre a base. | Recepção da Relive Med Clinic, onde a equipe organiza o agendamento das consultas | 4/5 | sage | média |

Fotos reais reaproveitadas (v2, sem moldura em arco):
- `/sobre`: hero `marcela-stool.png` em card grande com chips de vidro (LCP, `preload`); bento da biografia
  `marcela-portrait.jpg`; trajetória `marcela-office.jpg` (card 16/10 com legenda em vidro).
- `/abordagem`: hero `marcela-portrait.jpg` (card 5/6 com chips, LCP).
- `/relive-med-clinic`: hero `relive-logo.jpg` em card claro com orbes (preload).
Uma sessão de fotos de meio dia na Relive cobre todos os slots acima.
