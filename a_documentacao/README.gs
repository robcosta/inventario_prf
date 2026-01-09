/**
 * ============================================================
 * README OPERACIONAL — INVENTÁRIO PATRIMONIAL 2025
 * ============================================================
 *
 * Este documento descreve COMO OPERAR o sistema de inventário
 * patrimonial baseado em fotos + planilhas.
 *
 * ⚠️ Não é documentação técnica de código.
 * ⚠️ Não altere este arquivo para implementar lógica.
 *
 * Público-alvo:
 * - Operadores do inventário
 * - Responsáveis patrimoniais
 * - Desenvolvedores que apenas EXECUTAM o sistema
 * ============================================================
 **/
/*

# 📘 README OPERACIONAL

## INVENTÁRIO PATRIMONIAL 2025 — v1.3.6 (Freeze)

---

## 1️⃣ Objetivo deste documento

Este README descreve **COMO OPERAR** o sistema de Inventário Patrimonial 2025.

* ❌ Não é documentação técnica de código
* ❌ Não descreve implementação interna
* ✅ Descreve **regras, fluxos e responsabilidades**

**Público-alvo**

* Operadores do inventário
* Responsáveis patrimoniais
* Gestores e auditores
* Desenvolvedores que apenas executam o sistema

---

## 2️⃣ Visão Geral do Sistema

O sistema automatiza o processamento de **fotos patrimoniais**, realizando:

* Identificação automática do bem
* Renomeação padronizada das imagens
* Destaque do bem na planilha
* Registro completo de auditoria
* Geração de **PDF institucional para impressão**

📌 O objetivo é **eliminar erro humano**, garantir **rastreabilidade** e permitir **auditoria formal**.

---

## 3️⃣ Componentes do Sistema

### 📄 Planilha ALVO

Planilha operacional da unidade responsável pelo inventário.

### 📄 Planilha MÃE

Planilha institucional da unidade gestora (fonte oficial).

### 📁 Pasta de Fotos (Drive)

Contém **todas as fotos** a serem processadas.

### 📁 Pasta de CSVs (opcional)

Usada no bootstrap para criação automática da planilha.

### 🧾 Aba de Controle

`__CONTROLE_PROCESSAMENTO__`

Registro **imutável** de tudo que o sistema executa.

### 🧠 Biblioteca Apps Script (`inventario`)

Núcleo do sistema, executado via menu da planilha.

---

## 4️⃣ Regras de Identificação (ORDEM OFICIAL)

A identificação segue **ordem rígida**, tanto no nome do arquivo quanto no OCR:

1. **Tombamento**

   * 10 dígitos
   * Ano ≥ 1998
   * Ex: `2020001094`

2. **Patrimônio Antigo (PA)**

   * Formato: `DDD.DDD`
   * Convertido para: `DDDDDD00`
   * Ex: `327.783 → 32778300`

3. **Placa**

   * Antiga: `ABC-1234`
   * Mercosul: `ABC1D23`

4. **Número de Série**

   * Prefixos aceitos: `SN`, `NS`, `S/N`, `N/S`

5. **SEM**

   * Indica explicitamente ausência de patrimônio

---

## 5️⃣ Regra OFICIAL de Renomeação

### 🔹 5.1 Foto oficial do bem (primeira ocorrência)

```
DENOMINAÇÃO - TOMBAMENTO
```

Exemplo:

```
CADEIRA - 2020001094
```

📌 Este nome é **canônico e único**
📌 Representa a **foto oficial** do bem

---

### 🔹 5.2 Foto repetida (duplicata)

Se já existir foto oficial para o mesmo tombamento:

```
REPETIDO - TOMBAMENTO - TIMESTAMP
```

Exemplo:

```
REPETIDO - 2020001094 - 1704533665123
```

📌 Nenhuma foto é sobrescrita
📌 Usuário decide se mantém ou apaga a duplicata

---

### 🔹 5.3 Estados sem unicidade natural

Sempre recebem timestamp:

| Situação         | Nome gerado                      |
| ---------------- | -------------------------------- |
| Sem patrimônio   | `SEM PATRIMONIO - TIMESTAMP`     |
| Não identificado | `NAO IDENTIFICADO - TIMESTAMP`   |
| Análise manual   | `INTERVENÇÃO MANUAL - TIMESTAMP` |

---

## 6️⃣ Aba de Controle (Auditoria)

A aba `__CONTROLE_PROCESSAMENTO__` é criada, validada e protegida automaticamente.

### 📊 Colunas oficiais

1. Data/Hora
2. File ID
3. Nome original
4. Nome final
5. Status
6. Planilha
7. Linha
8. Tipo Identificador
9. Valor Identificador
10. Origem Identificador (NOME_ARQUIVO | OCR)
11. Tipo de Alteração (FOTO NOVA | RENOMEADA | REPETIDA)
12. Tempo de Processamento (ms)
13. Operador
14. Observação

📌 **Usuários não devem editar esta aba manualmente.**

---

## 7️⃣ Geração de PDF (Institucional)

O sistema gera automaticamente **PDF para impressão**, equivalente ao processo manual:

> Selecionar células → Ctrl + P → Células selecionadas → PDF

### Características do PDF

* Orientação **retrato**
* Abas do inventário (exclui controle)
* Última linha sempre incluída
* Nenhuma página em branco
* Layout legível e institucional

📌 O PDF é salvo **na mesma pasta da planilha**.

---

## 8️⃣ Permissões e Segurança

### 🔐 Conta Patrimônio (dona do sistema)

* Proprietária das planilhas
* Proprietária das pastas
* Proprietária do script
* Executa com privilégios totais

### 👤 Usuário Operacional

Pode:

* Subir fotos
* Subir CSVs
* Executar o processamento
* Consultar resultados

Não pode:

* Editar planilhas
* Alterar controle
* Mudar código
* Apagar registros

---

## 9️⃣ Fluxo Operacional Resumido

1. Usuário envia fotos (e CSVs, se aplicável)
2. Usuário executa o menu **▶️ Processamento**
3. Sistema:

   * Identifica
   * Renomeia
   * Destaca
   * Audita
   * Gera PDF
4. Usuário confere resultados

---

## 10️⃣ Status da Versão

* ✔️ PDF validado
* ✔️ Controle completo
* ✔️ UX testada
* ✔️ Versão congelada para homologação

---
*/
