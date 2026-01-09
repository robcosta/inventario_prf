function protegerPlanilhaInventario(spreadsheetId = '12zdJuBAQ6p8tGqwhfh5A6LpSwYXUCgW3c5qa2KV8Brg') {

//function protegerPlanilhaInventario_(spreadsheetId) {

  const ss = SpreadsheetApp.openById(spreadsheetId);
  const ownerEmail = ss.getOwner().getEmail();

  ss.getSheets().forEach(sheet => {

    // Não proteger aba de controle separadamente (opcional)
    const protection = sheet.protect();
    protection.setDescription('Proteção institucional do inventário');

    // Remove TODOS os editores
    const editoresAtuais = protection.getEditors();
    if (editoresAtuais.length > 0) {
      protection.removeEditors(editoresAtuais);
    }

    // Garante que somente o proprietário edita
    protection.addEditor(ownerEmail);

    // Impede que editores do arquivo burlem
    if (protection.canDomainEdit()) {
      protection.setDomainEdit(false);
    }
  });

  Logger.log('🔒 Planilha protegida. Somente o proprietário pode editar.');
}
