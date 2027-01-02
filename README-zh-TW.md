# dsh-ad-lint

[简体中文](README.md) | [English](README-en.md) | **繁體中文** | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

面向 **DeepSeek Harness（DSH 0.4.x）** 的《廣告法》與主流平台內容合規確定性預檢外掛（Cordis ID：`perrylink-ad-lint`）。基於 DFA/Aho-Corasick 規則引擎與語境豁免白名單，依絕對違法詞、需附資質證明詞與平台限流詞三級掃描文案及長圖 OCR 文本，提供法條依據與安全替換建議。

## 安裝

```bash
dsh plugin --profile <name> add dsh-ad-lint
```

- **相容性**：DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`（已適配 `0.4.1-alpha.1` 預設 PTC 模式），Node.js `^24.22.3 || >=26.13.1`，零原生相依。
- **圖片識別前置**：`ad_scan_image_ocr` 接收 OCR 分段文本，純圖片詳情頁可先搭配 `dsh-ingest` 完成本地 OCR 提取。

## 工具清單

本外掛為純工具型外掛（無獨立 Web UI），提供 4 個 R0 唯讀工具：

| 工具名稱 | 風險等級 | 功能說明 |
| --- | --- | --- |
| `ad_scan_text` | R0 唯讀 | 依指定規則包掃描純文字/Markdown 文案，輸出 `prohibited` / `proof_required` / `platform_throttle` 分級命中與安全替換建議。 |
| `ad_scan_image_ocr` | R0 唯讀 | 對詳情頁長圖 OCR 分段文本執行合規預檢並定位違規切片。 |
| `ad_explain_rule` | R0 唯讀 | 查詢特定規則 ID 的法條出處、執法口徑與合規整改範例。 |
| `ad_list_rulepacks` | R0 唯讀 | 列出所有內建規則包（通用《廣告法》、美妝護膚、食品保健、小紅書/抖音等）的名稱、規則數與生效版本。 |

## 典型用法

1. **查看規則包**：呼叫 `ad_list_rulepacks` 確認適用的產業與平台規則包版本。
2. **發布前文案排雷**：透過 `ad_scan_text` 或 `ad_scan_image_ocr` 掃描行銷文案或詳情頁 OCR 切片，自動套用客觀語境豁免白名單。
3. **法條核對與改寫**：針對命中規則呼叫 `ad_explain_rule` 查閱法條依據，依安全替換詞完成修訂。

## 設定

本外掛無需額外設定鍵，安裝啟用後即可直接呼叫全部 4 個唯讀工具。

## 安全與隱私

- **網路外發策略**：`Plugin Local-Only` / `Egress: Unknown (Host-Managed)`。所有詞庫匹配與語境豁免均於本機離線執行，未發布行銷素材不外流。
- **合規邊界**：預檢結果僅供發布前排雷參考，不構成正式法律意見；醫療器材、處方藥、金融理財與保健食品等高風險品類仍須經專業法務審核。

## 更多文件與授權

- 中文市場說明：[docs/MARKET-zh.md](docs/MARKET-zh.md)
- 英文市場說明：[docs/MARKET-en.md](docs/MARKET-en.md)
- 實拍截圖分鏡計畫：[docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- 開源授權：Apache-2.0（詳見 [LICENSE](LICENSE)）
