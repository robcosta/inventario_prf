/**
 * ============================================================
 * MAIN — PONTO ÚNICO DE ENTRADA DA BIBLIOTECA
 * ============================================================
 *
 * @param {Object} CONFIG Configuração montada externamente (menu/UI)
 */
function processarImagens(CONFIG) {

  validarConfig_(CONFIG);

  
  // 🔥 NOVO — valida Vision antes de tudo
  validarVisionAPI_();

  // Log inicial (defensivo)  
  logInfo_('Processamento iniciado.');
  logInfo_({ CONFIG_RESUMIDO: resumirConfigParaLog_(CONFIG) });

  // Chamada do pipeline (core)
  executarPipeline_(CONFIG);

  logInfo_('Processamento finalizado.');
}

/**
 * Valida se o CONFIG contém os campos mínimos obrigatórios
 */
function validarConfig_(CONFIG) {

  if (!CONFIG || typeof CONFIG !== 'object') {
    throw new Error('CONFIG inválido ou não informado.');
  }

  const obrigatorios = [
    'PASTA_DRIVE_ID',
    'UNIDADE_RESPONSAVEL',
    'UNIDADE_GESTORA',
    'COR_DESTAQUE',
    'COR_DESTAQUE_MAE',
    'ABA_CONTROLE', 
    'PRIMEIRA_LINHA_DADOS'
  ];

  const faltando = obrigatorios.filter(k => !CONFIG[k]);

  if (faltando.length > 0) {
    throw new Error(
      'CONFIG incompleto. Campos ausentes: ' + faltando.join(', ')
    );
  }
}

/**
 * Delegação direta para o pipeline
 * MAIN não conhece regras internas
 */
function executarPipeline_(CONFIG) {
  pipelineExecutar_(CONFIG);
}

function logInfo_(msg) {
  Logger.log('[MAIN] ' + (typeof msg === 'string' ? msg : JSON.stringify(msg)));
}

function resumirConfigParaLog_(CONFIG) {
  return {
    PASTA_DRIVE_ID: CONFIG.PASTA_DRIVE_ID,
    UNIDADE_RESPONSAVEL: CONFIG.UNIDADE_RESPONSAVEL,
    UNIDADE_GESTORA: CONFIG.UNIDADE_GESTORA,
    COR_DESTAQUE: CONFIG.COR_DESTAQUE,
    COR_DESTAQUE_MAE: CONFIG.COR_DESTAQUE_MAE,
    ABA_CONTROLE: CONFIG.ABA_CONTROLE
  };
}

function menu_onOpen() {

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
    .addToUi();
}


