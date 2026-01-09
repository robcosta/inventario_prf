/**
 * ============================================================
 * OCR — CONFIGURAÇÃO
 * ============================================================
 */

function obterVisionApiKey_() {
  const key = PropertiesService
    .getScriptProperties()
    .getProperty('AQ.Ab8RN6JG8fV8IDZfzUxKFkbpG4CRwcjnwSZf7Ozzr0voXGTmPg');

  if (!key) {
    throw new Error(
      'OCR indisponível: Vision API Key não configurada.'
    );
  }

  return key;
}

