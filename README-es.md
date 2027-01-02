# dsh-ad-lint

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | **Español** | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

Plugin determinista de pre-verificación de cumplimiento con la Ley de Publicidad de China y normas de plataformas para **DeepSeek Harness (DSH 0.4.x)** (Cordis ID: `perrylink-ad-lint`). Utiliza un motor DFA/Aho-Corasick con listas blancas de exención contextual para analizar textos comerciales y OCR de imágenes largas en tres niveles de riesgo, ofreciendo citas legales y alternativas seguras.

## Instalación

```bash
dsh plugin --profile <name> add dsh-ad-lint
```

- **Compatibilidad**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (adaptado al modo PTC predeterminado de `0.4.1-alpha.1`), Node.js `^24.22.3 || >=26.13.1`, cero dependencias nativas.
- **Combinación con OCR**: `ad_scan_image_ocr` analiza texto OCR segmentado; para imágenes sin procesar, combínalo previamente con `dsh-ingest`.

## Herramientas

Plugin solo de herramientas (sin Web UI independiente) con 4 herramientas R0 de solo lectura:

| Herramienta | Nivel de riesgo | Descripción |
| --- | --- | --- |
| `ad_scan_text` | R0 Solo lectura | Escanea texto plano o Markdown con paquetes de reglas, devolviendo hallazgos `prohibited` / `proof_required` / `platform_throttle` y sugerencias seguras. |
| `ad_scan_image_ocr` | R0 Solo lectura | Pre-verifica texto OCR segmentado de fichas de producto e identifica los bloques infractores. |
| `ad_explain_rule` | R0 Solo lectura | Explica un ID de regla con citas legales, criterios de cumplimiento y ejemplos seguros. |
| `ad_list_rulepacks` | R0 Solo lectura | Lista los paquetes de reglas integrados (Ley de Publicidad general, cosmética, alimentación/salud, Xiaohongshu/Douyin) con versión y número de reglas. |

## Flujo habitual

1. **Consultar paquetes de reglas**: Ejecuta `ad_list_rulepacks` para verificar las versiones disponibles por sector y plataforma.
2. **Pre-revisión antes de publicar**: Usa `ad_scan_text` o `ad_scan_image_ocr` en copies o segmentos OCR con exenciones contextuales automáticas.
3. **Revisar y reescribir**: Consulta `ad_explain_rule` para cada coincidencia y aplica los reemplazos recomendados.

## Configuración

No requiere claves de configuración a nivel de plugin. Las 4 herramientas de solo lectura están listas de inmediato tras la instalación.

## Seguridad y privacidad

- **Política de red**: `Plugin Local-Only` / `Egress: Unknown (Host-Managed)`. Toda la comprobación se ejecuta en local y sin conexión para no filtrar campañas inéditas.
- **Límite legal**: Herramienta de apoyo previo a la publicación, no asesoramiento jurídico formal; sectores de alto riesgo (dispositivos médicos, medicamentos, finanzas, suplementos) requieren revisión legal profesional.

## Documentación y licencia

- Ficha de mercado en chino: [docs/MARKET-zh.md](docs/MARKET-zh.md)
- Ficha de mercado en inglés: [docs/MARKET-en.md](docs/MARKET-en.md)
- Plan de capturas de pantalla: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- Licencia: Apache-2.0 (ver [LICENSE](LICENSE))
