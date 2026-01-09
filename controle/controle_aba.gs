/**
 * ============================================================
 * CONTROLE — OBTENÇÃO / CRIAÇÃO DA ABA
 * ============================================================
 */

function controleObterOuCriarAba_(CONFIG) {

  const ss = SpreadsheetApp.openById(CONFIG.UNIDADE_RESPONSAVEL);
  let sheet = ss.getSheetByName(CONFIG.ABA_CONTROLE);

  if (!sheet) {
    sheet = ss.insertSheet(CONFIG.ABA_CONTROLE);

    const schema = obterSchemaControle_();
    sheet.getRange(1, 1, 1, schema.length).setValues([schema]);
    sheet.setFrozenRows(1);

    // Visual mínimo
    sheet.getRange(1, 1, 1, schema.length).setFontWeight('bold');

    return sheet;
  }

  return sheet;
}
