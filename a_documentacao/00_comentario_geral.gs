/**
 * ============================================================
 * INVENTÁRIO PATRIMONIAL 2025
 * ============================================================
 *
 * Versão........: 1.3.6 (Freeze — PDF institucional)
 * Identificador.: Invent_2025_v1.3.6
 * UI/Menu.......: menu_ui_v1.1
 * Congelamento..: 07/01/2026
 *
 * ------------------------------------------------------------
 * DESCRIÇÃO GERAL
 * ------------------------------------------------------------
 * Sistema institucional completo para processamento automatizado
 * de fotos patrimoniais, com identificação, auditoria, rastreabilidade
 * e geração de relatórios em PDF.
 *
 * Esta versão consolida o fluxo principal e congela o comportamento
 * validado em testes reais de campo.
 *
 * ------------------------------------------------------------
 * FUNCIONALIDADES PRINCIPAIS
 * ------------------------------------------------------------
 *
 * 🔎 Identificação de Bens
 *  - Prioridade pelo nome do arquivo
 *  - Fallback automático para OCR (Vision API)
 *  - Ordem institucional:
 *    • Tombamento
 *    • Patrimônio Antigo (PA)
 *    • Placa
 *    • Número de Série (SN)
 *    • SEM
 *
 * 🔁 Tratamento de Repetição
 *  - Detecção de fotos duplicadas por tombamento
 *  - Regra oficial:
 *      REPETIDO - <TOMBAMENTO> - <TIMESTAMP>
 *  - Nenhuma foto oficial é sobrescrita
 *
 * 🏷️ Renomeação de Imagens
 *  - Nome canônico:
 *      DENOMINAÇÃO - TOMBAMENTO
 *  - Timestamp apenas quando necessário
 *  - Garantia de unicidade dentro da pasta
 *
 * 🎯 Destaque em Planilhas
 *  - Destaque automático do bem encontrado
 *  - Regras corretas para:
 *    • ALVO
 *    • MÃE
 *
 * 🧾 Auditoria e Controle
 *  - Aba __CONTROLE_PROCESSAMENTO__ validada automaticamente
 *  - Registro completo por imagem:
 *    • Origem do identificador (NOME_ARQUIVO | OCR)
 *    • Tipo de alteração (FOTO NOVA | RENOMEADA | REPETIDA)
 *    • Tempo de processamento por imagem (ms)
 *
 * 📄 Geração de PDF (CONQUISTA DESTA VERSÃO)
 *  - Exportação automática das abas do inventário
 *  - Layout equivalente ao processo manual:
 *      Ctrl + P → Células selecionadas → PDF
 *  - Orientação retrato
 *  - Sem páginas em branco
 *  - Última linha sempre incluída
 *  - PDF institucional, legível e auditável
 *
 * 🖥️ Interface (UX)
 *  - Feedback visual em tempo real (toast)
 *  - Contador baseado apenas em imagens elegíveis
 *
 * 🗂️ Organização do Projeto
 *  - Estrutura modular por pastas
 *  - Separação clara entre:
 *    • Bootstrap
 *    • Pipeline
 *    • Controle
 *    • UI
 *    • Exportações
 *
 * 📘 Documentação
 *  - README operacional
 *  - README do usuário
 *  - Manual passo a passo
 *
 * ------------------------------------------------------------
 * STATUS
 * ------------------------------------------------------------
 * ✔️ Funcionalidade de PDF validada manualmente
 * ✔️ Fluxo principal congelado
 * ✔️ Versão estável para homologação institucional
 *
 * ⚠️ Alterações futuras devem:
 *  - Incrementar versão
 *  - Preservar regras congeladas
 *  - Não alterar comportamento validado sem homologação
 *
 * ============================================================
 */
