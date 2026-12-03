/**
 * Planilha de posts → site da Dra. Marcela Verbena (Google Apps Script).
 *
 * Instalação (uma vez): ver docs/PUBLICACAO-AUTOMATICA.md
 *   1. Na planilha: Extensões → Apps Script → apague o conteúdo e cole este arquivo → Salvar.
 *   2. Recarregue a planilha. Vai aparecer o menu “Site”.
 *   3. Site → Configurar planilha (cria as colunas e as listas de opções).
 *   4. Site → Configurar conexão (endereço do site e chave de publicação).
 *   5. Site → Ativar publicação automática (autorize o acesso quando o Google pedir).
 *
 * Uso: cada linha é um post. Ao mudar o Status para “Aprovado”, o post é enviado ao site e
 * publicado; a planilha recebe “Publicado” + o link (ou “Erro” + o motivo em Resultado).
 * A cada 5 minutos o script também publica linhas “Aprovado” que tenham sido preenchidas por
 * outra automação (o Google não avisa edições feitas por automações).
 */

const COLUNAS = {
  status: 'Status',
  titulo: 'Título',
  resumo: 'Resumo',
  area: 'Área',
  conteudo: 'Conteúdo',
  tituloGoogle: 'Título para o Google',
  descricaoGoogle: 'Descrição para o Google',
  slug: 'Endereço (slug)',
  dataPublicacao: 'Data de publicação',
  resultado: 'Resultado',
  link: 'Link',
};

const STATUS = {
  rascunho: 'Rascunho',
  aprovado: 'Aprovado',
  publicando: 'Publicando…',
  publicado: 'Publicado',
  erro: 'Erro',
};

/** Áreas do site (iguais às do painel). Se uma área nova for criada no painel, inclua aqui. */
const AREAS = [
  'Composição corporal',
  'Emagrecimento e saúde metabólica',
  'Fadiga',
  'Libido e saúde feminina',
  'Longevidade e prevenção',
  'Massa muscular',
  'Menopausa e saúde da mulher',
  'Nutrição',
  'Resistência insulínica',
  'Saúde hormonal',
  'Saúde intestinal e inflamação',
  'Sono e recuperação',
  'Tireoide',
];

const FUSO = 'America/Sao_Paulo';

// ---------------------------------------------------------------------------
// Menu
// ---------------------------------------------------------------------------

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('Site')
    .addItem('Publicar aprovados agora', 'publicarAprovados')
    .addItem('Validar linha selecionada (sem publicar)', 'validarLinhaSelecionada')
    .addSeparator()
    .addItem('Configurar planilha', 'configurarPlanilha')
    .addItem('Configurar conexão', 'configurarConexao')
    .addItem('Ativar publicação automática', 'ativarPublicacaoAutomatica')
    .addToUi();
}

// ---------------------------------------------------------------------------
// Configuração
// ---------------------------------------------------------------------------

function configurarPlanilha() {
  const sheet = SpreadsheetApp.getActiveSheet();
  const nomes = Object.values(COLUNAS);
  const atuais = sheet.getRange(1, 1, 1, Math.max(sheet.getLastColumn(), 1)).getValues()[0].map(String);
  const faltando = nomes.filter((n) => atuais.indexOf(n) === -1);
  if (faltando.length) {
    const inicio = atuais.filter((v) => v !== '').length + 1;
    sheet.getRange(1, inicio, 1, faltando.length).setValues([faltando]);
  }
  sheet.setFrozenRows(1);
  sheet.getRange(1, 1, 1, sheet.getLastColumn()).setFontWeight('bold');

  const col = mapaColunas_(sheet);
  const linhas = Math.max(sheet.getMaxRows() - 1, 1);
  sheet
    .getRange(2, col.status, linhas, 1)
    .setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(Object.values(STATUS), true).build());
  sheet
    .getRange(2, col.area, linhas, 1)
    .setDataValidation(SpreadsheetApp.newDataValidation().requireValueInList(AREAS, true).build());
  sheet.getRange(2, col.conteudo, linhas, 1).setWrap(false);
  sheet.getRange(2, col.dataPublicacao, linhas, 1).setNumberFormat('dd/mm/yyyy');
  SpreadsheetApp.getUi().alert('Planilha configurada.');
}

