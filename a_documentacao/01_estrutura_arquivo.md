inventario/
│
├─ ocr/                     ← CORE OCR (produção)
│   ├─ ocr_adapter.gs       ← identificarViaOCR_()
│   ├─ ocr_regex.gs         ← regras de extração
│   └─ ocr_types.gs         ← constantes / enums OCR
│
├─ ferramentas/             ← EXECUÇÃO MANUAL (admin/dev)
│   ├─ ocr/
│   │   ├─ ocr_teste.gs     ← testeVisionOCRCompleto_
│   │   ├─ ocr_debug.gs    ← debugImagemDrive_, sanity checks
│   │   └─ README.md       ← como usar OCR / troubleshooting
│   │
│   └─ setup/
│       ├─ configurar_vision_key.gs
│       └─ autorizar_drive.gs
│
├─ pipeline/
├─ controle/
├─ busca/
├─ destaque/
├─ utils/
│
└─ docs/
    ├─ ocr.md
    ├─ arquitetura.md
    └─ troubleshooting.md

