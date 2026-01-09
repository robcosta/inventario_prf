function criarPlanilhaInventario_(pastaCsvId) {

  const pastaCsv = DriveApp.getFolderById(pastaCsvId);
  const nomePlanilha = pastaCsv.getName();

  // ==========================================================
  // 🔎 VERIFICA SE JÁ EXISTE PLANILHA COM O MESMO NOME NA PASTA
  // ==========================================================
  const planilhasExistentes = pastaCsv.getFilesByType(MimeType.GOOGLE_SHEETS);

  while (planilhasExistentes.hasNext()) {
    const file = planilhasExistentes.next();

    if (file.getName() === nomePlanilha) {
      const msg =
        `Já existe uma planilha chamada "${nomePlanilha}" nesta pasta.\n` +
        `Apague ou renomeie manualmente a planilha para continuar.`;

      Logger.log('[BOOTSTRAP][ERRO] ' + msg);
      throw new Error(msg);
    }
  }

  // ==========================================================
  // 🧱 CRIAÇÃO DA PLANILHA
  // ==========================================================
  const ss = SpreadsheetApp.create(nomePlanilha);
  const arquivoPlanilha = DriveApp.getFileById(ss.getId());

  pastaCsv.addFile(arquivoPlanilha);
  DriveApp.getRootFolder().removeFile(arquivoPlanilha);

  Logger.log(`[BOOTSTRAP] Planilha criada: ${nomePlanilha}`);
  Logger.log(`[BOOTSTRAP] ID da planilha: ${ss.getId()}`);

  const arquivos = pastaCsv.getFilesByType(MimeType.CSV);

  const abaPadrao = ss.getSheets()[0];
  let abaPadraoUsada = false;

  while (arquivos.hasNext()) {

    const csv = arquivos.next();
    Logger.log(`[BOOTSTRAP] Importando CSV: ${csv.getName()}`);

    const conteudo = Utilities.parseCsv(
      csv.getBlob().getDataAsString('UTF-8')
    );

    let sheet;

    if (!abaPadraoUsada) {
      sheet = abaPadrao;
      sheet.setName(removerExtensao_(csv.getName()));
      abaPadraoUsada = true;
    } else {
      sheet = ss.insertSheet(removerExtensao_(csv.getName()));
    }

    sheet
      .getRange(1, 1, conteudo.length, conteudo[0].length)
      .setValues(conteudo);
  }

  if (!abaPadraoUsada && ss.getSheets().length > 1) {
    ss.deleteSheet(abaPadrao);
    Logger.log('[BOOTSTRAP] Aba padrão removida.');
  }

  Logger.log('[BOOTSTRAP] Aplicando formatação institucional...');
  formatarPlanilhaInventario_Regras(ss.getId());
}

/**
 * ============================================================
 * UTIL — REMOVE EXTENSÃO DO NOME DO ARQUIVO
 * ============================================================
 */
function removerExtensao_(nomeArquivo) {
  return nomeArquivo.replace(/\.[^/.]+$/, '');
}
