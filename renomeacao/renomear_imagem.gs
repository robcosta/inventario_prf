/**
 * ============================================================
 * RENOMEAÇÃO DA IMAGEM (COM UNICIDADE)
 * ============================================================
 *
 * @param {Object} contexto
 * @return {Object} { nomeOriginal, nomeFinal, statusEfetivo }
 */
function renomearImagem_(contexto) {

  const file = contexto.file;
  const nomeOriginal = file.getName();
  let nomeFinal;
  let statusEfetivo = contexto.status;

  switch (contexto.status) {

    case 'SEM_PATRIMONIO':
      nomeFinal = `SEM PATRIMONIO - ${Date.now()}`;
      break;

    case 'ANALISE_MANUAL':
      nomeFinal = `INTERVENÇÃO MANUAL - ${Date.now()}`;
      break;

    case 'NAO_IDENTIFICADO':
      nomeFinal = `NAO IDENTIFICADO - ${Date.now()}`;
      break;

    case 'PROCESSADO':

      if (contexto.planilha === 'ALVO') {
        nomeFinal = formatarNomeAlvo_(
          contexto.dados.denominacao,
          contexto.dados.tombamento
        );
        break;
      }

      if (contexto.planilha === 'MAE') {
        nomeFinal = formatarNomeMae_(
          contexto.dados.tombamento,
          contexto.dados.denominacao
        );
        break;
      }

      throw new Error('Planilha inválida para PROCESSADO');

    default:
      throw new Error('Status inválido para renomeação: ' + contexto.status);
  }

  // ==========================================================
  // 🔐 REGRA DE UNICIDADE (SOMENTE PARA PROCESSADO)
  // ==========================================================
  if (contexto.status === 'PROCESSADO') {

    const existeDuplicata = existeArquivoComMesmoNome_(
      file,
      nomeFinal,
      contexto.CONFIG.PASTA_DRIVE_ID
    );

    if (existeDuplicata) {
      nomeFinal = gerarNomeRepetido_(contexto.dados.tombamento);
      statusEfetivo = 'REPETIDO';
    }
  }

  // ==========================================================
  // ✏️ APLICA RENOMEAÇÃO
  // ==========================================================
  if (nomeFinal && nomeFinal !== nomeOriginal) {
    file.setName(nomeFinal);
  }

  return {
    nomeOriginal,
    nomeFinal,
    statusEfetivo
  };
}


/**
 * ============================================================
 * FORMATAÇÕES
 * ============================================================
 */
function formatarNomeAlvo_(denominacao, tombamento) {
  return `${limparTexto_(denominacao)} - ${tombamento}`;
}

function formatarNomeMae_(tombamento, denominacao) {
  return `${tombamento} - ${limparTexto_(denominacao)}`;
}

function limparTexto_(texto) {
  return String(texto)
    .replace(/\.+$/, '')       // remove ponto final
    .replace(/\s+/g, ' ')
    .trim();
}
