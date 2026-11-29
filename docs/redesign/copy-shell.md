# Textos novos — Agente Shell (header, rodapé, hero interno, 404, documentos)

Todo texto abaixo é **novo** (não existia no site original) e precisa de aprovação da cliente.
Textos existentes (navegação, rodapé, aviso médico, documentos jurídicos, 404) foram mantidos verbatim.

| Local | Texto novo | Observação |
|---|---|---|
| Todas as páginas — link de acessibilidade (aparece só ao navegar por teclado) | "Pular para o conteúdo" | Acessibilidade |
| Header — botão WhatsApp (só leitor de tela) | "WhatsApp da Relive Med Clinic: (19) 99966-2334 (abre em nova aba)" | aria-label |
| Menu mobile — rodapé do menu | "Relive Med Clinic" + endereço + "WhatsApp (19) 99966-2334" + "@relivemedclinic" + "Dra. Marcela Verbena — Médica, CRM-SP 121036" | Dados já existentes, reapresentados |
| WhatsApp flutuante (todas as páginas) | Rótulo "WhatsApp"; aria-label "Conversar no WhatsApp com a Relive Med Clinic (abre em nova aba)" | |
| Rodapé — eyebrow | "Próximo passo" | |
| Rodapé — chamada grande (v2) | "Vamos conversar sobre o seu *corpo*?" (texto de destaque, não é heading) | **Novo na v2** |
| Rodapé — botões (v2) | "Agende sua avaliação" (→ /agendar) · "WhatsApp" (↗ wa.me) | "Agende sua avaliação" já existia como chamada |
| Rodapé — linha abaixo da chamada | "Atendimento presencial na Relive Med Clinic, em Campinas. O agendamento é feito pela equipe da clínica, via WhatsApp." | Baseado no texto de /agendar |
| Rodapé — coluna | Título "Contato" (WhatsApp e Instagram migraram da coluna "Atendimento" para cá) | |
| Rodapé — link de mapa | "Ver no mapa" (abre Google Maps; leitor de tela: "abre o Google Maps em nova aba") | |
| Rodapé — barra inferior | "Voltar ao topo" | |
| Rodapé — assinatura gigante decorativa | "Marcela *Verbena*" (via CSS, não entra no texto da página) | |
| 404 — selo no "0" do 404 (v2) | "Desvio" | Decorativo (aria-hidden); "De volta ao caminho" saiu na v2 |
| 404 — frase sob a curva | "Todo percurso admite desvios. Daqui, há bons caminhos de volta." | |
| Documentos institucionais — sumário | "Neste documento" / mobile: "Neste documento · N seções" | |

## Adições da v2 (Agente Shell)

| Local | Texto novo | Observação |
|---|---|---|
| Header — botão do menu (≥ 640px) | "Menu" / no menu aberto: "Fechar" | Visual; aria-label continua "Abrir menu"/"Fechar menu" |
| Header — marca | "Médica · CRM-SP 121036" sob "Marcela Verbena" (antes com travessão) | Mesmo dado |
| Menu mobile — botão extra | "Conversar no WhatsApp" | Mesmo rótulo do CtaBand |
| Documentos institucionais | "Última atualização: <data>" passou para o hero, como selo | Texto igual, só mudou de lugar |
| Documentos institucionais — sumário | "Neste documento" + contador de seções | |
| 404 | Botões "Buscar nos artigos" e "Voltar ao início" (já existiam); cards numerados 01–06 | |

## Adições/alterações da v3 (Agente Shell — família Relive)

| Local | Texto novo | Observação |
|---|---|---|
| Header — botão principal | "Agendar" (antes "Agendar consulta") | Como o "AGENDAR" do site da Relive; no menu mobile continua "Agendar consulta" |
| Header / menu — marca | "Marcela *Verbena*" + "Médica · CRM-SP 121036" | Mesmos dados, nova tipografia |
| Rodapé — bloco da clínica | "Relive *Med Clinic.*" como título do endereço; botões "Ver no mapa ↗" e **"Agendar aqui"** (→ /agendar) | "Agendar aqui" é novo (padrão dos cards de unidade da Relive) |
| Rodapé — assinatura | Logo da Relive (creme) + "Fundadora da Relive Med Clinic" | Novo; alt do logo: "Logotipo da Relive Med Clinic" |
| CTA final (todas as páginas) | Sem texto novo — mesmo eyebrow/título/lead/botões, agora numa caixa de contorno fino | |
| Documentos institucionais | "Nota." antes do aviso de versão inicial | Novo (rótulo curto) |
| 404 | "404" gigante decorativo (aria-hidden); selo "Desvio" saiu | |
