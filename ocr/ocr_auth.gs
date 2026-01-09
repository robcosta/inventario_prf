/* ============================================================
 * AUTENTICAÇÃO — GOOGLE CLOUD VISION API
 * ============================================================ */

function obterTokenVision_() {

  const props = PropertiesService.getScriptProperties();
  const json = JSON.parse(props.getProperty('VISION_SERVICE_ACCOUNT'));

  if (!json) {
    throw new Error('Credenciais do Vision API não encontradas.');
  }

  const jwtHeader = {
    alg: 'RS256',
    typ: 'JWT'
  };

  const agora = Math.floor(Date.now() / 1000);

  const jwtClaimSet = {
    iss: json.client_email,
    scope: 'https://www.googleapis.com/auth/cloud-platform',
    aud: json.token_uri,
    exp: agora + 3600,
    iat: agora
  };

  const base64Header = Utilities.base64EncodeWebSafe(JSON.stringify(jwtHeader));
  const base64Claim  = Utilities.base64EncodeWebSafe(JSON.stringify(jwtClaimSet));

  const assinatura = Utilities.computeRsaSha256Signature(
    `${base64Header}.${base64Claim}`,
    json.private_key
  );

  const jwt = `${base64Header}.${base64Claim}.${Utilities.base64EncodeWebSafe(assinatura)}`;

  const response = UrlFetchApp.fetch(json.token_uri, {
    method: 'post',
    contentType: 'application/x-www-form-urlencoded',
    payload: {
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: jwt
    }
  });

  const token = JSON.parse(response.getContentText()).access_token;

  return token;
}

/**
 * ============================================================
 * VALIDAÇÃO CRÍTICA — DISPONIBILIDADE DO OCR (VISION API)
 * ============================================================
 *
 * Deve ser chamada ANTES do pipeline iniciar.
 * Se falhar, o processamento inteiro deve ser abortado.
 */
function validarDisponibilidadeOCR_() {

  try {
    const token = obterTokenVision_();

    if (!token || typeof token !== 'string') {
      throw new Error('Token inválido do Vision API.');
    }

    Logger.log('[OCR] Vision API disponível.');

  } catch (e) {

    Logger.log('[ERRO CRÍTICO][OCR]');
    Logger.log('Credenciais do Vision API não encontradas ou inválidas.');
    Logger.log('Detalhes: ' + e.message);

    throw new Error(
      'OCR indisponível.\n\n' +
      'As credenciais do Vision API não estão configuradas.\n' +
      'O processamento foi abortado para evitar resultados inconsistentes.'
    );
  }
}


