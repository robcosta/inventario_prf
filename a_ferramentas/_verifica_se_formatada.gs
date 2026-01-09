/**
 * ============================================================
 * VERIFICA SE A PLANILHA JÁ FOI FORMATADA
 * ============================================================
 *
 * Critério:
 * - A1:L1 mesclada
 * - Fonte tamanho 35
 * - Negrito
 *
 * @param {GoogleAppsScript.Spreadsheet.Sheet[]} sheets
 * @return {boolean}
 */
function planilhaJaFormatada_(sheets) {

  for (const sheet of sheets) {

    if (sheet.getName() === '__CONTROLE_PROCESSAMENTO__') {
      continue;
    }

    const range = sheet.getRange('A1:L1');

    if (
      range.isPartOfMerge() &&
      range.getFontSize() === 35 &&
      range.getFontWeight() === 'bold'
    ) {
      return true; // ✅ já formatada
    }
  }

  return false; // ❌ ainda não formatada
}

