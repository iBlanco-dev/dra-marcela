# Texto novo — Home (`/`) · redesign v2

Todo o texto original da home foi mantido (reorganizado em novos blocos; H1, metadados e JSON-LD
inalterados). Abaixo, **somente o texto novo** criado no redesign, para aprovação da cliente.
Arquivos: `app/(site)/page.tsx`, `components/home/*`.

| Local | Texto novo |
|---|---|
| Hero — chips de vidro sobre o retrato | "CRM-SP 121036" · "Relive Med Clinic · Campinas" · "Responsividade Biológica™" (link para /responsividade-biologica) |
| Hero — pílulas no rodapé do painel | Metabolismo · Composição corporal · Saúde hormonal · Energia · Sono · Envelhecimento (temas tirados do subtítulo do hero) |
| Sintomas — subtítulo | "Sinais que parecem isolados costumam caminhar juntos. Reconhecer quais deles fazem parte da sua rotina já é um ponto de partida para a consulta." |
| Sintomas — títulos dos grupos (bento) | "Peso e metabolismo" · "Músculo e recuperação" · "Hormônios" · "Energia, sono e tempo" (os 12 sintomas originais foram distribuídos nesses grupos) |
| Sintomas — card terracota (link /agendar) | "Reconhece algum destes sinais?" · "Agendar uma avaliação" |
| Avaliação — texto de apoio | "Na avaliação, estas doze dimensões são lidas em conjunto — porque nenhuma delas, sozinha, explica como você está." |
| Avaliação — centro da órbita (decorativo) | "12 dimensões" · "uma só pessoa" |
| Primeira consulta | Rótulo "Primeira consulta"; título "Como funciona a primeira consulta"; subtítulo "Um encontro pensado para compreender o contexto antes de qualquer conduta." |
| Primeira consulta — 01 Escuta | "Começamos pela sua história: o que mudou, quando mudou e o que você já tentou até aqui." |
| Primeira consulta — 02 Avaliação integrada | "Sintomas, exames anteriores, medicamentos, rotina, sono, alimentação e exercício são analisados em conjunto — não como peças isoladas." |
| Primeira consulta — 03 Prioridades | "Com o quadro completo, definimos o que precisa ser investigado, ajustado ou tratado primeiro." |
| Primeira consulta — 04 Acompanhamento | "O plano é revisto ao longo do tempo, de acordo com a forma como o seu organismo responde." |
| Primeira consulta — nota | "A duração, os exames solicitados e o plano variam conforme cada caso. Veja como agendar." |
| Sobre — chip sobre a foto | "Médica · CRM-SP 121036" |
| Sobre — números (fatos institucionais) | "2005 — Formada em Medicina pela UNIMES" · "N — Áreas de interesse clínico" · "N — Artigos de educação em saúde" (os dois últimos vêm do CMS e se atualizam sozinhos) |
| Do blog | Rótulo "Do blog"; título "Leituras para compreender o próprio corpo."; subtítulo "Artigos de educação em saúde, com revisão médica, sobre metabolismo, músculo, sono, menopausa e longevidade."; botão "Ver todos os artigos" (mostra os 3 artigos **revisados** mais recentes, com o card de artigo padrão do site) |
| Clínica | Chip sobre o mapa "Nova Campinas · Campinas/SP"; link "Como chegar" (Google Maps) |

**Consolidado / removido**: o bloco final "Solicite uma avaliação" usa o `CtaBand` compartilhado (mesmo
texto do original). A numeração 01–08 das frases de "Meu pensamento" saiu (as frases agora correm em
letreiro; com "reduzir movimento" ativado, aparecem paradas, quebradas em linhas). A faixa rolante de
temas da v1 virou pílulas no rodapé do hero.

**Pontos para a cliente confirmar**
- A descrição das etapas da primeira consulta reflete como ela de fato conduz a consulta?
- "com revisão médica" no subtítulo do blog: a seção só lista artigos com status `revisado`, então é verdadeiro;
  manter enquanto essa regra existir.
