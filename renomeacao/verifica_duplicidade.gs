/**
 * ============================================================
 * VERIFICA DUPLICIDADE DE NOME NA PASTA
 * ============================================================
 *
 * @param {GoogleAppsScript.Drive.File} fileAtual
 * @param {string} nomeDesejado
 * @param {string} pastaId
 * @return {boolean}
 */
function existeArquivoComMesmoNome_(fileAtual, nomeDesejado, pastaId) {

  const pasta = DriveApp.getFolderById(pastaId);
  const arquivos = pasta.getFilesByName(nomeDesejado);

  while (arquivos.hasNext()) {
    const f = arquivos.next();
    if (f.getId() !== fileAtual.getId()) {
      return true;
    }
  }

  return false;
}


/**
 * ============================================================
 * GERA NOME PARA FOTO REPETIDA
 * ============================================================
 *
 * @param {string} tombamento
 * @return {string}
 */
function gerarNomeRepetido_(tombamento) {
  return `REPETIDO - ${tombamento} - ${Date.now()}`;
}


