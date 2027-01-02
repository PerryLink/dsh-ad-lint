# dsh-ad-lint

[简体中文](README.md) | [English](README-en.md) | [繁體中文](README-zh-TW.md) | **日本語** | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

**DeepSeek Harness（DSH 0.4.x）** 向けの中国広告法および主要プラットフォーム向けコンプライアンス事前検査プラグイン（Cordis ID: `perrylink-ad-lint`）。DFA/Aho-Corasick エンジンと文脈例外ホワイトリストにより、広告コピーや商品詳細ページの OCR テキストを 3 段階のリスク区分で検査し、法的根拠と安全な言い換え案を提示します。

## インストール

```bash
dsh plugin --profile <name> add dsh-ad-lint
```

- **互換性**：DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`（`0.4.1-alpha.1` デフォルト PTC モード対応）、Node.js `^24.22.3 || >=26.13.1`、ネイティブ依存なし。
- **OCR 連携**：`ad_scan_image_ocr` は OCR 分割テキストを受け取ります。画像からの OCR 抽出は `dsh-ingest` と併用してください。

## ツール一覧

独立した Web UI を持たないツール専用プラグインで、4 つの R0 読取専用ツールを提供します。

| ツール名 | リスクレベル | 機能概要 |
| --- | --- | --- |
| `ad_scan_text` | R0 読取専用 | 指定ルールパックでテキスト／Markdown を検査し、`prohibited` / `proof_required` / `platform_throttle` 区分と置換案を出力します。 |
| `ad_scan_image_ocr` | R0 読取専用 | 詳細ページ長画像の OCR 分割テキストを検査し、該当箇所を特定します。 |
| `ad_explain_rule` | R0 読取専用 | ルール ID の法的根拠、審査基準、安全な表現例を表示します。 |
| `ad_list_rulepacks` | R0 読取専用 | 内蔵ルールパック（広告法一般、化粧品、食品・健康、小紅書／抖音など）の一覧とバージョンを表示します。 |

## 主な使い方

1. **ルールパック確認**：`ad_list_rulepacks` で業種・プラットフォーム別ルールパックを確認します。
2. **公開前スキャン**：`ad_scan_text` または `ad_scan_image_ocr` でコピーや OCR テキストを検査し、客観的文脈の誤検知を除外します。
3. **根拠確認と修正**：検出されたルール ID を `ad_explain_rule` で確認し、安全な言い換えへ修正します。

## 設定

プラグイン固有の設定キーは不要です。インストール後すぐに 4 つの読取専用ツールを利用できます。

## セキュリティとプライバシー

- **通信ポリシー**：`Plugin Local-Only` / `Egress: Unknown (Host-Managed)`。すべての検査処理はローカルでオフライン完結し、未公開素材を外部送信しません。
- **法的境界**：公開前のリスク事前検知を目的としており、正式な法的助言ではありません。医療機器・処方薬・金融・健康食品などの高リスク領域は法務確認を行ってください。

## ドキュメントとライセンス

- 中国語マーケット説明：[docs/MARKET-zh.md](docs/MARKET-zh.md)
- 英語マーケット説明：[docs/MARKET-en.md](docs/MARKET-en.md)
- スクリーンショット計画：[docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- ライセンス：Apache-2.0（詳細は [LICENSE](LICENSE) を参照）
