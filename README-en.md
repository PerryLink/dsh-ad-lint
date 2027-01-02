# dsh-ad-lint

[简体中文](README.md) | **English** | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

Deterministic Chinese Advertising Law and platform content compliance pre-check plugin for **DeepSeek Harness (DSH 0.4.x)** (Cordis ID: `perrylink-ad-lint`). Uses a DFA/Aho-Corasick engine with context exemption whitelists to classify copy and long-image OCR text into prohibited claims, proof-required claims, and platform throttling triggers—complete with statutory citations and safe replacement suggestions.

## Installation

```bash
dsh plugin --profile <name> add dsh-ad-lint
```

- **Compatibility**: DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0` (adapted for `0.4.1-alpha.1` default PTC mode), Node.js `^24.22.3 || >=26.13.1`, zero native dependencies.
- **OCR Pairing**: `ad_scan_image_ocr` scans segmented OCR text; for raw detail-page images, pair with `dsh-ingest` for local OCR extraction first.

## Tools

This is a tool-only plugin (no standalone Web UI) registering 4 R0 read-only tools:

| Tool | Risk Level | Description |
| --- | --- | --- |
| `ad_scan_text` | R0 Read-Only | Scans plain text or Markdown copy against selected rulepacks, outputting `prohibited` / `proof_required` / `platform_throttle` matches and safe replacements. |
| `ad_scan_image_ocr` | R0 Read-Only | Runs compliance pre-checks on sliced detail-page OCR text and pinpoints violating segments. |
| `ad_explain_rule` | R0 Read-Only | Explains a rule ID with statutory citations, enforcement guidance, and compliant rewrite examples. |
| `ad_list_rulepacks` | R0 Read-Only | Lists all built-in rulepacks (General Advertising Law, Cosmetics, Food/Health, Xiaohongshu/Douyin) with versions and rule counts. |

## Typical Workflow

1. **List Rulepacks**: Call `ad_list_rulepacks` to inspect available industry and platform packs.
2. **Pre-Publish Screening**: Run `ad_scan_text` or `ad_scan_image_ocr` on campaign copy or detail-page OCR slices, automatically applying objective context exemptions.
3. **Verify & Revise**: Call `ad_explain_rule` for any flagged rule ID to review statutory basis and apply safe replacement wording.

## Configuration

No plugin-level configuration keys are required. All 4 read-only tools work out of the box immediately after installation.

## Security & Privacy

- **Network Policy**: `Plugin Local-Only` / `Egress: Unknown (Host-Managed)`. All rule matching and context exemptions run offline locally so unreleased campaign copy never leaves your device.
- **Legal Boundary**: Pre-check results assist pre-publish screening and do not constitute formal legal advice; high-risk verticals (medical devices, prescription drugs, finance, health foods) still require professional legal review.

## Documentation & License

- Chinese Market Listing: [docs/MARKET-zh.md](docs/MARKET-zh.md)
- English Market Listing: [docs/MARKET-en.md](docs/MARKET-en.md)
- Screenshot Storyboard: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- License: Apache-2.0 (see [LICENSE](LICENSE))
