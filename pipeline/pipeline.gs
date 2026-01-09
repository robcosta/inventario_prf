/**
 * ============================================================
 * PIPELINE — LAÇO PRINCIPAL (COM PROGRESSO REAL)
 * ============================================================
 */
function pipelineExecutar_(CONFIG) {

  logPipeline_('Pipeline iniciado.');

  // ==========================================================
  // 1️⃣ PRÉ-VARREDURA
  // ==========================================================
  const resultado = preVarreduraImagens_(CONFIG);

  const arquivos = resultado.arquivos;
  const total = resultado.total;

  if (total === 0) {
    SpreadsheetApp.openById(CONFIG.UNIDADE_RESPONSAVEL).toast(
      'ℹ️ Nenhuma imagem elegível para processamento',
      'Inventário Patrimonial',
      5
    );
    logPipeline_('Nenhuma imagem elegível encontrada.');
    return;
  }

  // ==========================================================
  // 2️⃣ PROCESSAMENTO COM PROGRESSO
  // ==========================================================
  for (let i = 0; i < arquivos.length; i++) {

    const file = arquivos[i];
    const indice = i + 1;

    SpreadsheetApp.openById(CONFIG.UNIDADE_RESPONSAVEL).toast(
      `🔄 Processando imagem ${indice} de ${total}`,
      'Inventário Patrimonial',
      5
    );

    logPipeline_(
      `Processando imagem ${indice} de ${total}: ${file.getName()}`
    );

    try {
      processarImagem_(file, CONFIG);
    } catch (e) {
      logPipeline_('Erro ao processar imagem ' + file.getName());
      logPipeline_('Mensagem: ' + e.message);
      logPipeline_('Stack: ' + e.stack);
    }
  }

  // ==========================================================
  // 3️⃣ FINALIZAÇÃO
  // ==========================================================
  SpreadsheetApp.openById(CONFIG.UNIDADE_RESPONSAVEL).toast(
    `✅ Processamento concluído (${total} imagens)`,
    'Inventário Patrimonial',
    5
  );

  logPipeline_('Pipeline finalizado.');
}


/**
 * ============================================================
 * PROCESSAMENTO COMPLETO DE UMA IMAGEM
 * ============================================================
 */
