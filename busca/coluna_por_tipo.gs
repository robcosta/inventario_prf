/**
 * Busca o valor em todas as abas visíveis da planilha
 *
 * @param {Spreadsheet} ss
 * @param {number} colunaIndex 1-based
 * @param {string} valor
 * @return {Object|null}
 */
function buscarLinhaNaPlanilha_(ss, colunaIndex, valor, startRow) {

  const abas = ss.getSheets();

  for (const aba of abas) {

    if (aba.isSheetHidden()) continue;

    const linha = buscarValorNaColuna_(
      aba,
      colunaIndex,
      valor,
      startRow
    );

    if (linha !== null) {
      return {
        aba: aba.getName(),
        linha
      };
    }
  }

  return null;
}



