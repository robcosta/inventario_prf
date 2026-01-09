/**
 * ============================================================
 * IDENTIFICAÇÃO PELO NOME DO ARQUIVO (VERSÃO FINAL)
 * ============================================================
 *
 * @param {GoogleAppsScript.Drive.File} file
 * @return {Object|null}
 */
function identificarPeloNomeArquivo_(file) {

  const nome = normalizarNome_(file.getName());

  // 1️⃣ CURTO-CIRCUITO — SEM PATRIMÔNIO
  if (iniciaComSEM_(nome)) {
    return {
      tipo: 'SEM',
      valor: 'SEM',
      origem: 'NOME_ARQUIVO'
    };
  }

  // 2️⃣ CURTO-CIRCUITO — NÚMERO DE SÉRIE MANUAL (SN / NS / S/N / N/S)
  const nsManual = extrairNumeroSerieManual_(nome);
  if (nsManual) {
    return {
      tipo: 'NUMERO_DE_SERIE',
      valor: nsManual,
      origem: 'NOME_ARQUIVO'
    };
  }

  // 3️⃣ IDENTIFICADORES PADRÃO (ORDEM DE DESEMPATE)
  // 3.1 Tombamento (10 dígitos, ano >= 1998)
  const tombamento = extrairTombamento_(nome);
  if (tombamento) {
    return {
      tipo: 'TOMBAMENTO',
      valor: tombamento,
      origem: 'NOME_ARQUIVO'
    };
  }

  // 3.2 Patrimônio Antigo (DDD.DDD -> DDDDDD00)
  const paConvertido = extrairPatrimonioAntigoConvertido_(nome);
  if (paConvertido) {
    return {
      tipo: 'PATRIMONIO_ANTIGO',
      valor: paConvertido,
      origem: 'NOME_ARQUIVO'
    };
  }

  // 3.3 Placa (antiga ou Mercosul)
  const placa = extrairPlaca_(nome);
  if (placa) {
    return {
      tipo: 'PLACA',
      valor: placa,
      origem: 'NOME_ARQUIVO'
    };
  }

  // 3.4 Número de série genérico NÃO é inferido sem prefixo
  // (somente SN/NS manual ou via OCR)

  return null;
}
