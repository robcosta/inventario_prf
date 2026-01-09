function renomearTodasImagens(CONFIG) {

  Logger.log('=== INÍCIO DA RENOMEAÇÃO DE TODAS AS IMAGENS ===');

  if (!CONFIG || !CONFIG.PASTA_DRIVE_ID) {
    throw new Error(
      'PASTA_DRIVE_ID não informada. ' +
      'Configure a pasta de fotos antes de executar esta operação.'
    );
  }

  let pasta;
  try {
    pasta = DriveApp.getFolderById(CONFIG.PASTA_DRIVE_ID);
  } catch (e) {
    throw new Error(
      'ID da pasta de fotos inválido ou sem permissão de acesso.'
    );
  }

  const arquivos = pasta.getFiles();
  let contador = 0;

  while (arquivos.hasNext()) {

    const arquivo = arquivos.next();
    const nomeAntigo = arquivo.getName();
    const novoNome = `A-${Date.now()}`;

    arquivo.setName(novoNome);
    contador++;

    Utilities.sleep(15);
    Logger.log(`RENOMEADO: ${nomeAntigo} → ${novoNome}`);
  }

  Logger.log(`=== FIM DA RENOMEAÇÃO | TOTAL RENOMEADOS: ${contador} ===`);
}
