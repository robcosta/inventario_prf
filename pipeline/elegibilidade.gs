/**
 * ============================================================
 * ELEGIBILIDADE — NOVA / RENOMEADA / IGNORADA
 * ============================================================
 *
 * @param {GoogleAppsScript.Drive.File} file
 * @return {Object} { status: 'NOVA' | 'RENOMEADA' | 'IGNORADA' }
 */
function verificarElegibilidadeImagem_(file, CONFIG) {

  const nomeAtual = file.getName();

  const ultimoRegistro = controleObterUltimoRegistroPorArquivo_(
    CONFIG,
    file.getId()
  );

  // Nunca registrada
  if (!ultimoRegistro) {
    return { status: 'NOVA' };
  }

  // Já registrada, mas nome mudou
  if (ultimoRegistro.nomeFinal !== nomeAtual) {
    return { status: 'RENOMEADA' };
  }

  // Já processada e sem alteração
  return { status: 'IGNORADA' };
}

