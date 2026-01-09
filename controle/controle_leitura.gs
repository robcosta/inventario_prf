/**
 * ============================================================
 * OBTÉM O ÚLTIMO REGISTRO DE UM ARQUIVO NO CONTROLE
 * ============================================================
 *
 * @param {Object} CONFIG
 * @param {string} fileId
 * @return {Object|null}
 */
function controleObterUltimoRegistroPorArquivo_(CONFIG, fileId) {

  const ss = SpreadsheetApp.openById(CONFIG.UNIDADE_RESPONSAVEL);
  const sheet = ss.getSheetByName(CONFIG.ABA_CONTROLE);

  if (!sheet) {
    return null;
  }

  validarEstruturaAbaControle_(sheet);

  const lastRow = sheet.getLastRow();
  if (lastRow < 2) {
    return null;
  }

  const dados = sheet
    .getRange(2, 1, lastRow - 1, sheet.getLastColumn())
    .getValues();

  // 🔹 Varre de baixo para cima (último registro vence)
  for (let i = dados.length - 1; i >= 0; i--) {

    const linha = dados[i];

    const id = linha[1]; // Coluna "File ID"

    if (id === fileId) {
      return {
        dataHora: linha[0],
        fileId: linha[1],
        nomeOriginal: linha[2],
        nomeFinal: linha[3],
        status: linha[4],
        planilha: linha[5],
        linhaPlanilha: linha[6],
        tipoIdentificador: linha[7],
        valorIdentificador: linha[8],
        origemIdentificador: linha[9],
        tipoAlteracao: linha[10],
        tempoProcessamentoMs: linha[11],
        operador: linha[12],
        observacao: linha[13]
      };
    }
  }

  return null;
}

