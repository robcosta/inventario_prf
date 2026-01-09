function onOpen() {

  const ui = SpreadsheetApp.getUi();

  try {

    /* =====================================================
     * VERIFICA SE A BIBLIOTECA INVENTÁRIO ESTÁ INSTALADA
     * ===================================================== */
    if (typeof inventario === 'undefined') {
      Logger.log('[BOOTSTRAP] Vá para planilha para visualizar informações.');
      ui.alert(
        '📦 Inventário Patrimonial 2025',
        '⚠️ Biblioteca obrigatória NÃO instalada.\n\n' +
        'Para que o sistema funcione corretamente, é necessário instalar ' +
        'a biblioteca institucional "invent_2025".\n\n' +
        '👉 Siga exatamente estes passos:\n\n' +
        '1️⃣ Extensões → Apps Script\n' +
        '2️⃣ No menu da esquerda clique em 📚 Bibliotecas +\n' +
        '3️⃣ Cole o ID do projeto invent_2025\n' +
        '4️⃣ Click em Pesquisar\n' +
        '5️⃣ Defina o Identificador como: inventario\n' +
        '6️⃣ Clique em Salvar\n' +
        '7️⃣ Recarregue a planilha\n\n' +
        'Após isso, o menu será carregado automaticamente.',
        ui.ButtonSet.OK
      );

      Logger.log('[BOOTSTRAP] Biblioteca inventario NÃO encontrada.');
      return;
    }

    /* =====================================================
     * VERIFICA SE A FUNÇÃO DE MENU EXISTE
     * ===================================================== */
    if (typeof inventario.menu_onOpen_ !== 'function') {

      ui.alert(
        '📦 Inventário Patrimonial 2025',
        '⚠️ Biblioteca instalada, porém inválida.\n\n' +
        'A função responsável pelo menu não foi encontrada.\n\n' +
        '➡️ Verifique se a versão correta da biblioteca foi selecionada.',
        ui.ButtonSet.OK
      );

      Logger.log('[BOOTSTRAP] Biblioteca inventario sem menu_onOpen_.');
      return;
    }

    /* =====================================================
     * TUDO OK → DELEGA MENU PARA A BIBLIOTECA
     * ===================================================== */
    inventario.menu_onOpen_();

  } catch (e) {

    ui.alert(
      '❌ Erro ao inicializar o Inventário',
      e.message || 'Erro inesperado durante a inicialização.',
      ui.ButtonSet.OK
    );

    Logger.log('[BOOTSTRAP][ERRO]');
    Logger.log(e);
  }
}


