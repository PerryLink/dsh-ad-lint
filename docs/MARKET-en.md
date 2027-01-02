# Ad Lint Market Listing (English)

## Positioning

`dsh-ad-lint` (Cordis ID: `perrylink-ad-lint`) is a deterministic Chinese Advertising Law and platform content compliance pre-check plugin for **DeepSeek Harness (DSH 0.4.x)**. Built for brand marketers, e-commerce teams, MCNs, and paid-media operators, it catches prohibited claims and platform throttling triggers before campaigns, Xiaohongshu/Douyin posts, or product detail pages go live.

## Core Capabilities

- **3-Tier Risk Classification**: Separates **prohibited claims (`prohibited`)**, **substantiation-required claims (`proof_required`)**, and **platform throttling triggers (`platform_throttle`)** to prevent blanket false positives.
- **Context Exemption Whitelists**: Runs deterministic DFA/Aho-Corasick matching with objective context exemptions (such as technical specs or product generations) to keep noise low.
- **Versioned Industry & Platform Rulepacks (`ad_list_rulepacks`)**: Includes General Advertising Law, Cosmetics/Skincare, Food/Supplements, and Xiaohongshu/Douyin packs with `effectiveFrom` dates and statutory citations.
- **Copy & Long-Image OCR Scanning (`ad_scan_text` / `ad_scan_image_ocr`)**: Scans plain text, Markdown, and sliced detail-page OCR segments with exact offset mapping (pairs with `dsh-ingest` for local OCR extraction).
- **Rule Citations & Safe Rewrites (`ad_explain_rule`)**: Explains matched rule IDs with statutory excerpts, enforcement notes, and compliant replacement phrases.

## Why Ad Lint

- **100% R0 Read-Only & Offline**: `Plugin Local-Only` / `Egress: Unknown (Host-Managed)` with zero native dependencies—unreleased campaign copy stays on your machine.
- **Clear Legal Boundary**: Designed for pre-publish risk screening, not formal legal advice; high-risk verticals (medical devices, prescription drugs, finance, health foods) still require professional legal review.

## Install & Configuration

```bash
dsh plugin --profile <name> add dsh-ad-lint
```

No plugin-level configuration keys are required; all 4 R0 read-only tools work immediately after installation.

## Compatibility & License

- **DSH**: `>=0.4.0-rc.1 <0.5.0-0` (adapted for `0.4.1-alpha.1` default PTC mode)
- **Node.js**: `^24.22.3 || >=26.13.1`
- **License**: Apache-2.0 (see [LICENSE](../LICENSE))
