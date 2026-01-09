/* ============================================================
 * RESOLUÇÃO DE IDENTIFICADOR VIA OCR
 * ============================================================ */

/**
 * Tenta resolver UM identificador válido a partir de uma imagem do Drive
 * usando OCR + regras de identificação.
 *
 * @param {string} fileId
 * @return {object|null} identificador { tipo, valor, subtipo? }
 */
function resolverIdentificadorViaOCR_(fileId) {

  const textoOCR = executarOCRImagem_(fileId);

  if (!textoOCR) {
    Logger.log('OCR não retornou texto.');
    return null;
  }

  const identificador = extrairIdentificadorDoOCR_(textoOCR);

  if (identificador) {
    Logger.log('Identificador resolvido via OCR:');
    Logger.log(identificador);
    return identificador; // 🔥 ESSA LINHA É O PONTO CRÍTICO
  }

  Logger.log('Falha total no OCR. Nenhum identificador resolvido.');
  return null;
}


/**
 * Executa OCR em uma imagem do Drive e retorna o texto detectado
 * (sem qualquer interpretação).
 *
 * @param {string} fileId
 * @return {string|null}
 */
function executarOCRImagem_(fileId) {

  const token = obterTokenVision_();

  const file = DriveApp.getFileById(fileId);
  const blob = file.getBlob();

  const base64Image = Utilities.base64Encode(blob.getBytes());

  const payload = {
    requests: [
      {
        image: { content: base64Image },
        features: [{ type: 'TEXT_DETECTION' }]
      }
    ]
  };

  const response = UrlFetchApp.fetch(
    'https://vision.googleapis.com/v1/images:annotate',
    {
      method: 'post',
      contentType: 'application/json',
      headers: {
        Authorization: 'Bearer ' + token
      },
      payload: JSON.stringify(payload),
      muteHttpExceptions: true
    }
  );

  const json = JSON.parse(response.getContentText());

  if (json.error) {
    throw new Error(JSON.stringify(json.error));
  }

  const anotacoes = json.responses?.[0]?.textAnnotations;

  if (!anotacoes || anotacoes.length === 0) {
    return null;
  }

  return anotacoes[0].description || null;
}

function testeResolverIdentificadorViaOCR() {

  const fileId = '1VUdRnrbYmp2CeawoaZamzvzYlbSi7ahe';

  const identificador = resolverIdentificadorViaOCR_(fileId);

  Logger.log('Resultado final:');
  Logger.log(identificador);
}

