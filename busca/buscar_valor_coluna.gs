/**
 * Procura o valor exato em uma coluna específica
 *
 * @param {Sheet} sheet
 * @param {number} colunaIndex 1-based
 * @param {string} valor
 * @return {number|null}
 */
function buscarValorNaColuna_(sheet, colunaIndex, valor, startRow) {

  const lastRow = sheet.getLastRow();
  if (lastRow < startRow) return null;

  const range = sheet.getRange(
    startRow,
    colunaIndex,
    lastRow - startRow + 1,
    1
  );

  const valores = range.getValues();

  const procurado = String(valor).replace(/\D/g, '');

  for (let i = 0; i < valores.length; i++) {

    const celula = String(valores[i][0]).replace(/\D/g, '');

    if (celula === procurado) {
      return i + startRow; // linha real (1-based)
    }
  }

  return null;
}


