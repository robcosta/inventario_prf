/**
 * ============================================================
 * OCR ADAPTER — INTEGRAÇÃO COM OCR EXISTENTE
 * ============================================================
 *
 * Este módulo NÃO implementa OCR.
 * Ele apenas adapta o retorno dos scripts OCR já existentes
 * para o contrato interno do sistema.
 *
 * @param {GoogleAppsScript.Drive.File} file
 * @return {Object|null}
 */
function identificarViaOCR_(file) {

  // 🔹 Usa exatamente o seu OCR existente
  const resultadoOCR = resolverIdentificadorViaOCR_(file.getId());

  if (!resultadoOCR) {
    return null;
  }

  // Esperado do OCR:
  // { tipo, valor, subtipo? }

  const tipoNormalizado = normalizarTipoIdentificadorOCR_(resultadoOCR.tipo);

  if (!tipoNormalizado || !resultadoOCR.valor) {
    return null;
  }

  return {
    tipo: tipoNormalizado,
    valor: normalizarValorIdentificadorOCR_(tipoNormalizado, resultadoOCR.valor),
    origem: 'OCR'
  };
}

function normalizarTipoIdentificadorOCR_(tipo) {

  if (!tipo) return null;

  const t = tipo.toUpperCase();

  if (t.includes('TOMB')) return 'TOMBAMENTO';
  if (t.includes('PATR')) return 'PATRIMONIO_ANTIGO';
  if (t.includes('PLAC')) return 'PLACA';
  if (t.includes('SER')) return 'NUMERO_DE_SERIE';

  return null;
}

function normalizarTipoIdentificadorOCR_(tipo) {

  if (!tipo) return null;

  const t = tipo.toUpperCase();

  if (t.includes('TOMB')) return 'TOMBAMENTO';
  if (t.includes('PATR')) return 'PATRIMONIO_ANTIGO';
  if (t.includes('PLAC')) return 'PLACA';
  if (t.includes('SER')) return 'NUMERO_DE_SERIE';

  return null;
}

function normalizarValorIdentificadorOCR_(tipo, valorBruto) {

  const nomeSimulado = normalizarNome_(valorBruto);

  switch (tipo) {

    case 'TOMBAMENTO':
      return extrairTombamento_(nomeSimulado);

    case 'PATRIMONIO_ANTIGO':
      return valorBruto.trim();
      
    case 'PLACA':
      return extrairPlaca_(nomeSimulado);

    case 'NUMERO_DE_SERIE':
      // Para OCR, aceita o valor como veio (sem prefixo)
      return valorBruto.trim();

    default:
      return null;
  }
}


