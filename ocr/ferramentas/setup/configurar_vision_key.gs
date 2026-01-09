function configurarVisionApiKey() {

  PropertiesService
    .getScriptProperties()
    .setProperty(
      'VISION_API_KEY',
      'AIzaSyDolD6zgeA63TywQpQ1AvhHfV0BEptOjyU'
    );

  Logger.log('VISION_API_KEY configurada com sucesso');
}
