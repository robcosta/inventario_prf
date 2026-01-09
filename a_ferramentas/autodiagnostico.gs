/**
 * ============================================================
 * AUTO-DIAGNÓSTICO — INVENTÁRIO PATRIMONIAL 2025
 * ============================================================
 *
 * Executa verificações de sanidade do ambiente
 * SEM executar o pipeline.
 */
function executarDiagnostico() {

  const inicio = Date.now();
  Logger.log('==================================================');
  Logger.log('🔍 DIAGNÓSTICO — Inventário Patrimonial 2025');

  const resultado = {
    ok: true,
    erros: [],
    avisos: []
  };

  try {

    // 1️⃣ Verificar funções críticas
    verificarFuncao_('processarImagens');
    verificarFuncao_('pipelineExecutar_');
    verificarFuncao_('verificarElegibilidadeImagem_');
    verificarFuncao_('controleRegistrarEvento_');

    // 2️⃣ Verificar acesso à planilha ativa
    const ss = SpreadsheetApp.getActive();
    Logger.log('📄 Planilha ativa: ' + ss.getName());

    // 3️⃣ Verificar aba de controle
    const abaControle = '__CONTROLE_PROCESSAMENTO__';
    const sheet = ss.getSheetByName(abaControle);

    if (!sheet) {
      resultado.avisos.push(
        'Aba de controle não existe e será criada automaticamente.'
      );
    } else {
      Logger.log('🧾 Aba de controle encontrada.');
    }

    // 4️⃣ Verificar Vision API
    try {
      const props = PropertiesService.getScriptProperties();
      const cred = props.getProperty('VISION_SERVICE_ACCOUNT');

      if (!cred) {
        resultado.erros.push(
          'Credenciais do Vision API não configuradas.'
        );
      } else {
        Logger.log('👁️ Vision API configurada.');
      }

    } catch (e) {
      resultado.erros.push('Erro ao verificar Vision API.');
    }

    // 5️⃣ Verificar Drive
    try {
      DriveApp.getRootFolder();
      Logger.log('📂 Acesso ao Drive OK.');
    } catch (e) {
      resultado.erros.push('Sem permissão para acessar o Drive.');
    }

  } catch (e) {
    resultado.ok = false;
    resultado.erros.push(e.message);
  }

  // ==========================================================
  // RESULTADO FINAL
  // ==========================================================
  const tempo = Date.now() - inicio;

  if (resultado.erros.length > 0) {
    resultado.ok = false;
  }

  Logger.log('--------------------------------------------------');

  if (resultado.ok) {
    Logger.log('✅ DIAGNÓSTICO CONCLUÍDO COM SUCESSO');
  } else {
    Logger.log('❌ DIAGNÓSTICO COM PROBLEMAS');
  }

  resultado.avisos.forEach(a => Logger.log('⚠️ ' + a));
  resultado.erros.forEach(e => Logger.log('❌ ' + e));

  Logger.log(`⏱️ Tempo: ${tempo} ms`);
  Logger.log('==================================================');

  // Feedback visual
  SpreadsheetApp.getActive().toast(
    resultado.ok
      ? '✅ Diagnóstico OK'
      : '❌ Diagnóstico com erros — veja o log',
    'Inventário Patrimonial',
    8
  );

  return resultado;
}


/**
 * ============================================================
 * VERIFICA EXISTÊNCIA DE FUNÇÃO
 * ============================================================
 */
function verificarFuncao_(nome) {
  if (typeof this[nome] !== 'function') {
    throw new Error(`Função obrigatória ausente: ${nome}`);
  }
}

