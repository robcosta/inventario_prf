/**
 * ============================================================
 * EXTRAÇÃO DE DADOS DA LINHA ENCONTRADA
 * ============================================================
 *
 * @param {'ALVO'|'MAE'} tipoPlanilha
 * @param {string} nomeAba
 * @param {number} linhaEncontrada // linha onde o identificador foi achado (1-based)
 * @param {string} tipoIdentificador
 * @param {Object} CONFIG
 * @return {Object} { tombamento, denominacao }
 */
function extrairDadosLinha_(tipoPlanilha, nomeAba, linhaEncontrada, tipoIdentificador, CONFIG) {

  const firstLine = CONFIG.PRIMEIRA_LINHA_DADOS;

  // 🔹 1️⃣ Define a linha base REAL do bem patrimonial
  const linhaBase =
    tipoIdentificador === 'TOMBAMENTO'
      ? linhaEncontrada
      : linhaEncontrada - 1;

  // 🔹 2️⃣ Validação defensiva da linha base
  if (linhaBase <= firstLine) {
    throw new Error(
      `Linha inválida para extração de dados (linha ${linhaBase}). Cabeçalho não é processável.`
    );
  }

  // 🔹 3️⃣ Abre a planilha correta
  const ss = abrirPlanilhaPorTipo_(tipoPlanilha, CONFIG);
  const sheet = ss.getSheetByName(nomeAba);

  if (!sheet) {
    throw new Error('Aba não encontrada para extração: ' + nomeAba);
  }

  // 🔹 4️⃣ Colunas institucionais
  const COL_TOMBAMENTO = CONFIG.COL_TOMBAMENTO || 1;
  const COL_DENOMINACAO = CONFIG.COL_DENOMINACAO || 2;

  const lastColumn = sheet.getLastColumn();

  // 🔹 5️⃣ Lê a linha base UMA ÚNICA VEZ
  const valores = sheet
    .getRange(linhaBase, 1, 1, lastColumn)
    .getValues()[0];

  const tombamento = String(valores[COL_TOMBAMENTO - 1]).trim();
  const denominacao = String(valores[COL_DENOMINACAO - 1]).trim();

  // 🔹 6️⃣ Validação final dos dados obrigatórios
  if (!tombamento || !denominacao) {
    throw new Error(
      `Dados obrigatórios ausentes na linha ${linhaBase} (${nomeAba})`
    );
  }

  // 🔹 7️⃣ Retorno mínimo e estável
  return {
    tombamento,
    denominacao
  };
}


function abrirPlanilhaPorTipo_(tipoPlanilha, CONFIG) {
  if (tipoPlanilha === 'ALVO') {
    return SpreadsheetApp.openById(CONFIG.UNIDADE_RESPONSAVEL);
  }
  if (tipoPlanilha === 'MAE') {
    return SpreadsheetApp.openById(CONFIG.UNIDADE_GESTORA);
  }
  throw new Error('Tipo de planilha inválido: ' + tipoPlanilha);
}

