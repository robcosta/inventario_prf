/**
 * ============================================================
 * BOOTSTRAP — INICIAR CRIAÇÃO DA PLANILHA DE INVENTÁRIO
 * ============================================================
 *
 * PASSO A PASSO PARA O USUÁRIO
 *
 * 1️⃣ Crie uma pasta no Google Drive contendo APENAS arquivos CSV.
 * 2️⃣ Copie o ID da pasta.
 * 3️⃣ Cole o ID no local indicado abaixo.
 * 4️⃣ Execute esta função UMA ÚNICA VEZ.
 * 5️⃣ Acompanhe o progresso em Executions / Logs.
 *
 * ============================================================
 */
function bootstrapCriarPlanilhaInventario() {

  Logger.log('[BOOTSTRAP] Iniciando processo completo de criação da planilha.');

  // ==========================================================
  // 🔴 COLE AQUI O ID DA PASTA DE CSV
  // ==========================================================
  const PASTA_CSV_ID = '1boiCkHaRAzDN3G0eHrgfiDK7SIvQYMif';
  // ==========================================================

  // ----------------------------------------------------------
  // 1️⃣ Validação básica
  // ----------------------------------------------------------
  if (!PASTA_CSV_ID || PASTA_CSV_ID.includes('COLE_AQUI')) {
    throw new Error(
      '[BOOTSTRAP] ID da pasta CSV não informado. Edite a função e informe um ID válido.'
    );
  }

  let pasta;

  // ----------------------------------------------------------
  // 2️⃣ Validação de existência e permissão
  // ----------------------------------------------------------
  try {
    pasta = DriveApp.getFolderById(PASTA_CSV_ID);
  } catch (e) {
    throw new Error(
      '[BOOTSTRAP] ID da pasta CSV inválido ou sem permissão de acesso.'
    );
  }

  // ----------------------------------------------------------
  // 3️⃣ Validação de tipo
  // ----------------------------------------------------------
  try {
    Logger.log(`[BOOTSTRAP] Pasta localizada: "${pasta.getName()}"`);
  } catch (e) {
    throw new Error(
      '[BOOTSTRAP] O ID informado não corresponde a uma pasta.'
    );
  }

  // ----------------------------------------------------------
  // 4️⃣ Persistência da configuração
  // ----------------------------------------------------------
  PropertiesService
    .getScriptProperties()
    .setProperty('PASTA_CSV_ID', PASTA_CSV_ID);

  Logger.log('[BOOTSTRAP] PASTA_CSV_ID salva no PropertiesService.');

  // ----------------------------------------------------------
  // 5️⃣ Chamada da criação da planilha
  // ----------------------------------------------------------
  Logger.log('[BOOTSTRAP] Chamando criarPlanilhaInventario_...');
  criarPlanilhaInventario_(PASTA_CSV_ID);

  Logger.log('[BOOTSTRAP] Processo bootstrap finalizado com sucesso.');
}
