/**
 * ============================================================
 * FORMATA PLANILHA DE INVENTÁRIO PARA IMPRESSÃO
 * ============================================================
 */
function formatarPlanilhaInventario_Regras(spreadsheetId) {

  const inicio = new Date();
  Logger.log('==================================================');
  Logger.log('🚀 INÍCIO DA FORMATAÇÃO DO INVENTÁRIO');

  // 🔹 Planilha alvo (sempre explícita)
  const ss = SpreadsheetApp.openById(
    spreadsheetId || SpreadsheetApp.getActive().getId()
  );

  Logger.log(`📘 Planilha alvo: ${ss.getName()}`);
  Logger.log(`📄 ID: ${ss.getId()}`);

  const sheets = ss.getSheets();

  // ==========================================================
  // 🔎 Verificação preventiva (idempotência com decisão do usuário)
  // ==========================================================
  if (planilhaJaFormatada_(sheets)) {

    const ui = SpreadsheetApp.getUi();

    const resposta = ui.alert(
      'Planilha já formatada',
      'Esta planilha já foi formatada anteriormente.\n\nDeseja FORMATAR NOVAMENTE?',
      ui.ButtonSet.YES_NO
    );

    if (resposta !== ui.Button.YES) {
      Logger.log('⛔ Formatação cancelada pelo usuário.');
      Logger.log('==================================================');
      return;
    }

    Logger.log('🔁 Usuário autorizou nova formatação.');
  }

  Logger.log(`📊 Total de abas detectadas: ${sheets.length}`);

  sheets.forEach(sheet => {

    const nomeAba = sheet.getName();

    // ❌ Não formata aba técnica
    if (nomeAba === '__CONTROLE_PROCESSAMENTO__') {
      Logger.log(`⏭️ Aba ignorada: ${nomeAba}`);
      return;
    }

    Logger.log(`🔧 Processando aba: ${nomeAba}`);

    // 🔒 Congela a primeira linha
    sheet.setFrozenRows(1);

    sheet.setHiddenGridlines(true);

    if (sheet.getLastRow() < 1) {
      Logger.log('⚠️ Aba vazia, ignorada.');
      return;
    }

    // Remove linha 9 se vazia
    if (!sheet.getRange(9, 1).getValue()) {
      sheet.deleteRow(9);
      Logger.log('🧹 Linha 9 vazia removida.');
    }

    // Cabeçalho principal
    aplicarCabecalhoPrincipal_(sheet);

    /* =====================================================
     * Processamento linha a linha
     * ===================================================== */
    for (let r = 1; r <= sheet.getLastRow(); r++) {

      const valA = sheet.getRange(r, 1).getValue();

      // Fundo branco padrão
      destacarLinha_(sheet, r, {
        background: '#ffffff'
      });

      /* =====================================================
       * (Bem de Terceiro)
       * ===================================================== */
      if (valA === '(Bem de Terceiro)' && r > 1) {
        const acima = sheet.getRange(r - 1, 1);
        acima.setValue(`${acima.getValue()} (Bem de Terceiro)`);
        sheet.deleteRow(r);
        r--;
        continue;
      }

      /* =====================================================
       * Localidade
       * ===================================================== */
      const localidade = obterLocalidade_(valA, r);
      if (localidade) {
        destacarLinha_(sheet, r, {
          background: '#b45f06',
          fontColor: '#ffffff',
          fontWeight: 'bold',
          fontSize: 11,
          horizontalAlignment: 'left',
          border: { top: true }
        });
        continue;
      }

      /* =====================================================
       * Cabeçalhos
       * ===================================================== */
      if (typeof valA === 'string' && valA.startsWith('Unidade')) {
        destacarLinha_(sheet, r, {
          background: '#666666',
          fontColor: '#ffffff',
          fontWeight: 'bold',
          fontSize: 11,
          horizontalAlignment: 'left',
          border: { top: true }
        });
        continue;
      }

      if (typeof valA === 'string' && valA.startsWith('Tombamento')) {

        const valorH = sheet.getRange(r, 8).getValue();
        if (valorH !== '') {
          sheet.getRange(r, 9).setValue(valorH);
          sheet.getRange(r, 8).clearContent();
        }

        destacarLinha_(sheet, r, {
          background: '#b7b7b7',
          fontColor: '#000000',
          fontWeight: 'bold',
          fontSize: 10,
          horizontalAlignment: 'left',
          border: { top: true }
        });
        continue;
      }

      /* =====================================================
       * PCASP
       * ===================================================== */
      if (/^\d{4}$/.test(String(valA).trim())) {

        const valores = [
          sheet.getRange(r, 1).getValue(),
          sheet.getRange(r, 2).getValue(),
          sheet.getRange(r, 6).getValue(),
          sheet.getRange(r, 12).getValue()
        ].filter(v => String(v).trim() !== '').join(' ');

        sheet.getRange(r, 1, 1, sheet.getLastColumn()).clearContent();
        sheet.getRange(r, 1).setValue(valores);

        destacarLinha_(sheet, r, {
          horizontalAlignment: 'left',
          border: { top: true }
        });

        continue;
      }

      /* =====================================================
       * Tombamento
       * ===================================================== */
      if (/^\d{10}/.test(String(valA).trim())) {
        destacarLinha_(sheet, r, {
          horizontalAlignment: 'left',
          border: { top: true }
        });
      }

      /* =====================================================
       * Total do Grupo
       * ===================================================== */
      if (String(valA).includes('Total de Bens do Grupo de Material')) {
        destacarLinha_(sheet, r, {
          border: { top: true }
        });
      }
    }

    sheet.getRange('J:L').clearFormat();
    Logger.log(`✅ Aba finalizada: ${nomeAba}`);
  });

  const tempo = ((new Date() - inicio) / 1000).toFixed(2);
  Logger.log(`🏁 FORMATAÇÃO CONCLUÍDA | ⏱️ ${tempo}s`);
  Logger.log('==================================================');
}


