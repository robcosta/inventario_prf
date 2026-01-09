/**
 * ============================================================
 * PRÉ-VARREDURA DE IMAGENS ELEGÍVEIS
 * ============================================================
 *
 * @param {Object} CONFIG
 * @return {Object} { arquivos, total, tempoMs }
 */
function preVarreduraImagens_(CONFIG) {

  const inicio = Date.now();

  const pasta = DriveApp.getFolderById(CONFIG.PASTA_DRIVE_ID);
  const arquivos = pasta.getFiles();

  const elegiveis = [];

  let totalAnalisadas = 0;

  SpreadsheetApp.getActive().toast(
    '📂 Analisando fotos…',
    'Inventário Patrimonial',
    5
  );

  while (arquivos.hasNext()) {

    const file = arquivos.next();
    totalAnalisadas++;

    try {
      const elegibilidade = verificarElegibilidadeImagem_(file, CONFIG);

      if (elegibilidade.status !== 'IGNORADA') {
        elegiveis.push(file);
      }

    } catch (e) {
      // falha em uma imagem não interrompe a varredura
      Logger.log('Erro na pré-varredura: ' + file.getName());
      Logger.log(e);
    }
  }

  const tempoMs = Date.now() - inicio;

  SpreadsheetApp.getActive().toast(
    `📊 ${elegiveis.length} imagens elegíveis encontradas`,
    'Inventário Patrimonial',
    5
  );

  Logger.log(
    `[PRÉ-VARREDURA] ${elegiveis.length} elegíveis ` +
    `(analisadas ${totalAnalisadas}) em ${tempoMs} ms`
  );

  return {
    arquivos: elegiveis,
    total: elegiveis.length,
    tempoMs
  };
}

