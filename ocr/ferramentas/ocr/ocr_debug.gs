function debugImagemDrive_() {

  const IMAGE_FILE_ID = 'COLE_AQUI_O_ID_DA_IMAGEM';

  const file = DriveApp.getFileById(IMAGE_FILE_ID);
  const blob = file.getBlob();

  Logger.log('Nome: ' + file.getName());
  Logger.log('MimeType: ' + blob.getContentType());

  const bytes = blob.getBytes();
  Logger.log('Tamanho em bytes: ' + bytes.length);

  if (bytes.length === 0) {
    Logger.log('❌ BLOB VAZIO');
  } else {
    Logger.log('✅ BLOB OK');
  }
}
