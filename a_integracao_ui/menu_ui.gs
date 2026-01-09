/**
 * ============================================================
 * MENU DE INTEGRAÇÃO COM PLANILHA (CLIENTE)
 *   INVENTÁRIO PATRIMONIAL 2025 (v1.3.6)
 * ============================================================
 * 
 * 
 * Este arquivo NÃO faz parte do core da biblioteca.
 * Deve ser copiado para o projeto da planilha cliente
 * 
 * Obs: Dê o nome da biblioteca de 'inventario'
 * ID da biblioteca: 1_V7ZPCD6ReYXuFw4C_CLv8dI0CY-LXp2cUvmbG2G9XHJjxv0NuSdr0WV *  
 */
function onOpen() {

  SpreadsheetApp.getUi()
    .createMenu('📦 Inventário Patrimonial 2025')

    .addSubMenu(
      SpreadsheetApp.getUi().createMenu('⚙️ Configurações')
        .addItem('🏛️ Definir Unidade Gestora', 'ui_DefinirPlanilhaMae_')
        .addItem('📁 Definir pasta de fotos', 'ui_DefinirPastaFotos_')
        .addItem('🎨 Definir cor de destaque (ALVO)', 'ui_DefinirCorDestaque_')
    )

    .addSubMenu(
      SpreadsheetApp.getUi().createMenu('▶️ Processamento')
        .addItem('🚀 Executar processamento principal', 'ui_ExecutarProcessamento_')
    )

    .addSubMenu(
      SpreadsheetApp.getUi().createMenu('🧾 Planilha')
        .addItem('🖨️ Formatar planilha para impressão', 'ui_FormatarPlanilha_')
    )

    .addSubMenu(
      SpreadsheetApp.getUi().createMenu('📄 Exportação')
        .addItem('🖨️ Gerar PDF do Inventário', 'ui_GerarPDFInventario_')
    )
    .addSubMenu(
      SpreadsheetApp.getUi().createMenu('⚠️ Operações avançadas')
        .addItem('♻️ Resetar nomes para OCR (FORÇADO)', 'ui_RenomearImagens_')
    )

    .addSubMenu(
      SpreadsheetApp.getUi().createMenu('🧪 Diagnóstico')
        .addItem('🔍 Executar auto-diagnóstico', 'ui_Diagnostico_')
    )

    .addToUi();
}

/* ============================================================
 * MENU CONFIGURAÇÔES
 * PLANILHA MAE
 * ============================================================ */
function ui_DefinirPlanilhaMae_() {

  const ui = SpreadsheetApp.getUi();
  const props = PropertiesService.getScriptProperties();

  const atual = props.getProperty('UNIDADE_GESTORA') || '13FGSEn7ETEtuawX4FuXeLFDcbTchGXGNDrWV4aj8VZM';

  const resp = ui.prompt(
    '🏛️ Planilha MÃE (Unidade Gestora)',
    'Informe o ID da planilha MÃE:\n\n' +
    (atual ? `Valor atual:\n${atual}` : 'Nenhum valor definido ainda.'),
    ui.ButtonSet.OK_CANCEL
  );

  if (resp.getSelectedButton() !== ui.Button.OK) return;

  const valor = resp.getResponseText().trim();
  if (!valor) {
    ui.alert('❌ ID inválido.');
    return;
  }

  props.setProperty('UNIDADE_GESTORA', valor);
  ui.alert('✅ Planilha MÃE configurada com sucesso.');
}

/* ============================================================
 * MENU CONFIGURAÇÔES
 * PASTA FOTOS
 * ============================================================ */
function ui_DefinirPastaFotos_() {

  const ui = SpreadsheetApp.getUi();
  const props = PropertiesService.getScriptProperties();

  const atual = props.getProperty('PASTA_DRIVE_ID') || '';

  const resp = ui.prompt(
    '📁 Pasta de fotos',
    'Informe o ID da pasta do Google Drive:\n\n' +
    (atual ? `Valor atual:\n${atual}` : 'Nenhum valor definido ainda.'),
    ui.ButtonSet.OK_CANCEL
  );

  if (resp.getSelectedButton() !== ui.Button.OK) return;

  const valor = resp.getResponseText().trim();
  if (!valor) {
    ui.alert('❌ ID inválido.');
    return;
  }

  props.setProperty('PASTA_DRIVE_ID', valor);
  ui.alert('✅ Pasta de fotos configurada com sucesso.');
}

