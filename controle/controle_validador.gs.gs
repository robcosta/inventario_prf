/**
 * ============================================================
 * VALIDADOR DE EVENTO DE CONTROLE
 * ============================================================
 *
 * Garante que o objeto de evento:
 * - tenha todas as chaves obrigatórias
 * - não tenha chaves desconhecidas
 * - esteja alinhado ao schema oficial
 *
 * Falha de forma explícita e logável.
 *
 * @param {Object} evento
 */
function validarEventoControle_(evento) {

  const schema = obterSchemaControle_();

  // 🔹 Mapeamento: schema → chaves esperadas no objeto
  const chavesEsperadas = [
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
    'operador',
    'observacao'
  ];

  // ----------------------------------------------------------
  // 1️⃣ Verifica campos ausentes
  // ----------------------------------------------------------
  const ausentes = chavesEsperadas.filter(
    chave => !(chave in evento)
  );

  if (ausentes.length > 0) {
    Logger.log('[CONTROLE][ERRO] Campos ausentes no evento:');
    Logger.log(ausentes);
    Logger.log('[CONTROLE][ERRO] Evento recebido:');
    Logger.log(evento);

    throw new Error(
      'Evento de controle inválido. Campos ausentes: ' +
      ausentes.join(', ')
    );
  }

  // ----------------------------------------------------------
  // 2️⃣ Verifica campos desconhecidos
  // ----------------------------------------------------------
  const desconhecidos = Object.keys(evento).filter(
    chave => !chavesEsperadas.includes(chave)
  );

  if (desconhecidos.length > 0) {
    Logger.log('[CONTROLE][ERRO] Campos desconhecidos no evento:');
    Logger.log(desconhecidos);
    Logger.log('[CONTROLE][ERRO] Evento recebido:');
    Logger.log(evento);

    throw new Error(
      'Evento de controle inválido. Campos desconhecidos: ' +
      desconhecidos.join(', ')
    );
  }

  // ----------------------------------------------------------
  // 3️⃣ Validações semânticas básicas
  // ----------------------------------------------------------
  if (!evento.fileId) {
    throw new Error('Evento de controle inválido: fileId vazio.');
  }

  if (!evento.status) {
    throw new Error('Evento de controle inválido: status vazio.');
  }

  if (!evento.operador) {
    throw new Error('Evento de controle inválido: operador vazio.');
  }
}

