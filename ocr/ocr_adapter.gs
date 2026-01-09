/**
 * ============================================================
 * OCR — ADAPTER (PONTO ÚNICO DE ENTRADA)
 * ============================================================
 *
 * @param {GoogleAppsScript.Drive.File} file
 * @return {Object|null} identificador OCR ou null
 */
function identificarViaOCR_(file) {

  try {
    const blob = file.getBlob();
    const base64 = Utilities.base64Encode(blob.getBytes());

    const resposta = chamarVisionApi_(base64);

    const texto =
      resposta.responses?.[0]?.fullTextAnnotation?.text;

    if (!texto) {
      return null;
    }

    return extrairIdentificadorDoTextoOCR_(texto);

  } catch (erro) {

    // OCR nunca pode quebrar o pipeline
    Logger.log('[OCR][FALHA]');
    Logger.log(JSON.stringify(erro));

    return null;
  }
}

