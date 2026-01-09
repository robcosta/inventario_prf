/**
 * ============================================================
 * REGISTRO DE EVENTO NO CONTROLE
 * ============================================================
 */
function controleRegistrarEvento_(CONFIG, dados) {
  
  // 🔒 Validação automática do evento
  validarEventoControle_(dados);

  const sheet = controleObterOuCriarAba_(CONFIG);

  // 🔐 Validação estrutural (produção)
  validarEstruturaAbaControle_(sheet);

  // 🔐 Segurança da aba (idempotente)
  aplicarSegurancaAbaControle_(sheet);

  const linha = [
    new Date(),
    dados.fileId || '',
    dados.nomeOriginal || '',
    dados.nomeFinal || '',
    dados.status || '',
    dados.planilha || '',
    dados.linha || '',
    dados.tipoIdentificador || '',
    dados.valorIdentificador || '',
    dados.origemIdentificador || '',
    dados.tipoAlteracao || '',
    dados.tempoProcessamentoMs || 0,
    dados.operador || '',
    dados.observacao || ''
  ];

  sheet.appendRow(linha);
}