/* ============================================================
 * MENU CONFIGURAÇÔES
 * COR DE DESTAQUE
 * ============================================================ */
/**
 * ============================================================
 * UI — DEFINIR COR DE DESTAQUE (SELEÇÃO VISUAL)
 * ============================================================
 */
/*
function ui_DefinirCorDestaque_() {

  const html = HtmlService
    .createHtmlOutputFromFile('cor_destaque')
    .setSandboxMode(HtmlService.SandboxMode.IFRAME) // 🔥 ESSENCIAL
    .setWidth(350)
    .setHeight(300);

  SpreadsheetApp.getUi().showModalDialog(
    html,
    '🎨 Escolher cor de destaque'
  );
}
*/

/**
 * Recebe a cor escolhida pelo HTML
 */
/* function ui_SalvarCorDestaque_(hex) {

  if (!/^#[0-9A-F]{6}$/i.test(hex)) {
    throw new Error('Cor inválida recebida.');
  }

  PropertiesService
    .getScriptProperties()
    .setProperty('COR_DESTAQUE', hex);

  SpreadsheetApp.getActive().toast(
    `🎨 Cor de destaque definida: ${hex}`,
    'Inventário Patrimonial',
    5
  );
}
*/

function ui_DefinirCorDestaque_() {

  const ui = SpreadsheetApp.getUi();
  const props = PropertiesService.getScriptProperties();

  const atual = props.getProperty('COR_DESTAQUE') || '#45e665';

  const resp = ui.prompt(
    '🎨 Cor de destaque (ALVO)',
    'Informe a cor em HEX (#RRGGBB):\n\nValor atual:\n' + atual,
    ui.ButtonSet.OK_CANCEL
  );

  if (resp.getSelectedButton() !== ui.Button.OK) return;

  const cor = resp.getResponseText().trim();
  if (!/^#[0-9A-F]{6}$/i.test(cor)) {
    ui.alert('❌ Cor inválida.');
    return;
  }

  props.setProperty('COR_DESTAQUE', cor);
  ui.alert(`🎨 Cor atualizada para ${cor}`);
}


/* ============================================================
 * EXECUTAR PROCESSAMENTO PRINCIPAL
 * (PONTO DE ENTRADA VIA MENU)
 * ============================================================ */
function ui_ExecutarProcessamento_() {

  const planilhaAlvoId =
    PropertiesService.getScriptProperties().getProperty('PLANILHA_ALVO_ID');

  if (!planilhaAlvoId) {
    ui.alert(
      '❌ Planilha oficial não definida',
      'Execute o bootstrap de criação da planilha antes de processar.',
      ui.ButtonSet.OK
    );
    return;
  }


  //Retorna log sobre a biblioteca.
  testeBibliotecaInventario_();
  const ui = SpreadsheetApp.getUi();
  const props = PropertiesService.getScriptProperties();

  // 🔹 Monta CONFIG a partir das propriedades + contexto da planilha
  const CONFIG = {
    // Configuráveis pelo menu
    PASTA_DRIVE_ID: props.getProperty('PASTA_DRIVE_ID'),
    COR_DESTAQUE: props.getProperty('COR_DESTAQUE'),
    UNIDADE_GESTORA: props.getProperty('UNIDADE_GESTORA'),

    // Dinâmico: planilha onde o menu está instalado
    UNIDADE_RESPONSAVEL: planilhaAlvoId,

    // Fixos institucionais
    COR_DESTAQUE_MAE: '#b7b7b7',
    ABA_CONTROLE: '__CONTROLE_PROCESSAMENTO__',
    COL_TOMBAMENTO: 1,
    COL_DENOMINACAO: 2,

    // Primeira linha de dados
    PRIMEIRA_LINHA_DADOS: 6
  };

  // 🔎 Log defensivo (debug controlado)
  Logger.log('CONFIG RECEBIDO PELO MENU:');
  Logger.log(CONFIG);

  try {

    // 🔐 Chamada direta ao CORE (biblioteca)
    inventario.processarImagens(CONFIG);

    ui.alert(
      '✅ Processamento concluído',
      'O processamento das imagens foi finalizado com sucesso.\n\n' +
      'Consulte a aba de controle para auditoria.',
      ui.ButtonSet.OK
    );

  } catch (e) {

    // ❌ Erros funcionais ou de configuração
    Logger.log('ERRO AO EXECUTAR PROCESSAMENTO:');
    Logger.log(e);

    ui.alert(
      '❌ Erro no processamento',
      e.message || 'Erro inesperado ao executar o processamento.',
      ui.ButtonSet.OK
    );
  }
}

