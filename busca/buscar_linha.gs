/**
 * ============================================================
 * BUSCA DE LINHA EM PLANILHAS (ALVO / MÃE)
 * ============================================================
 *
 * @param {Object} identificador { tipo, valor }
 * @param {Object} CONFIG
 * @return {Object|null}
 */
function buscarLinhaEmPlanilhas_(identificador, CONFIG) {

  const coluna = colunaPorTipoIdentificador_(identificador.tipo, CONFIG);

  const startRow = CONFIG.PRIMEIRA_LINHA_DADOS || 2;

  // ALVO
  const alvo = buscarLinhaNaPlanilha_(
    SpreadsheetApp.openById(CONFIG.UNIDADE_RESPONSAVEL),
    coluna,
    identificador.valor,
    startRow
  );

  if (alvo) {
    return {
      planilha: 'ALVO',
      aba: alvo.aba,
      linha: alvo.linha
    };
  }

  // MÃE
  const mae = buscarLinhaNaPlanilha_(
    SpreadsheetApp.openById(CONFIG.UNIDADE_GESTORA),
    coluna,
    identificador.valor,
    startRow
  );

  if (mae) {
    return {
      planilha: 'MAE',
      aba: mae.aba,
      linha: mae.linha
    };
  }

  return null;
}


