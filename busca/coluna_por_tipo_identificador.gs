/**
 * Retorna a coluna onde o identificador deve ser buscado
 *
 * @param {string} tipoIdentificador
 * @param {Object} CONFIG
 * @return {number} índice da coluna (1-based)
 */
function colunaPorTipoIdentificador_(tipoIdentificador, CONFIG) {

  switch (tipoIdentificador) {

    case 'TOMBAMENTO':
      return CONFIG.COL_TOMBAMENTO || 1;

    case 'PATRIMONIO_ANTIGO':
    case 'PLACA':
    case 'NUMERO_DE_SERIE':
      return CONFIG.COL_DENOMINACAO || 2;

    default:
      throw new Error('Tipo de identificador inválido para busca: ' + tipoIdentificador);
  }
}