/* ============================================================
 * FUNÇÕES AUXILIARES
 * ============================================================ */

/**
 * ============================================================
 * VERIFICA SE A PLANILHA JÁ FOI FORMATADA
 * ============================================================
 *
 * Critério seguro:
 * - Célula A1:L1 mesclada
 * - Fonte tamanho 35
 * - Negrito
 *
 * @param {GoogleAppsScript.Spreadsheet.Sheet[]} sheets
 * @return {boolean}
*/
function planilhaJaFormatada_(sheets) {

  for (const sheet of sheets) {

    // Ignora aba técnica
    if (sheet.getName() === '__CONTROLE_PROCESSAMENTO__') {
      continue;
    }

    const range = sheet.getRange('A1:L1');

    if (
      range.isPartOfMerge() &&
      range.getFontSize() === 35 &&
      range.getFontWeight() === 'bold'
    ) {
      return true; // ✅ planilha JÁ formatada
    }
  }

  return false; // ❌ ainda não formatada
}




function aplicarCabecalhoPrincipal_(sheet) {
  sheet.getRange('A1:I1').merge().setFontSize(35).setFontWeight('bold').setHorizontalAlignment('center');
  sheet.getRange('A2:I2').merge().setFontSize(14).setFontWeight('bold').setHorizontalAlignment('center');
  sheet.getRange('A3:I3').merge().setFontSize(13).setFontWeight('bold').setHorizontalAlignment('center');
  sheet.getRange('A4:I4').merge().setFontSize(13).setFontWeight('bold').setHorizontalAlignment('center');
}

/**
 * ============================================================
 * DETECTA LOCALIDADE A PARTIR DA PLANILHA
 * ============================================================
 *
 * Regras:
 * - Apenas coluna A
 * - A partir da linha 5
 * - NÃO pode iniciar com:
 *   (BEM, TOTAL, UNIDADE, TOMBAMENTO)
 *
 * @param {any} valA valor da célula A
 * @param {number} linha índice da linha (0-based) 
 * @return {string|null} texto da localidade
 */
function obterLocalidade_(valA, linha) {

  // 🔒 ignora cabeçalho geral (linhas 1–4)
  if (linha < 4) return null;

  if (typeof valA !== 'string') return null;

  const texto = valA.trim();
  if (!texto) return null;

  const upper = texto.toUpperCase();

  /* =====================================================
   * BLOQUEIOS SEMÂNTICOS (EXPLÍCITOS)
   * ===================================================== */
  if (
    upper.startsWith('(BEM') ||
    upper.startsWith('TOTAL') ||
    upper.startsWith('UNIDADE') ||
    upper.startsWith('TOMBAMENTO')
  ) {
    return null;
  }

  /* =====================================================
   * BLOQUEIO DE TOMBAMENTO PURO
   * ===================================================== */
  if (/^\d{10}$/.test(upper)) {
    return null;
  }

  /* =====================================================
  * BLOQUEIO DE PCASP
  * ===================================================== */
  if (/^\d{4}$/.test(upper)) {
    return null;
  }

  /* =====================================================
   * REGEX DE LOCALIDADE (FORMAS VÁLIDAS)
   * ===================================================== */
  const ehLocalidade =
    /^\d{2}(\.\d{2})+\s*-\s*/.test(upper) || // padrão antigo: 10.16.30 -
    /^(DEL|UOP).*$/.test(upper);             // DELxx - UOPxx   

  if (!ehLocalidade) return null;

  // ✅ É LOCALIDADE
  return texto;
}





