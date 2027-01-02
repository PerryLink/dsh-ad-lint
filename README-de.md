# dsh-ad-lint

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | **Deutsch** | [Русский](README-ru.md)

Deterministisches Compliance-Vorprüf-Plugin für chinesisches Werberecht und Plattformrichtlinien unter **DeepSeek Harness (DSH 0.4.x)** (Cordis ID: `perrylink-ad-lint`). Prüft Werbetexte und Langbild-OCR mit einer DFA/Aho-Corasick-Engine samt Kontext-Ausnahmelisten in drei Risikostufen inklusive Rechtsquellen und sicheren Formulierungsvorschlägen.

## Installation

```bash
dsh plugin --profile <name> add dsh-ad-lint
```

- **Kompatibilität**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (angepasst an den Standard-PTC-Modus von `0.4.1-alpha.1`), Node.js `^24.22.3 || >=26.13.1`, ohne native Abhängigkeiten.
- **OCR-Kombination**: `ad_scan_image_ocr` verarbeitet segmentierten OCR-Text; für Rohbilder kann vorab `dsh-ingest` zur lokalen OCR-Extraktion genutzt werden.

## Werkzeuge

Reines Tool-Plugin (ohne eigene Web UI) mit 4 lokalen R0-Nur-Lesen-Werkzeugen:

| Werkzeug | Risikostufe | Beschreibung |
| --- | --- | --- |
| `ad_scan_text` | R0 Nur Lesen | Prüft Klartext oder Markdown anhand gewählter Regelpakete auf `prohibited` / `proof_required` / `platform_throttle` inkl. sicherer Alternativen. |
| `ad_scan_image_ocr` | R0 Nur Lesen | Prüft segmentierte OCR-Texte langer Produktseiten und lokalisiert kritische Abschnitte. |
| `ad_explain_rule` | R0 Nur Lesen | Erläutert eine Regel-ID mit Gesetzesbezug, Prüfungsmaßstab und sicheren Textbeispielen. |
| `ad_list_rulepacks` | R0 Nur Lesen | Listet alle integrierten Regelpakete (Werberecht allgemein, Kosmetik, Lebensmittel/Gesundheit, Xiaohongshu/Douyin) mit Versionen auf. |

## Typischer Ablauf

1. **Regelpakete prüfen**: Mit `ad_list_rulepacks` passende Branchen- und Plattformpakete auswählen.
2. **Vorab-Scan**: Werbetexte oder OCR-Segmente über `ad_scan_text` bzw. `ad_scan_image_ocr` mit automatischer Kontext-Freigabe scannen.
3. **Prüfen & überarbeiten**: Treffer mit `ad_explain_rule` abgleichen und sichere Ersatzformulierungen übernehmen.

## Konfiguration

Es sind keine Plugin-Konfigurationsschlüssel erforderlich. Alle 4 Nur-Lesen-Werkzeuge sind nach der Installation sofort einsatzbereit.

## Sicherheit & Datenschutz

- **Netzwerkrichtlinie**: `Plugin Local-Only` / `Egress: Unknown (Host-Managed)`. Alle Prüfungen laufen vollständig lokal und offline, sodass unveröffentlichte Kampagnen nicht abfließen.
- **Rechtliche Grenze**: Dient der Vorab-Risikoprüfung und ersetzt keine formelle Rechtsberatung; Hochrisikokategorien (Medizinprodukte, Arzneimittel, Finanzen, Nahrungsergänzung) erfordern eine fachjuristische Prüfung.

## Dokumentation & Lizenz

- Chinesische Marktbeschreibung: [docs/MARKET-zh.md](docs/MARKET-zh.md)
- Englische Marktbeschreibung: [docs/MARKET-en.md](docs/MARKET-en.md)
- Screenshot-Storyboard: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- Lizenz: Apache-2.0 (siehe [LICENSE](LICENSE))
