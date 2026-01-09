/**
 * ============================================================
 * EXTRAÇÃO DE IDENTIFICADOR A PARTIR DO TEXTO OCR
 * ============================================================
 *
 * Recebe o texto bruto do OCR e tenta extrair UM identificador
 * válido seguindo a ordem institucional:
 *
 * 1. Tombamento
 * 2. Patrimônio Antigo
 * 3. Placa
 * 4. Número de Série
 *
 * @param {string} textoOCR
 * @return {Object|null} { tipo, valor }
 */
function extrairIdentificadorDoOCR_(textoOCR) {

  if (!textoOCR || typeof textoOCR !== 'string') {
    return null;
  }

  const texto = textoOCR.toUpperCase();

  // ------------------------------------------------------------
  // 1️⃣ TOMBAMENTO — 10 dígitos, ano >= 1998
  // ------------------------------------------------------------
  const tombamentos = texto.match(/\b\d{10}\b/g);
  if (tombamentos) {
    for (const num of tombamentos) {
      const ano = parseInt(num.substring(0, 4), 10);
      if (ano >= 1998) {
        return {
          tipo: 'TOMBAMENTO',
          valor: num
        };
      }
    }
  }

  // ------------------------------------------------------------
  // 2️⃣ PATRIMÔNIO ANTIGO — DDD.DDD → DDDDDD00
  // ------------------------------------------------------------
  const paMatch = texto.match(/\b(\d{3})\.(\d{3})\b/);
  if (paMatch) {
    return {
      tipo: 'PATRIMONIO_ANTIGO',
      valor: `${paMatch[1]}${paMatch[2]}00`
    };
  }

  // ------------------------------------------------------------
  // 3️⃣ PLACA — Antiga ou Mercosul
  // ------------------------------------------------------------
  const placaAntiga = texto.match(/\b[A-Z]{3}-?\d{4}\b/);
  if (placaAntiga) {
    return {
      tipo: 'PLACA',
      valor: placaAntiga[0].replace('-', '')
    };
  }

  const placaMercosul = texto.match(/\b[A-Z]{3}\d[A-Z]\d{2}\b/);
  if (placaMercosul) {
    return {
      tipo: 'PLACA',
      valor: placaMercosul[0]
    };
  }

  // ------------------------------------------------------------
  // 4️⃣ NÚMERO DE SÉRIE — SN / NS / S/N / N/S
  // ------------------------------------------------------------
  const nsMatch = texto.match(/\b(SN|NS|S\/N|N\/S)\s*:?\s*([A-Z0-9\-]+)/);
  if (nsMatch) {
    return {
      tipo: 'NUMERO_DE_SERIE',
      valor: nsMatch[2]
    };
  }

  // ------------------------------------------------------------
  // ❌ Nada encontrado
  // ------------------------------------------------------------
  return null;
}

