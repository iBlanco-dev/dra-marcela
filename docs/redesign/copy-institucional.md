# Texto novo — páginas institucionais (Agente Institucional, v3 — família Relive)

Tudo abaixo é **texto novo** criado no redesign (branch `redesign`), para aprovação da cliente.
O texto original de cada página foi mantido integralmente (H1, leads, biografia, capítulos, etapas, listas,
avisos, FAQ), só reorganizado na linguagem visual da Relive Med Clinic. Itens com ⚠️ pedem confirmação.

Rótulos caixa-alta ("—— RÓTULO"), tags em pílula contornada e textos de botão são texto de interface — listados aqui também.
Padrão de títulos: romano + 2ª linha em itálico (`<em>`); as palavras dos H1 não mudaram.

## /sobre
- H1 (original): "Mais do que tratar doenças, *quero compreender como o corpo responde.*"
- Hero: botões "Agendar consulta" · "Minha abordagem"; tags sob o retrato "CRM-SP 121036" · "Medicina · UNIMES · 2005" · "Relive Med Clinic · Campinas"
- Biografia: rótulo "Biografia"; h2 "Uma médica que aprendeu a olhar para *o que os exames isolados não explicam.*"; legenda da foto "Escuta antes de prescrever"
- Fatos (rótulos): "Formada em Medicina" (2005) · "Pós-graduações" (2) · "Áreas de atuação" (13) · "Registro" (CRM-SP 121036)
- Bloco escuro: rótulo "A pergunta que orienta a trajetória" (o h2 é a frase original da pergunta); tags das dimensões
  (tiradas do texto original): Metabolismo · Recuperação · Sono · Saúde hormonal · Músculos · Comportamento · Ambiente
- Trajetória: h2 "Capítulos que constroem *uma médica.*"; legenda da foto "Estudo, escuta e raciocínio clínico: a rotina por trás de cada avaliação."; tag "2005" no 1º capítulo
- Formação e registro: h2 "Credenciais, *com transparência.*"; tags Graduação · Registro · Pós-graduação · Pós-graduação · Atuação
  - Nota: "Pós-graduações lato sensu são formação complementar e não equivalem a título de especialista (RQE)."
    ⚠️ Confirmar que as duas pós-graduações (de `lib/site.ts`) são lato sensu e que ela aceita a nota.
- Bastidores: h2 "Entre o consultório, o estudo *e a escuta.*"
- CTA final (CtaBand): eyebrow "Próximo passo" + título original "Uma consulta pensada para escutar sua história — não apenas seus exames."

