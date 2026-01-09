📁 OCR — Setup & Configuração

Esta pasta contém ferramentas administrativas usadas apenas na configuração inicial do OCR baseado na Google Cloud Vision API.

⚠️ Essas funções NÃO fazem parte do fluxo normal do sistema.
⚠️ Devem ser executadas manualmente, de forma consciente.

🎯 Objetivo da pasta

Permitir que um administrador ou desenvolvedor:

configure a API Key da Vision

autorize o acesso ao Google Drive

prepare o ambiente para que o OCR funcione automaticamente no pipeline

🔐 Modelo de autenticação adotado

Vision API → API Key

Drive / Sheets / UrlFetch → OAuth do Apps Script

❌ Sem Service Account

❌ Sem JSON de credenciais

A Vision API pode estar em conta particular, enquanto o Apps Script roda em conta corporativa.

🧩 Funções disponíveis
🔑 configurarVisionApiKey_()
Para que serve

Salva a API Key da Google Cloud Vision API nas Script Properties do Apps Script.

Essa chave é usada automaticamente pelo módulo OCR sempre que uma imagem precisar ser analisada.

Quando usar

Primeira configuração do projeto

Troca / rotação da API Key

Novo ambiente (novo Apps Script)

Quando NÃO usar

Durante o processamento normal

Em triggers

Em funções públicas

Em produção

Em onOpen

Como usar (passo a passo)

Abra o Apps Script

Localize o arquivo:

ferramentas/ocr/setup/configurar_vision_key.gs


Edite a função e cole a API Key:

function configurarVisionApiKey_() {
  PropertiesService
    .getScriptProperties()
    .setProperty(
      'VISION_API_KEY',
      'COLE_AQUI_SUA_API_KEY'
    );
}


Salve o arquivo

Selecione a função configurarVisionApiKey_

Clique em Executar

Autorize, se solicitado

O que esperar no log
VISION_API_KEY configurada com sucesso


📌 Após isso:

a chave fica armazenada com segurança

o código pode ser apagado ou mantido apenas como ferramenta

a chave não fica versionada

📂 autorizarDrive_()
Para que serve

Solicita e registra a permissão OAuth de acesso ao Google Drive para o Apps Script.

O OCR precisa dessa permissão para:

DriveApp.getFileById()
file.getBlob()

Quando usar

Primeira execução do projeto

Após mudanças em escopos

Após alterar o projeto Cloud

Após copiar ou duplicar o script

Se ocorrer erro de permissão do Drive

Quando NÃO usar

No fluxo normal do sistema

Em triggers

Em funções públicas

Como usar (passo a passo)

Abra o Apps Script

Localize o arquivo:

ferramentas/ocr/setup/autorizar_drive.gs


Selecione a função autorizarDrive_

Clique em Executar

O Google solicitará permissão para acessar o Drive

Clique em Permitir

O que esperar no comportamento

Uma janela de autorização aparece

Nenhum log relevante é gerado

Após isso, o acesso ao Drive fica liberado

📌 Essa autorização é persistente para o projeto.

🧠 Importante entender
API Key ≠ OAuth

API Key → autentica chamadas à Vision API

OAuth → autoriza acesso a Drive, Sheets e UrlFetch

Ambos são necessários e independentes.

❌ O que NÃO deve existir nesta pasta

❌ JSON de Service Account

❌ Tokens OAuth manuais

❌ Código executado automaticamente

❌ Código chamado pelo pipeline

✅ Checklist de setup completo

Antes de usar o OCR em produção, confirme:

 Vision API habilitada no Google Cloud

 Billing ativo

 API Key criada

 configurarVisionApiKey_() executada

 autorizarDrive_() executada

 Teste OCR manual validado

🚫 Aviso final

Nunca chame funções desta pasta no fluxo automático do sistema.
Elas existem apenas para configuração inicial e manutenção controlada.