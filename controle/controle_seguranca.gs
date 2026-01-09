/**
 * ============================================================
 * SEGURANÇA DA ABA DE CONTROLE
 * ============================================================
 *
 * Bloqueia edição humana e permite apenas o script.
 */
function aplicarSegurancaAbaControle_(sheet) {

  const protecoes = sheet.getProtections(SpreadsheetApp.ProtectionType.SHEET);

  // 🔹 Remove proteções antigas para evitar duplicação
  for (const p of protecoes) {
    if (p.getDescription() === 'CONTROLE_PROCESSAMENTO_PROTEGIDO') {
      p.remove();
    }
  }

  const protection = sheet.protect();
  protection.setDescription('CONTROLE_PROCESSAMENTO_PROTEGIDO');

  // 🔹 Remove todos os editores humanos
  const editors = protection.getEditors();
  if (editors.length > 0) {
    protection.removeEditors(editors);
  }

  // 🔹 Garante que apenas o dono pode editar (script herda permissão)
  if (protection.canDomainEdit()) {
    protection.setDomainEdit(false);
  }
}