## /abordagem
- H1 (original): "Compreender antes *de prescrever.*"
- Hero: botões "Conheça as oito etapas" (âncora #metodo) · "Agendar consulta"
- O método: h2 "Oito movimentos *de uma mesma consulta.*"
  Texto: "Não é uma sequência rígida nem um protocolo pronto: são as camadas que, juntas, permitem entender como o seu corpo está respondendo agora."
  - Rótulo de cada card "Etapa 01…08"; tags: Escuta clínica → "História" · Integração de dados → "Exames" · Metabolismo e recuperação → "Energia" ·
    Saúde hormonal → "Hormônios" · Composição corporal → "Corpo" · Comportamento e ambiente → "Rotina" · Plano individualizado → "Plano" ·
    Acompanhamento contínuo → "Continuidade"
- O que avaliamos (bloco escuro): h2 "Uma leitura em conjunto, nunca um número isolado." (subtítulo itálico = description original)
  - História — "Linha do tempo dos sintomas, fases de vida e o que mudou."
  - Sintomas — "O que incomoda hoje, com que frequência e em que contexto."
  - Exames — "Resultados lidos em conjunto e comparados ao longo do tempo."
  - Composição corporal — "Músculo, gordura e distribuição — além do número da balança."
  - Sono — "Qualidade, regularidade e a sensação ao acordar."
  - Hormônios — "Interpretados dentro da fase de vida e do contexto clínico."
  - Comportamento — "Rotina, alimentação, movimento, estresse e vínculos."
  - Objetivos — "O que é importante para você — e o que é realista construir."
- Caixa contornada para o conceito: h2 "Responsividade Biológica™"; rótulo "A lente por trás do método"; texto "A estrutura conceitual autoral que
  organiza essa leitura clínica: a capacidade do organismo de responder, adaptar-se e recuperar-se."; caixa decorativa "A curva de resposta"; botão "Entenda o conceito"
- CTA final: CtaBand padrão, botão "Agendar consulta".

## /responsividade-biologica
- Hero sem foto: curva de resposta desenhada em taupe sob o lead (decorativa).
- Introdução: rótulo "A curva de resposta"; h2 "Saúde não é ficar parado: *é conseguir voltar.*"; título itálico "O corpo precisa saber." (lista original numerada)
- Bloco escuro da curva: rótulo "Uma lente conceitual"; h2 "Uma curva, *quatro momentos.*"; legendas visuais "Resposta do organismo" · "Ponto de equilíbrio"
  - Legenda (só leitores de tela): "Ilustração conceitual: uma linha que desce diante de um desafio, passa por adaptação e recuperação e retorna ao equilíbrio."
  - Fase 01 Desafio — "Todo estímulo pede uma resposta: uma noite mal dormida, um treino, uma fase hormonal, um período de estresse."
  - Fase 02 Adaptação — "O organismo se reorganiza para lidar com o que mudou."
  - Fase 03 Recuperação — "Depois do esforço, o corpo precisa de condições para se refazer."
  - Fase 04 Equilíbrio — "Não a imobilidade, mas a capacidade de voltar a um ponto funcional."
- Cards preservada × diminuída: rótulos "Responsividade preservada" / "Responsividade diminuída"; tags "Equilíbrio" / "Sinais";
  caixas internas "O organismo tende a responder melhor a" (lista original) / "Sinais frequentes" (lista original)
- Sete dimensões: rótulo "Uma lente, sete dimensões"; h2 "O que a Responsividade Biológica™ observa *em conjunto.*"
  Lead: "Metabolismo, recuperação, sono, saúde hormonal, músculos, comportamento e ambiente não são lidos isoladamente: é a interação entre eles que interessa."
  Cards: rótulo "Dimensão 01…07", tag "Área de atuação" (quando há link), caixa "O que observa", botão "Ver a área"
  - Metabolismo — "Como o corpo usa, armazena e disponibiliza energia." → /areas/emagrecimento-e-saude-metabolica
  - Recuperação — "A capacidade de se refazer depois de esforço, estresse ou adoecimento." → /areas/fadiga
  - Sono — "O período em que boa parte da reorganização do organismo acontece." → /areas/sono
  - Saúde hormonal — "Sinais que mudam com a fase de vida e precisam ser lidos em contexto." → /areas/saude-hormonal
  - Músculos — "Massa e função muscular como reserva para envelhecer com autonomia." → /areas/massa-muscular
  - Comportamento — "Rotina, alimentação, movimento e a forma de lidar com o estresse."
  - Ambiente — "O contexto em que a vida acontece: trabalho, vínculos, exposições e ritmo."
- Aviso conceitual: rótulo "Importante" (texto do aviso é o original, em caixa linho).
- Caixa do artigo-pilar: "Seu corpo ainda responde?" + texto original + botão "Ler o artigo".
- CTA final: CtaBand padrão, botão "Agendar avaliação".

## /relive-med-clinic
- Hero (fachada real escurecida ao fundo): botões "Agendar consulta" · "Conheça o site da Relive ↗"
- A clínica: h2 "Um espaço pensado *para o tempo da escuta.*"; cards Ambiente/Filosofia/Estrutura (texto original) com rótulos
  "Espaço" · "Cuidado" · "Tecnologia" e tag "Relive Med Clinic"
- Bloco escuro (extensão do site da clínica, logo creme + marca d'água): rótulo "reliveclinic.com.br"; h2 = ogDescription original
  "O espaço onde a visão de medicina da Dra. Marcela Verbena ganha forma."; subtítulo itálico **novo**
  "Tecnologias e protocolos da clínica estão no site da Relive."; botões "Conheça o site da Relive ↗" · "@relivemedclinic ↗"
- Onde estamos: h2 "Nova Campinas, *Campinas.*" + cartão da clínica (ver abaixo)
- CTA final: CtaBand com eyebrow "Atendimento presencial", botão "Agendar consulta".

## Cartão da clínica (/relive-med-clinic e /agendar) — padrão "Duas casas em Campinas"
- Rótulo "Atendimento presencial"; nome "Relive *Med Clinic.*"; endereço sublinhado (link p/ Google Maps)
  "Rua Sir Alexander Fleming, 686 / Nova Campinas, Campinas · SP / CEP 13092-140"
  ⚠️ CEP tirado do site da própria Relive (black.reliveclinic.com.br) — confirmar; não está em `lib/site.ts` nem no JSON-LD.
- Botões "Ver no mapa ↗" (contorno) · "Agendar aqui" (carvão; em /agendar abre o WhatsApp com a mensagem pronta)
- Contatos em linhas finas: "WhatsApp (19) 99966-2334" · "Instagram @relivemedclinic"

## /agendar
- Hero: botão creme "Envie uma mensagem →" com ícone do WhatsApp (mensagem pré-preenchida mantida:
  "Olá! Gostaria de receber informações sobre a consulta com a Dra. Marcela Verbena."), botão contorno "@relivemedclinic";
  tags "WhatsApp (19) 99966-2334" · "Atendimento presencial" · "Mediante agendamento prévio"
- Como agendar: h2 "Quatro passos, *sem complicação.*" — cards "Passo 01…04" com tags "WhatsApp" · "Equipe Relive" · "Agenda" · "Campinas"
  1. Envie uma mensagem — "Fale com a equipe da Relive pelo WhatsApp. A mensagem inicial já vem pronta." (caixa "Mensagem inicial" mostra o texto; botão "Abrir WhatsApp")
  2. Receba as orientações — "A equipe retorna com disponibilidade de agenda e as informações da primeira consulta."
  3. Confirme data e horário — "O atendimento é realizado mediante agendamento prévio."
  4. Consulta presencial — "Na Relive Med Clinic, em Nova Campinas — com tempo para escutar sua história." (caixa linho com o endereço)
- Caixa contornada: h2 "WhatsApp da Relive"; "Envie uma mensagem — nossa equipe retorna com as informações da consulta."; botão "Abrir WhatsApp (19) 99966-2334"
- O que levar (lista numerada fina, como "Regras gerais."): rótulo "Primeira consulta"; título itálico "O que levar no dia."
  Texto: "Nada disso é obrigatório — é o que ajuda a consulta a aproveitar melhor o tempo. A equipe confirma as orientações no agendamento."
  1. "Documento de identificação com foto."
  2. "Exames laboratoriais e de imagem recentes que você já tiver, de preferência em ordem de data."
  3. "Lista dos medicamentos, suplementos e doses que usa hoje."
  4. "Relatórios, receitas ou resumos de tratamentos anteriores, se houver."
  5. "Suas anotações: sintomas, como está o sono, a rotina e as dúvidas que quer levar à consulta."
  ⚠️ Confirmar com a equipe da Relive se há algo mais (ex.: guia de reembolso, jejum para alguma avaliação no dia).
- Onde estamos: h2 "Nova Campinas, *Campinas.*" + cartão da clínica + texto original "Após o contato pelo WhatsApp…"
- Dúvidas frequentes: h2 "Antes *de agendar.*" (perguntas e respostas também no JSON-LD FAQPage)
  - O atendimento é presencial? — "Sim. As consultas com a Dra. Marcela Verbena são presenciais, na Relive Med Clinic, em Campinas, e realizadas mediante agendamento prévio."
  - Como é feito o agendamento? — "Diretamente com a equipe da Relive Med Clinic, pelo WhatsApp. Ela informa a disponibilidade de agenda e envia as orientações para a primeira consulta."
  - Como é a primeira consulta? — "É uma avaliação médica individualizada, que começa pela escuta da sua história, dos sintomas, da rotina e das tentativas anteriores, e integra exames e outros dados clínicos."
  - Preciso fazer exames antes? — "Não é preciso providenciar exames por conta própria. Se você já tiver exames recentes, leve-os. A necessidade de novos exames é avaliada individualmente, em consulta." ⚠️ confirmar
  - Onde encontro informações sobre valores? — "Valores, formas de pagamento e disponibilidade são informados pela equipe da Relive no contato pelo WhatsApp."
  - Posso tirar dúvidas clínicas pelo WhatsApp? — "O WhatsApp da Relive é um canal de agendamento e informações administrativas. Questões clínicas são avaliadas em consulta, com a atenção que merecem." ⚠️ confirmar política da clínica
  - A consulta garante resultado? — "Não. Cada organismo responde de forma diferente. A proposta é uma avaliação criteriosa e um plano individualizado, revisto ao longo do acompanhamento."
- "Ficou outra dúvida? Fale com a equipe da Relive."
- Sem CtaBand nesta página (ela já é a conversão).
