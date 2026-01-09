function normalizarNome_(nome) {
  return nome
    .toUpperCase()
    .replace(/\.(JPG|JPEG|PNG|WEBP|PDF)$/i, '')
    .trim();
}

function iniciaComSEM_(nome) {
  return nome.startsWith('SEM');
}

function extrairNumeroSerieManual_(nome) {
  const regex = /^(SN|NS|S\/N|N\/S)\s*:?\s*(.+)$/;
  const match = nome.match(regex);
  if (!match) return null;
  return match[2].trim();
}

function extrairTombamento_(nome) {
  // captura números isolados de 10 dígitos
  const candidatos = nome.match(/\b\d{10}\b/g);
  if (!candidatos) return null;

  for (const num of candidatos) {
    const ano = parseInt(num.substring(0, 4), 10);
    if (ano >= 1998) {
      return num;
    }
  }
  return null;
}

function extrairPatrimonioAntigoConvertido_(nome) {
  const match = nome.match(/\b(\d{3})\.(\d{3})\b/);
  if (!match) return null;

  const convertido = `${match[1]}${match[2]}00`;
  return convertido;
}

function extrairPlaca_(nome) {

  // Padrão antigo
  const antigo = nome.match(/\b[A-Z]{3}-?\d{4}\b/);
  if (antigo) return antigo[0].replace('-', '');

  // Padrão Mercosul
  const mercosul = nome.match(/\b[A-Z]{3}\d[A-Z]\d{2}\b/);
  if (mercosul) return mercosul[0];

  return null;
}
