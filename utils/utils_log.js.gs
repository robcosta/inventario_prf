/**
 * ============================================================
 * LOG PADRÃO DO PIPELINE
 * ============================================================
 *
 * Centraliza logs técnicos do pipeline
 */
function logPipeline_(mensagem) {

  if (mensagem === undefined || mensagem === null) {
    Logger.log('[PIPELINE]');
    return;
  }

  if (typeof mensagem === 'object') {
    Logger.log('[PIPELINE] ' + JSON.stringify(mensagem));
    return;
  }

  Logger.log('[PIPELINE] ' + mensagem);
}

