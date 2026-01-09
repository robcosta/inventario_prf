/**
 * ============================================================
 * TESTE COMPLETO — OCR COM IMAGEM REAL (VISION API)
 * ============================================================
 *
 * Mostra:
 * - Texto completo detectado
 * - Estrutura (páginas / blocos / palavras)
 */
function testeVisionOCRCompleto_() {

  // 🔴 SUBSTITUA PELO ID REAL DA IMAGEM NO DRIVE
  const IMAGE_FILE_ID = 'COLE_AQUI_O_ID_DA_IMAGEM';

  // 1️⃣ Ler imagem do Drive
  const file = DriveApp.getFileById(IMAGE_FILE_ID);
  const bytes = file.getBlob().getBytes();
  const base64 = Utilities.base64Encode(bytes);

  // 2️⃣ Obter API Key
  const apiKey = PropertiesService
    .getScriptProperties()
    .getProperty('VISION_API_KEY');

  if (!apiKey) {
    throw new Error('VISION_API_KEY não configurada');
  }

  // 3️⃣ Montar payload correto
  const payload = {
    requests: [{
      image: { content: base64 },
      features: [{ type: 'TEXT_DETECTION' }]
    }]
  };

  // 4️⃣ Chamar Vision API
  const url =
    'https://vision.googleapis.com/v1/images:annotate?key=' + apiKey;

  const response = UrlFetchApp.fetch(url, {
    method: 'post',
    contentType: 'application/json',
    payload: JSON.stringify(payload),
    muteHttpExceptions: true
  });

  // 5️⃣ Log HTTP
  Logger.log('HTTP STATUS: ' + response.getResponseCode());

  const body = response.getContentText();
  Logger.log('RAW RESPONSE:');
  Logger.log(body);

  // 6️⃣ Interpretar resposta
  const json = JSON.parse(body);
  const res = json.responses?.[0];

  if (!res) {
    Logger.log('Nenhuma resposta da Vision API');
    return;
  }

  // ==========================================================
  // 🟢 TEXTO COMPLETO
  // ==========================================================
  const textoCompleto = res.fullTextAnnotation?.text;

  Logger.log('================ TEXTO COMPLETO ================');
  Logger.log(textoCompleto || '[NENHUM TEXTO DETECTADO]');

  // ==========================================================
  // 🟡 ESTRUTURA DETALHADA (opcional)
  // ==========================================================
  if (!res.fullTextAnnotation?.pages) {
    Logger.log('Sem estrutura detalhada.');
    return;
  }

  res.fullTextAnnotation.pages.forEach((page, pIndex) => {
    Logger.log(`--- PÁGINA ${pIndex + 1} ---`);

    page.blocks.forEach((block, bIndex) => {
      Logger.log(`Bloco ${bIndex + 1} | Tipo: ${block.blockType}`);

      block.paragraphs.forEach((paragraph, parIndex) => {
        let textoParagrafo = '';

        paragraph.words.forEach(word => {
          let palavra = '';
          word.symbols.forEach(s => {
            palavra += s.text;
          });
          textoParagrafo += palavra + ' ';
        });

        Logger.log(`Parágrafo ${parIndex + 1}: ${textoParagrafo.trim()}`);
      });
    });
  });

  Logger.log('=========== FIM DO TESTE OCR ===========');
}
