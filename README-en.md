# dsh-ad-lint

[简体中文](README.md) | English

> Advertising compliance linter for China Advertising Law, e-commerce prohibited superlatives, medical/finance claims, and OCR poster text (`perrylink-ad-lint`).

<!-- automd:compat -->
- **DSH Compatibility**: `>=0.4.0-rc.1 <0.5.0-0`
- **Node.js**: `>=24.9.0 <25 || >=26.13.1`
- **Data Flow**: Local-only rule engine; zero marketing drafts uploaded
- **License**: Apache-2.0
<!-- /automd:compat -->

## Overview

`dsh-ad-lint` scans marketing copy, livestream scripts, product detail pages, and OCR-extracted poster text against structured China Advertising Law and platform compliance rulepacks. Each finding includes severity, matched span, statutory/platform rationale, and safer rewrite directions.

## Quick Start

Install the plugin in DeepSeek Harness:

```bash
dsh plugin add dsh-ad-lint
```

Or configure it in `cordis.patch.yml`:

```yaml
plugins:
  perrylink-ad-lint:
    defaultRulepacks:
      - cn-ad-law-general
      - ecom-superlatives
```

**First prompt to try**:

> Scan our Q2 skincare launch copy against the general China Advertising Law and cosmetics rulepacks, explain every high-severity hit, and suggest compliant alternatives.

## Core Capabilities

- **Copy & Script Linting**: Flags absolute superlatives, unsubstantiated efficacy claims, and prohibited medical/financial promises (`ad_scan_text`).
- **Poster & Banner OCR Review**: Scans OCR text blocks from creative assets with bounding/region context (`ad_scan_image_ocr`).
- **Statutory Rule Explanations**: Returns the exact rule ID, risk tier, rationale, and compliant phrasing patterns (`ad_explain_rule`).
- **Modular Rulepack Catalog**: Lists built-in general, cosmetics, food/health, education, and finance compliance rulepacks (`ad_list_rulepacks`).

## How It Works

1. Inspect available domain rulepacks via `ad_list_rulepacks`.
2. Lint text drafts (`ad_scan_text`) or poster OCR outputs (`ad_scan_image_ocr`).
3. Drill into any flagged rule with `ad_explain_rule` to revise copy before publishing.

## Tools

| Tool | Purpose | Side Effects |
| --- | --- | --- |
| `ad_scan_text` | Scan marketing copy or scripts against selected compliance rulepacks | Read-only |
| `ad_scan_image_ocr` | Lint OCR text blocks extracted from banners, posters, or product images | Read-only |
| `ad_explain_rule` | Explain a specific rule ID, risk level, legal basis, and safe rewrite guidance | Read-only |
| `ad_list_rulepacks` | List installed compliance rulepacks and their vertical coverage | Read-only |

## Configuration

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultRulepacks` | `string[]` | `['cn-ad-law-general', 'ecom-superlatives']` | Rulepacks enabled when none are specified |

## Security & Privacy Boundaries

- **Local-Only Campaign Review**: Unreleased campaign creatives and scripts stay strictly local.
- **Not Formal Legal Counsel**: Designed as a pre-publication compliance linter; high-stakes campaigns should still undergo qualified legal review.

## Compatibility

Tested against DeepSeek Harness `0.4.0-rc.1`, `@deepseek-ai/cordis` `4.2.x`, and Node.js `24.9+`.

## FAQ

**Does it distinguish context where an absolute word is permitted (e.g., factual model names)?**
Yes. Rulepacks return severity tiers and explanations so reviewers can verify factual exceptions rather than blindly deleting words.

## Ecosystem

Part of the **PerryLink DSH Plugin Ecosystem**. Pairs with `dsh-sku-prep` (e-commerce catalog preflight) and `dsh-review-miner` (marketing VoC).

## Development & License

```bash
pnpm install
pnpm run check
```

Licensed under the **Apache-2.0** License.

<!-- automd:footer -->
