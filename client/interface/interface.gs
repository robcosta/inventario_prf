/**
 * ============================================================
 * MENU — INVENTÁRIO PATRIMONIAL 2025 (v1.3)
 * 
 * Obs: Dê o nome da biblioteca de 'inventario'
 * ============================================================
 */
function onOpen() {

  SpreadsheetApp.getUi()
    .createMenu('📦 Inventário Patrimonial 2025')

    .addSubMenu(
      SpreadsheetApp.getUi().createMenu('⚙️ Configurações')
        .addItem('🏛️ Definir planilha MÃE', 'ui_DefinirPlanilhaMae_')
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
      SpreadsheetApp.getUi().createMenu('⚠️ Operações avançadas')
        .addItem('♻️ Resetar nomes para OCR (FORÇADO)', 'ui_RenomearImagens')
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

  const atual = props.getProperty('UNIDADE_GESTORA') || '';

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

  const ui = SpreadsheetApp.getUi();
  const props = PropertiesService.getScriptProperties();

  // 🔹 Monta CONFIG a partir das propriedades + contexto da planilha
  const CONFIG = {
    // Configuráveis pelo menu
    PASTA_DRIVE_ID: props.getProperty('PASTA_DRIVE_ID'),
    COR_DESTAQUE: props.getProperty('COR_DESTAQUE'),
    UNIDADE_GESTORA: props.getProperty('UNIDADE_GESTORA'),

    // Dinâmico: planilha onde o menu está instalado
    UNIDADE_RESPONSAVEL: SpreadsheetApp.getActive().getId(),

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
 * RESETAR NOMES DAS IMAGENS (UX)
 * ============================================================ */
function ui_RenomearImagens() {

  const ui = SpreadsheetApp.getUi();

  const confirm = ui.alert(
    'ATENÇÃO',
    'Esta operação renomeia TODAS as fotos da pasta.\n\nDeseja continuar?',
    ui.ButtonSet.YES_NO
  );

  if (confirm !== ui.Button.YES) return;

  const props = PropertiesService.getScriptProperties();

  const CONFIG = {
    PASTA_DRIVE_ID: props.getProperty('PASTA_DRIVE_ID')
  };

  inventario.renomearTodasImagens(CONFIG);
}





