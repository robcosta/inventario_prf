/**
 * ============================================================
 * GERA PDF DO INVENTÁRIO (ABAS A–I)
 * ============================================================
 */
function gerarPDFInventario(CONFIG) {

  const ss = SpreadsheetApp.openById(CONFIG.UNIDADE_RESPONSAVEL);
  const file = DriveApp.getFileById(ss.getId());

  const pastaDestino = file.getParents().hasNext()
    ? file.getParents().next()
    : DriveApp.getRootFolder();

  const sheets = ss.getSheets()
    .filter(s => s.getName() !== '__CONTROLE_PROCESSAMENTO__');

  const pdfsGerados = [];

  sheets.forEach(sheet => {
    const pdf = exportarAbaParaPDF_(ss, sheet, pastaDestino);
    if (pdf) pdfsGerados.push(pdf.getName());
  });

  return {
    total: pdfsGerados.length,
    arquivos: pdfsGerados
  };
}


/**
 * ============================================================
 * EXPORTA UMA ABA PARA PDF (CÉLULAS SELECIONADAS)
 * ============================================================
 *
 * Replica exatamente:
 * Arquivo → Imprimir → Células selecionadas → PDF
 */
function exportarAbaParaPDF_(ss, sheet, pastaDestino) {

  const sheetId = sheet.getSheetId();
  const nomeAba = sheet.getName();

  const lastRow = sheet.getLastRow();
  if (lastRow < 1) return null;

  const range = `A1:I${lastRow}`;

  const url =
    `https://docs.google.com/spreadsheets/d/${ss.getId()}/export` +
    `?format=pdf` +
    `&portrait=true` +              // 🔥 RETRATO
    `&size=A4` +
    `&scale=2` +                    // ajuste automático
    `&top_margin=0.5` +
    `&bottom_margin=0.5` +
    `&left_margin=0.5` +
    `&right_margin=0.5` +
    `&gridlines=false` +
    `&printtitle=false` +
    `&sheetnames=false` +
    `&pagenumbers=true` +
    `&fzr=false` +
    `&gid=${sheetId}` +
    `&range=${encodeURIComponent(range)}`;

  const response = UrlFetchApp.fetch(url, {
    headers: {
      Authorization: 'Bearer ' + ScriptApp.getOAuthToken()
    }
  });

  const blob = response.getBlob()
    .setName(`${sheet.getName()}.pdf`);

  return pastaDestino.createFile(blob);
}
