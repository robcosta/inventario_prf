/* ============================================================
 * TESTE MANUAL — OCR EM IMAGEM DO DRIVE
 * ============================================================ */

/**
 * Executa OCR em uma imagem do Drive e retorna o texto detectado
 * @param {string} fileId - ID do arquivo no Drive
 */
function testarOCRImagemDrive_(fileId) {

  const token = obterTokenVision_();

  const file = DriveApp.getFileById(fileId);
  const blob = file.getBlob();

  const base64Image = Utilities.base64Encode(blob.getBytes());

  const payload = {
    requests: [
      {
        image: {
          content: base64Image
        },
        features: [
          {
            type: 'TEXT_DETECTION'
          }
        ]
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
    Logger.log('❌ Erro Vision API: ' + JSON.stringify(json.error));
    return;
  }

  const anotacoes = json.responses?.[0]?.textAnnotations;

  if (!anotacoes || anotacoes.length === 0) {
    Logger.log('⚠️ Nenhum texto detectado.');
    return;
  }

  // O primeiro item contém TODO o texto detectado
  const textoCompleto = anotacoes[0].description;

  Logger.log('===== TEXTO OCR DETECTADO =====');
  Logger.log(textoCompleto);
  Logger.log('===== FIM OCR =====');

  return textoCompleto;
}


function executarTesteOCRManual() {
// https://drive.google.com/file/d/1VhMvXhD0jrF-9VEqEAQmw0qXOqzEbUlX/view?usp=drive_link
  // 🔴 SUBSTITUA PELO ID REAL DA IMAGEM
  const fileId = '1VUdRnrbYmp2CeawoaZamzvzYlbSi7ahe';

  testarOCRImagemDrive_(fileId);
}