function configurarConexao() {
  const ui = SpreadsheetApp.getUi();
  const props = PropertiesService.getScriptProperties();
  const site = ui.prompt(
    'Endereço do site',
    'Ex.: https://www.dramarcelaverbena.com.br (atual: ' + (props.getProperty('SITE_URL') || 'não configurado') + ')',
    ui.ButtonSet.OK_CANCEL,
  );
  if (site.getSelectedButton() !== ui.Button.OK) return;
  const chave = ui.prompt('Chave de publicação', 'Cole a PUBLISH_API_KEY (fornecida pelo desenvolvedor).', ui.ButtonSet.OK_CANCEL);
  if (chave.getSelectedButton() !== ui.Button.OK) return;
  const url = site.getResponseText().trim().replace(/\/+$/, '');
  if (url) props.setProperty('SITE_URL', url);
  if (chave.getResponseText().trim()) props.setProperty('PUBLISH_API_KEY', chave.getResponseText().trim());
  ui.alert('Conexão salva.');
}

function ativarPublicacaoAutomatica() {
  const ss = SpreadsheetApp.getActive();
  ScriptApp.getProjectTriggers().forEach((t) => {
    if (['aoEditar', 'publicarAprovados'].indexOf(t.getHandlerFunction()) !== -1) ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger('aoEditar').forSpreadsheet(ss).onEdit().create();
  ScriptApp.newTrigger('publicarAprovados').timeBased().everyMinutes(5).create();
  SpreadsheetApp.getUi().alert('Publicação automática ativada: ao marcar “Aprovado”, o post vai para o site.');
}

// ---------------------------------------------------------------------------
// Gatilhos
// ---------------------------------------------------------------------------

/** Gatilho instalável de edição: Status → “Aprovado” publica a linha. */
function aoEditar(e) {
  if (!e || !e.range) return;
  const sheet = e.range.getSheet();
  const col = mapaColunas_(sheet);
  if (!col.status) return;
  const primeira = e.range.getRow();
  const ultima = primeira + e.range.getNumRows() - 1;
  if (e.range.getColumn() > col.status || e.range.getLastColumn() < col.status) return;
  for (let row = Math.max(primeira, 2); row <= ultima; row++) {
    if (String(sheet.getRange(row, col.status).getValue()).trim() === STATUS.aprovado) {
      publicarLinha_(sheet, row, false);
    }
  }
}

/** Publica todas as linhas com Status “Aprovado” (menu e gatilho de 5 em 5 minutos). */
function publicarAprovados() {
  const sheet = SpreadsheetApp.getActive().getSheets().find((s) => mapaColunas_(s).status) || SpreadsheetApp.getActiveSheet();
  const col = mapaColunas_(sheet);
  if (!col.status) return;
  const ultima = sheet.getLastRow();
  if (ultima < 2) return;
  const status = sheet.getRange(2, col.status, ultima - 1, 1).getValues();
  status.forEach((v, i) => {
    if (String(v[0]).trim() === STATUS.aprovado) publicarLinha_(sheet, i + 2, false);
  });
}

function validarLinhaSelecionada() {
  const sheet = SpreadsheetApp.getActiveSheet();
  const row = sheet.getActiveRange().getRow();
  if (row < 2) return SpreadsheetApp.getUi().alert('Selecione uma linha de post (a partir da linha 2).');
  publicarLinha_(sheet, row, true);
}

// ---------------------------------------------------------------------------
// Publicação
// ---------------------------------------------------------------------------

function publicarLinha_(sheet, row, apenasValidar) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) return;
  try {
    const col = mapaColunas_(sheet);
    const cel = (nome) => (col[nome] ? sheet.getRange(row, col[nome]) : null);
    const valor = (nome) => (col[nome] ? sheet.getRange(row, col[nome]).getValue() : '');

    // Evita publicar duas vezes (ex.: gatilho de edição + gatilho de 5 min ao mesmo tempo).
    if (!apenasValidar && String(valor('status')).trim() !== STATUS.aprovado) return;

    const props = PropertiesService.getScriptProperties();
    const site = props.getProperty('SITE_URL');
    const chave = props.getProperty('PUBLISH_API_KEY');
    if (!site || !chave) {
      escrever_(cel, STATUS.erro, 'Conexão não configurada: menu Site → Configurar conexão.', '', apenasValidar);
      return;
    }

    if (!apenasValidar) cel('status').setValue(STATUS.publicando);
    SpreadsheetApp.flush();

    const data = valor('dataPublicacao');
    const payload = {
      titulo: String(valor('titulo')).trim(),
      resumo: String(valor('resumo')).trim(),
      area: String(valor('area')).trim(),
      conteudo: String(valor('conteudo')),
      slug: String(valor('slug')).trim(),
      tituloGoogle: String(valor('tituloGoogle')).trim(),
      descricaoGoogle: String(valor('descricaoGoogle')).trim(),
      dataPublicacao: data instanceof Date ? Utilities.formatDate(data, FUSO, 'yyyy-MM-dd') : String(data).trim(),
      validarApenas: apenasValidar,
    };

    let resposta;
    try {
      resposta = UrlFetchApp.fetch(site + '/api/publicar', {
        method: 'post',
        contentType: 'application/json',
        headers: { Authorization: 'Bearer ' + chave },
        payload: JSON.stringify(payload),
        muteHttpExceptions: true,
      });
    } catch (err) {
      escrever_(cel, STATUS.erro, 'Não foi possível falar com o site: ' + err, '', apenasValidar);
      return;
    }

    let corpo = {};
    try {
      corpo = JSON.parse(resposta.getContentText());
    } catch (err) {
      corpo = { ok: false, erros: ['Resposta inesperada do site (HTTP ' + resposta.getResponseCode() + ').'] };
    }
    const avisos = (corpo.avisos || []).length ? '\nSugestões:\n- ' + corpo.avisos.join('\n- ') : '';
    const agora = Utilities.formatDate(new Date(), FUSO, 'dd/MM/yyyy HH:mm');

    if (corpo.ok && corpo.publicado) {
      escrever_(cel, STATUS.publicado, 'Publicado em ' + agora + avisos, corpo.url, false);
    } else if (corpo.ok) {
      escrever_(
        cel,
        null,
        'Validado em ' + agora + ': pronto para publicar (' + corpo.topicos + ' tópicos, ' + corpo.perguntas +
          ' perguntas, ' + corpo.referencias + ' referências).' + avisos,
        '',
        true,
      );
    } else {
      const erros = (corpo.erros || ['Erro desconhecido.']).join('\n- ');
      escrever_(cel, STATUS.erro, 'Não publicado:\n- ' + erros + avisos, corpo.url || '', apenasValidar);
    }
  } finally {
    lock.releaseLock();
  }
}

function escrever_(cel, status, resultado, link, apenasValidar) {
  if (status && !apenasValidar && cel('status')) cel('status').setValue(status);
  if (cel('resultado')) cel('resultado').setValue(resultado);
  if (link && cel('link')) cel('link').setValue(link);
}

/** { status: 1, titulo: 2, … } a partir dos nomes na linha 1 (a ordem das colunas é livre). */
function mapaColunas_(sheet) {
  const ultima = sheet.getLastColumn();
  const mapa = {};
  if (ultima < 1) return mapa;
  const cabecalho = sheet.getRange(1, 1, 1, ultima).getValues()[0].map((v) => String(v).trim());
  Object.keys(COLUNAS).forEach((chave) => {
    const i = cabecalho.indexOf(COLUNAS[chave]);
    if (i !== -1) mapa[chave] = i + 1;
  });
  return mapa;
}
