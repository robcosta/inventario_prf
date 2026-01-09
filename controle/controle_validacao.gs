/**
 * ============================================================
 * CONTROLE — VALIDAÇÃO DA ESTRUTURA
 * ============================================================
 */

function validarEstruturaAbaControle_(evento) {

  if (!evento || typeof evento !== 'object') {
    throw new Error('Evento de controle inválido.');
  }

  if (!evento.status) {
    throw new Error('Evento de controle inválido: status ausente.');
  }

  // ===============================
  // 🟡 ESTADO INTERMEDIÁRIO
  // ===============================
  if (evento.status === CONTROLE_STATUS.EM_PROCESSAMENTO) {

    const chavesMinimas = [
      'fileId',
      'nomeOriginal',
      'status'
    ];

    const ausentes = chavesMinimas.filter(
      chave => !(chave in evento)
    );

    if (ausentes.length > 0) {
      throw new Error(
        'Evento EM_PROCESSAMENTO inválido. Campos ausentes: ' +
        ausentes.join(', ')
      );
    }

    // ❗ Não valida campos finais
    return;
  }
  // ===============================
  // 🟢 ESTADOS FINAIS
  // ===============================
  const obrigatorios = [
    'fileId',
    'nomeOriginal',
    'nomeFinal',
    'status',
    'planilha',
    'linha',
    'tipoIdentificador',
    'valorIdentificador',
    'origemIdentificador',
    'tipoAlteracao',
    'tempoProcessamentoMs',
    'operador'
  ];

  const faltando = obrigatorios.filter(k => evento[k] === undefined);

  if (faltando.length > 0) {
    throw new Error(
      'Evento de controle inválido. Campos ausentes: ' +
      faltando.join(', ')
    );
  }
}

