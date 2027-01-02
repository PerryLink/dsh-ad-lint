# dsh-ad-lint

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | **Français** | [Deutsch](README-de.md) | [Русский](README-ru.md)

Plugin déterministe de pré-vérification de conformité à la loi chinoise sur la publicité et aux règles des plateformes pour **DeepSeek Harness (DSH 0.4.x)** (Cordis ID : `perrylink-ad-lint`). Grâce à un moteur DFA/Aho-Corasick et des listes d'exemption contextuelle, il analyse textes marketing et OCR d'images longues sur trois niveaux de risque avec références légales et reformulations sûres.

## Installation

```bash
dsh plugin --profile <name> add dsh-ad-lint
```

- **Compatibilité** : DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (adapté au mode PTC par défaut de `0.4.1-alpha.1`), Node.js `^24.22.3 || >=26.13.1`, zéro dépendance native.
- **Chaînage OCR** : `ad_scan_image_ocr` analyse du texte OCR segmenté ; associez-le à `dsh-ingest` pour l'extraction OCR locale d'images brutes.

## Outils

Plugin uniquement composé d'outils (sans Web UI dédiée) enregistrant 4 outils R0 en lecture seule :

| Outil | Niveau de risque | Description |
| --- | --- | --- |
| `ad_scan_text` | R0 Lecture seule | Analyse un texte brut ou Markdown selon les packs sélectionnés et renvoie les détections `prohibited` / `proof_required` / `platform_throttle` avec alternatives sûres. |
| `ad_scan_image_ocr` | R0 Lecture seule | Vérifie les segments OCR d'une fiche produit longue et localise les tranches non conformes. |
| `ad_explain_rule` | R0 Lecture seule | Explique un ID de règle avec citations légales, critères de contrôle et exemples conformes. |
| `ad_list_rulepacks` | R0 Lecture seule | Liste les packs intégrés (Loi sur la publicité, cosmétiques, alimentation/santé, Xiaohongshu/Douyin) avec versions et volumes. |

## Utilisation typique

1. **Consulter les packs** : Appelez `ad_list_rulepacks` pour identifier les règles sectorielles et plateformes disponibles.
2. **Contrôle avant publication** : Lancez `ad_scan_text` ou `ad_scan_image_ocr` sur vos textes ou segments OCR avec exemptions contextuelles automatiques.
3. **Vérifier et corriger** : Utilisez `ad_explain_rule` pour chaque alerte puis appliquez les formulations recommandées.

## Configuration

Aucune clé de configuration n'est requise. Les 4 outils en lecture seule sont opérationnels dès l'installation.

## Sécurité et confidentialité

- **Politique réseau** : `Plugin Local-Only` / `Egress: Unknown (Host-Managed)`. L'analyse s'effectue entièrement hors ligne en local sans exposer vos campagnes non publiées.
- **Limite juridique** : Outil de dépistage pré-publication ne constituant pas un avis juridique formel ; les secteurs à haut risque (dispositifs médicaux, médicaments, finance, compléments) nécessitent une validation juridique professionnelle.

## Documentation et licence

- Fiche marché en chinois : [docs/MARKET-zh.md](docs/MARKET-zh.md)
- Fiche marché en anglais : [docs/MARKET-en.md](docs/MARKET-en.md)
- Scénario de captures d'écran : [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- Licence : Apache-2.0 (voir [LICENSE](LICENSE))
