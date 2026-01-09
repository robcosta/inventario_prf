/**
 * ============================================================
 * CONTROLE — SCHEMA OFICIAL
 * ============================================================
 * Fonte única da verdade para a aba de controle.
 */

function obterSchemaControle_() {
  return [
    'Data/Hora',
    'File ID',
    'Nome original',
    'Nome final',
    'Status',
    'Planilha',
    'Linha',
    'Tipo Identificador',
    'Valor Identificador',
    'Origem Identificador',
    'Tipo de Alteração',
    'Tempo Processamento (ms)',
    'Operador',
    'Observação'
  ];
}

const CONTROLE_STATUS = {
  EM_PROCESSAMENTO: 'EM_PROCESSAMENTO', // NOVO

  PROCESSADO: 'PROCESSADO',
  REPETIDO: 'REPETIDO',
  NAO_IDENTIFICADO: 'NAO_IDENTIFICADO',
  ANALISE_MANUAL: 'ANALISE_MANUAL',
  SEM_PATRIMONIO: 'SEM_PATRIMONIO'
};