function processarImagem_(file, CONFIG) {

  const inicioProcessamento = Date.now(); // ⏱️ TELEMETRIA

  const fileId = file.getId();
  const nomeOriginal = file.getName();

  logPipeline_(`Processando imagem: ${nomeOriginal}`);

  // ==========================================================
  // 1️⃣ ELEGIBILIDADE
  // ==========================================================
  const elegibilidade = verificarElegibilidadeImagem_(file, CONFIG);

  if (elegibilidade.status === 'IGNORADA') {
    logPipeline_('Imagem ignorada (já processada e sem alteração).');
    return;
  }

  controleRegistrarEvento_(CONFIG, {
    fileId,
    nomeOriginal,
    status: CONTROLE_STATUS.EM_PROCESSAMENTO,
    observacao: 'Execução iniciada'
  });

  const tipoAlteracao =
    elegibilidade.status === 'NOVA'
      ? 'FOTO NOVA'
      : 'RENOMEADA';

  // ==========================================================
  // 2️⃣ IDENTIFICAÇÃO PELO NOME
  // ==========================================================
  let identificador = identificarPeloNomeArquivo_(file);

  // ----------------------------------------------------------
  // SEM — estado terminal imediato
  // ----------------------------------------------------------
  if (identificador && identificador.tipo === 'SEM') {

    const ren = renomearImagem_({
      file,
      status: CONTROLE_STATUS.SEM_PATRIMONIO,
      planilha: 'NENHUMA',
      dados: {}
    });

    controleRegistrarEvento_(CONFIG, {
      fileId,
      nomeOriginal: ren.nomeOriginal,
      nomeFinal: ren.nomeFinal,
      status: CONTROLE_STATUS.SEM_PATRIMONIO,
      planilha: 'NENHUMA',
      linha: '',
      tipoIdentificador: 'SEM',
      valorIdentificador: '',
      origemIdentificador: 'NOME_ARQUIVO',
      tipoAlteracao: tipoAlteracao,
      tempoProcessamentoMs: Date.now() - inicioProcessamento,
      operador: obterOperadorSeguro_(),
      observacao: 'Operador indicou SEM patrimônio no nome do arquivo'
    });

    return;
  }

  // ==========================================================
  // 3️⃣ PRIMEIRA BUSCA (SEM OCR)
  // ==========================================================
  let resultadoBusca = null;

  if (identificador) {
    resultadoBusca = buscarLinhaEmPlanilhas_(identificador, CONFIG);
  }

  // ==========================================================
  // 4️⃣ OCR — FALLBACK CONTROLADO
  // ==========================================================
  if (!resultadoBusca) {

    const identificadorOCR = identificarViaOCR_(file);

    if (identificadorOCR) {
      identificador = identificadorOCR;
      resultadoBusca = buscarLinhaEmPlanilhas_(identificador, CONFIG);
    }
  }

  // ==========================================================
  // 5️⃣ NÃO IDENTIFICADO / ANÁLISE MANUAL
  // ==========================================================
  if (!resultadoBusca) {

    const statusFinal = identificador ? CONTROLE_STATUS.NAO_IDENTIFICADO : CONTROLE_STATUS.ANALISE_MANUAL;

    const ren = renomearImagem_({
      file,
      status: statusFinal,
      planilha: 'NENHUMA',
      dados: {}
    });

    controleRegistrarEvento_(CONFIG, {
      fileId,
      nomeOriginal: ren.nomeOriginal,
      nomeFinal: ren.nomeFinal,
      status: statusFinal,
      planilha: 'NENHUMA',
      linha: '-',
      tipoIdentificador: identificador?.tipo || '-',
      valorIdentificador: identificador?.valor || '-',
      origemIdentificador: identificador?.origem || '-',
      tipoAlteracao: tipoAlteracao,
      tempoProcessamentoMs: Date.now() - inicioProcessamento,
      operador: obterOperadorSeguro_(),
      observacao: 'Identificador não localizado em ALVO nem MÃE'
    });

    return;
  }

  // ==========================================================
  // 6️⃣ PROCESSADO
  // ==========================================================
  const dadosLinha = extrairDadosLinha_(
    resultadoBusca.planilha,
    resultadoBusca.aba,
    resultadoBusca.linha,
    identificador.tipo,
    CONFIG
  );

  const ren = renomearImagem_({
    file,
    status: CONTROLE_STATUS.PROCESSADO,
    planilha: resultadoBusca.planilha,
    dados: dadosLinha,
    CONFIG
  });


  // ==========================================================
  // 7️⃣ DESTAQUE
  // ==========================================================
  const linhaBase =
    identificador.tipo === 'TOMBAMENTO'
      ? resultadoBusca.linha
      : resultadoBusca.linha - 1;

  executarDestaquePlanilha_({
    planilha: resultadoBusca.planilha,
    aba: resultadoBusca.aba,
    linha: linhaBase,
    CONFIG
  });

  if (resultadoBusca.planilha === 'ALVO') {

    const maeBusca = buscarLinhaEmPlanilhas_(
      { tipo: 'TOMBAMENTO', valor: dadosLinha.tombamento },
      { ...CONFIG, UNIDADE_RESPONSAVEL: CONFIG.UNIDADE_GESTORA }
    );

    if (maeBusca) {
      executarDestaquePlanilha_({
        planilha: 'MAE',
        aba: maeBusca.aba,
        linha: maeBusca.linha,
        CONFIG
      }); tipoAlteracao
    }
  }

  // ==========================================================
  // 8️⃣ CONTROLE FINAL
  // ==========================================================
  controleRegistrarEvento_(CONFIG, {
    fileId,
    nomeOriginal: ren.nomeOriginal,
    nomeFinal: ren.nomeFinal,
    status: ren.statusEfetivo || CONTROLE_STATUS.PROCESSADO,
    planilha: resultadoBusca.planilha,
    linha: resultadoBusca.linha,
    tipoIdentificador: identificador.tipo,
    valorIdentificador: identificador.valor || '-',
    origemIdentificador: identificador.origem,
    tipoAlteracao: tipoAlteracao,
    tempoProcessamentoMs: Date.now() - inicioProcessamento,
    operador: obterOperadorSeguro_(),
    observacao:
      ren.statusEfetivo === 'REPETIDO'
        ? 'Foto duplicada. Já existe imagem oficial para o tombamento.'
        : `Processado com sucesso via ${resultadoBusca.planilha}`
  });

}

function obterOperadorSeguro_() {
  try {
    const email = Session.getActiveUser().getEmail();
    if (email && email.trim()) {
      return email;
    }
  } catch (e) {
    // ignora
  }
  return 'USUARIO_NAO_DETERMINADO';
}


