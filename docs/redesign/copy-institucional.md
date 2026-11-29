# Texto novo — páginas institucionais (Agente Institucional, v2)

Tudo abaixo é **texto novo** criado no redesign (branch `redesign`), para aprovação da cliente.
O texto original de cada página foi mantido integralmente (H1, leads, biografia, capítulos, etapas, listas,
avisos), só reorganizado em cards/bento. Itens com ⚠️ pedem confirmação de fato com a clínica.

Rótulos curtos em pílula (`tag`) e chips de vidro são texto de interface — listados aqui também.

## /sobre
- H1 (original) com acento: "Mais do que tratar doenças, quero *compreender* como o corpo responde."
- Chips de vidro no retrato do hero: "CRM-SP 121036" · "Medicina · UNIMES · 2005" · "Relive Med Clinic · Campinas"
- Bento da biografia: pílula "Biografia"; título (h2) "Uma médica que aprendeu a olhar para o que os exames isolados *não explicam*."
- Chip sobre o retrato da biografia: "Escuta antes de prescrever"
- Fatos (rótulos): "Formada em Medicina" (2005) · "Pós-graduações" (2) · "Áreas de atuação" (13) · "Registro" (CRM-SP 121036)
- Card terracota: legenda da citação "A pergunta que orienta a trajetória"
- Pílulas das dimensões (tiradas do texto original): Metabolismo · Recuperação · Sono · Saúde hormonal · Músculos · Comportamento · Ambiente
- Trajetória (painel escuro): título "Capítulos que constroem uma *médica*."; chip em cada card "Capítulo 01…08" (decorativo);
  legenda sobre a foto: "Estudo, escuta e raciocínio clínico: a rotina por trás de cada avaliação."; dica mobile "Deslize para o lado →"
- Formação e registro: título "Credenciais, com *transparência*."
  - Pílulas: Graduação "Medicina — Universidade Metropolitana de Santos (UNIMES), 2005" · Registro "CRM-SP 121036" ·
    Pós-graduação "Endocrinologia" · Pós-graduação "Nutriendocrinologia Funcional" · Atuação "Fundadora e diretora médica da Relive Med Clinic, Campinas"
  - Nota de compliance: "Pós-graduações lato sensu são formação complementar e não equivalem a título de especialista (RQE)."
    ⚠️ Confirmar com a cliente que as duas pós-graduações (de `lib/site.ts`) são lato sensu e que ela aceita a nota.
- Bastidores: pílula "Bastidores"; título "Entre o consultório, o estudo e a *escuta*."
- CTA final (CtaBand): eyebrow "Próximo passo" + título original "Uma consulta pensada para escutar sua história — não apenas seus exames."