/* ============================================================
 * FORMATAR PLANILHA (UX)
 * ============================================================ */
function ui_FormatarPlanilha_() {

  const ui = SpreadsheetApp.getUi();

  const resultado = inventario.formatarPlanilhaInventario_Regras();

  if (resultado === false) {
    ui.alert(
      'ℹ️ Planilha já formatada',
      'Esta planilha já foi formatada anteriormente.\n\nNenhuma ação foi executada para evitar duplicidade.',
      ui.ButtonSet.OK
    );
    return;
  }

  ui.alert(
    '✅ Formatação concluída',
    'A planilha foi formatada com sucesso para impressão.',
    ui.ButtonSet.OK
  );
}

/* ============================================================
 * UI — GERAR PDF DO INVENTÁRIO
 * ============================================================ */

function ui_GerarPDFInventario_() {

  const ui = SpreadsheetApp.getUi();
  const ss = SpreadsheetApp.getActive();

  try {

    // ✅ Toast CORRETO
    ss.toast(
      '🖨️ Gerando PDF…',
      'Inventário Patrimonial',
      5
    );

    const CONFIG = {
      UNIDADE_RESPONSAVEL: ss.getId()
    };

    const resultado = inventario.gerarPDFInventario(CONFIG);

    ui.alert(
      '✅ PDF gerado com sucesso',
      `Arquivo: ${resultado.nome}\n\nO PDF foi salvo na mesma pasta da planilha.`,
      ui.ButtonSet.OK
    );

  } catch (e) {

    Logger.log('[PDF][ERRO]');
    Logger.log(e);

    ui.alert(
      '❌ Erro ao gerar PDF',
      e.message || 'Erro inesperado.',
      ui.ButtonSet.OK
    );
  }
}


/* ============================================================
 * RESETAR NOMES DAS IMAGENS (UX)
 * ============================================================ */
function ui_RenomearImagens_() {

  const ui = SpreadsheetApp.getUi();
  const props = PropertiesService.getScriptProperties();

  const pastaId = props.getProperty('PASTA_DRIVE_ID');

  if (!pastaId) {
    ui.alert(
      '❌ Pasta de fotos não configurada',
      'Defina a pasta de fotos antes de renomear imagens.',
      ui.ButtonSet.OK
    );
    return;
  }

  const confirm = ui.alert(
    'ATENÇÃO',
    'Esta operação renomeia TODAS as fotos da pasta.\n\nDeseja continuar?',
    ui.ButtonSet.YES_NO
  );

  if (confirm !== ui.Button.YES) return;

  inventario.renomearTodasImagens({
    PASTA_DRIVE_ID: pastaId
  });
}


/* ============================================================
 * DIAGNÓSTICO DA BIBLIOTECA
 * ============================================================ */
function ui_Diagnostico_() {
  inventario.executarDiagnostico();
}


/* ============================================================
 * FUNÇÃO AUXILIAR PARA INDICAR A ATUAL BIBLIOTECA.
 * ============================================================ */

function testeBibliotecaInventario_() {
  Logger.log('inventario existe? ' + (typeof inventario));
  Logger.log('menu_onOpen existe? ' + (typeof inventario.menu_onOpen));
  Logger.log('processarImagens existe? ' + (typeof inventario.processarImagens));
}

function definirPlanilhaOficial() {

  const ss = SpreadsheetApp.getActive();

  PropertiesService
    .getScriptProperties()
    .setProperty('PLANILHA_ALVO_ID', ss.getId());

  Logger.log('PLANILHA_OFICIAL definida com sucesso');
  Logger.log('Nome: ' + ss.getName());
  Logger.log('ID: ' + ss.getId());

  SpreadsheetApp.getUi().alert(
    '✅ Planilha oficial definida',
    'Esta planilha foi marcada como a planilha oficial do inventário.\n\n' +
    'Todas as operações futuras ocorrerão somente nela.',
    SpreadsheetApp.getUi().ButtonSet.OK
  );
}



