function validarVisionAPI_() {

  try {
    const token = obterTokenVision_();

    const response = UrlFetchApp.fetch(
      'https://vision.googleapis.com/v1/images:annotate',
      {
        method: 'post',
        contentType: 'application/json',
        headers: {
          Authorization: 'Bearer ' + token
        },
        payload: JSON.stringify({}), // payload inválido proposital
        muteHttpExceptions: true
      }
    );

    const code = response.getResponseCode();
    const body = response.getContentText().toLowerCase();

    if (code === 401) {
      throw new Error(
        '❌ Vision API: Credenciais inválidas ou ausentes.'
      );
    }

    if (code === 403) {
      if (body.includes('billing') || body.includes('quota')) {
        throw new Error(
          '💳 Vision API: Billing não habilitado ou limite excedido.'
        );
      }

      throw new Error(
        '🚫 Vision API: Permissão negada.'
      );
    }

    // Qualquer outro erro inesperado
    if (code >= 400) {
      throw new Error(
        `❌ Vision API erro ${code}: ${body}`
      );
    }

  } catch (e) {
    throw new Error('Falha ao validar Vision API: ' + e.message);
  }
}

function classificarErroVision_(statusCode, body) {

  const texto = body.toLowerCase();

  if (statusCode === 401) {
    throw new Error(
      '❌ Vision API: Credenciais inválidas ou ausentes.\n' +
      '➡️ Verifique a autenticação do projeto.'
    );
  }

  if (statusCode === 403) {

    if (texto.includes('billing') || texto.includes('quota')) {
      throw new Error(
        '💳 Vision API: Billing não habilitado ou limite excedido.\n' +
        '➡️ Ative o faturamento no Google Cloud.'
      );
    }

    throw new Error(
      '🚫 Vision API: Permissão negada.\n' +
      '➡️ Verifique permissões do projeto.'
    );
  }

  throw new Error(
    `❌ Vision API retornou erro ${statusCode}.\n${body}`
  );
}

