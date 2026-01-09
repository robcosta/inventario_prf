/**
 * ============================================================
 * OCR — ERROS
 * ============================================================
 */

function criarErroOCR_(codigo, mensagem, detalhe) {
  return {
    tipo: 'OCR_ERROR',
    codigo,
    mensagem,
    detalhe: detalhe || '',
    timestamp: new Date().toISOString()
  };
}