## /abordagem
- H1 (original): "Compreender antes de *prescrever*."
- Chips no retrato do hero: "Avaliação individualizada" · "Atendimento presencial · Campinas"
- Botão do hero: "Conheça as oito etapas" (âncora para #metodo)
- O método: título "Oito movimentos de uma mesma *consulta*."
  Texto: "Não é uma sequência rígida nem um protocolo pronto: são as camadas que, juntas, permitem entender como o seu corpo está respondendo agora."
  Chip em cada card empilhado: "Etapa 1 de 8" … (decorativo)
- O que avaliamos (painel escuro): título "Uma leitura em conjunto, nunca um número *isolado*." (lead = description original da página)
  - História — "Linha do tempo dos sintomas, fases de vida e o que mudou."
  - Sintomas — "O que incomoda hoje, com que frequência e em que contexto."
  - Exames — "Resultados lidos em conjunto e comparados ao longo do tempo."
  - Composição corporal — "Músculo, gordura e distribuição — além do número da balança."
  - Sono — "Qualidade, regularidade e a sensação ao acordar."
  - Hormônios — "Interpretados dentro da fase de vida e do contexto clínico."
  - Comportamento — "Rotina, alimentação, movimento, estresse e vínculos."
  - Objetivos — "O que é importante para você — e o que é realista construir."
- Cartão para o conceito: pílula "A lente por trás do método"; texto "A estrutura conceitual autoral que organiza essa leitura clínica: a capacidade do organismo de responder, adaptar-se e recuperar-se."; link "Entenda o conceito"
- CTA final: CtaBand padrão, botão "Agendar consulta".

## /responsividade-biologica
- Introdução: pílula "A curva de resposta"; título "Saúde não é ficar parado: é conseguir *voltar*."; rótulo "O corpo precisa saber" (lista original em pílulas)
- Painel da curva (decorativo, sem números): título "Uma curva, quatro *momentos*."; legenda visual "Resposta do organismo" · "Ponto de equilíbrio"
  - Legenda (só leitores de tela): "Ilustração conceitual: uma linha que desce diante de um desafio, passa por adaptação e recuperação e retorna ao equilíbrio."
  - Fase 01 Desafio — "Todo estímulo pede uma resposta: uma noite mal dormida, um treino, uma fase hormonal, um período de estresse."
  - Fase 02 Adaptação — "O organismo se reorganiza para lidar com o que mudou."
  - Fase 03 Recuperação — "Depois do esforço, o corpo precisa de condições para se refazer."
  - Fase 04 Equilíbrio — "Não a imobilidade, mas a capacidade de voltar a um ponto funcional."
- Pílulas dos cards: "Responsividade preservada" (sálvia) / "Responsividade diminuída" (terracota)
- Sete dimensões: eyebrow "Uma lente, sete dimensões"; título "O que a Responsividade Biológica™ observa em *conjunto*."
  Lead: "Metabolismo, recuperação, sono, saúde hormonal, músculos, comportamento e ambiente não são lidos isoladamente: é a interação entre eles que interessa."
  - Metabolismo — "Como o corpo usa, armazena e disponibiliza energia." → /areas/emagrecimento-e-saude-metabolica
  - Recuperação — "A capacidade de se refazer depois de esforço, estresse ou adoecimento." → /areas/fadiga
  - Sono — "O período em que boa parte da reorganização do organismo acontece." → /areas/sono
  - Saúde hormonal — "Sinais que mudam com a fase de vida e precisam ser lidos em contexto." → /areas/saude-hormonal
  - Músculos — "Massa e função muscular como reserva para envelhecer com autonomia." → /areas/massa-muscular
  - Comportamento — "Rotina, alimentação, movimento e a forma de lidar com o estresse."
  - Ambiente — "O contexto em que a vida acontece: trabalho, vínculos, exposições e ritmo."
- Aviso conceitual: pílula "Importante" (texto do aviso é o original, em card claro com borda terracota).
- Cartão do artigo-pilar: "Ler o artigo".
- CTA final: CtaBand padrão, botão "Agendar avaliação".

## /relive-med-clinic
- Chip do cartão do logo (hero): "Nova Campinas · Campinas/SP"
- A clínica: título "Um espaço pensado para o tempo da *escuta*."; chip sobre a fachada "Rua Sir Alexander Fleming, 686"
- Como chegar: título "Nova Campinas, *Campinas*."; botão "Abrir no Google Maps"
- CTA final: CtaBand com eyebrow "Atendimento presencial", botão "Agendar consulta".

## /agendar
- CTA grande do hero: "Abrir WhatsApp" + telefone (mensagem pré-preenchida mantida:
  "Olá! Gostaria de receber informações sobre a consulta com a Dra. Marcela Verbena.")
- Chips sobre a foto do hero: "Atendimento presencial" · "Mediante agendamento prévio"; cartão de vidro com nome + endereço da Relive
- Como agendar: título "Quatro passos, sem *complicação*."
  1. Envie uma mensagem — "Fale com a equipe da Relive pelo WhatsApp. A mensagem inicial já vem pronta."
  2. Receba as orientações — "A equipe retorna com disponibilidade de agenda e as informações da primeira consulta."
  3. Confirme data e horário — "O atendimento é realizado mediante agendamento prévio."
  4. Consulta presencial — "Na Relive Med Clinic, em Nova Campinas — com tempo para escutar sua história."
- Pílulas: "Fale conosco" · "Atendimento presencial"
- Primeira consulta: título "O que levar no *dia*."
  Texto: "Nada disso é obrigatório — é o que ajuda a consulta a aproveitar melhor o tempo. A equipe confirma as orientações no agendamento."
  1. "Documento de identificação com foto."
  2. "Exames laboratoriais e de imagem recentes que você já tiver, de preferência em ordem de data."
  3. "Lista dos medicamentos, suplementos e doses que usa hoje."
  4. "Relatórios, receitas ou resumos de tratamentos anteriores, se houver."
  5. "Suas anotações: sintomas, como está o sono, a rotina e as dúvidas que quer levar à consulta."
  ⚠️ Confirmar com a equipe da Relive se há algo mais (ex.: carteirinha/guia de reembolso, jejum para alguma avaliação no dia).
- Como chegar: título "Nova Campinas, *Campinas*."
- Dúvidas frequentes: título "Antes de *agendar*." (perguntas e respostas também no JSON-LD FAQPage)
  - O atendimento é presencial? — "Sim. As consultas com a Dra. Marcela Verbena são presenciais, na Relive Med Clinic, em Campinas, e realizadas mediante agendamento prévio."
  - Como é feito o agendamento? — "Diretamente com a equipe da Relive Med Clinic, pelo WhatsApp. Ela informa a disponibilidade de agenda e envia as orientações para a primeira consulta."
  - Como é a primeira consulta? — "É uma avaliação médica individualizada, que começa pela escuta da sua história, dos sintomas, da rotina e das tentativas anteriores, e integra exames e outros dados clínicos."
  - Preciso fazer exames antes? — "Não é preciso providenciar exames por conta própria. Se você já tiver exames recentes, leve-os. A necessidade de novos exames é avaliada individualmente, em consulta." ⚠️ confirmar
  - Onde encontro informações sobre valores? — "Valores, formas de pagamento e disponibilidade são informados pela equipe da Relive no contato pelo WhatsApp."
  - Posso tirar dúvidas clínicas pelo WhatsApp? — "O WhatsApp da Relive é um canal de agendamento e informações administrativas. Questões clínicas são avaliadas em consulta, com a atenção que merecem." ⚠️ confirmar política da clínica
  - A consulta garante resultado? — "Não. Cada organismo responde de forma diferente. A proposta é uma avaliação criteriosa e um plano individualizado, revisto ao longo do acompanhamento."
- "Ficou outra dúvida? Fale com a equipe da Relive."
- Sem CtaBand nesta página (ela já é a conversão).
