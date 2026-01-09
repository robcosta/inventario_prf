/**
 * ============================================================
 * OCR — VISION API
 * ============================================================
 */

function chamarVisionApi_(base64Imagem) {
  const apiKey = obterVisionApiKey_();

  const url =
    'https://vision.googleapis.com/v1/images:annotate?key=' + apiKey;

  const payload = {
    requests: [{
      image: { content: base64Imagem },
      features: [{
        type: 'TEXT_DETECTION'
      }]
    }]
  };

  const response = UrlFetchApp.fetch(url, {
    method: 'post',
    contentType: 'application/json',
    payload: JSON.stringify(payload),
    muteHttpExceptions: true
  });

  const status = response.getResponseCode();
  const body = response.getContentText();

  if (status !== 200) {
    throw criarErroOCR_(
      'VISION_HTTP_' + status,
      'Erro HTTP na Vision API',
      body
    );
  }

  const json = JSON.parse(body);

  if (json.error) {
    throw criarErroOCR_(
      'VISION_API_ERROR',
      json.error.message,
      json.error
    );
  }

  return json;
}

