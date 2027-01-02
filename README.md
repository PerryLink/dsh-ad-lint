# dsh-ad-lint

**简体中文** | [English](README-en.md) | [繁體中文](README-zh-TW.md) | [日本語](README-ja.md) | [한국어](README-ko.md) | [हिन्दी](README-hi.md) | [Español](README-es.md) | [Português](README-pt.md) | [Français](README-fr.md) | [Deutsch](README-de.md) | [Русский](README-ru.md)

面向 **DeepSeek Harness（DSH 0.4.x）** 的《广告法》与国内主流平台内容合规确定性预检插件（Cordis ID：`perrylink-ad-lint`）。基于 DFA/Aho-Corasick 规则引擎与语境豁免白名单，按绝对违法词、需附资质证明词与平台限流词三级扫描文案和长图 OCR 文本，并输出法条出处与安全替换建议。

## 安装

```bash
dsh plugin --profile <name> add dsh-ad-lint
```

- **兼容性**：DeepSeek Harness `>=0.4.0-rc.1 <0.5.0-0`（已适配 `0.4.1-alpha.1` 默认 PTC 模式），Node.js `^24.22.3 || >=26.13.1`，零原生依赖。
- **图片识别前置**：`ad_scan_image_ocr` 接收 OCR 分段文本，纯图片详情页可先搭配 `dsh-ingest` 完成本地 OCR 提取。

## 工具清单

本插件为纯工具型插件（无独立 Web UI），注册 4 个 R0 只读工具：

| 工具名 | 风险级别 | 功能说明 |
| --- | --- | --- |
| `ad_scan_text` | R0 只读 | 按指定规则包扫描纯文本/Markdown 文案，输出 `prohibited` / `proof_required` / `platform_throttle` 分级命中与安全替换建议。 |
| `ad_scan_image_ocr` | R0 只读 | 对详情页长图 OCR 分段文本执行合规预检并定位违规切片。 |
| `ad_explain_rule` | R0 只读 | 查询特定规则 ID 的法条出处、执法口径与合规整改示例。 |
| `ad_list_rulepacks` | R0 只读 | 列出全部已内置规则包（通用《广告法》、美妆护肤、食品保健、小红书/抖音等）的名称、规则数与生效版本。 |

## 典型用法

1. **查看规则包**：调用 `ad_list_rulepacks` 确认适用的行业与平台规则包版本。
2. **发布前文案排雷**：用 `ad_scan_text` 或 `ad_scan_image_ocr` 扫描新品推广文案或详情页 OCR 切片，自动应用客观语境豁免白名单（如“最高耐温 120℃”“第一代产品”）。
3. **法条核对与改写**：针对命中规则调用 `ad_explain_rule` 查看执法口径，按安全替换词完成定稿。

## 配置

本插件无需额外配置项，安装启用后即可直接调用全部 4 个只读工具。

## 安全与隐私

- **网络外发策略**：`Plugin Local-Only` / `Egress: Unknown (Host-Managed)`。全部法规词库匹配与语境豁免均在本机离线执行，未发布营销物料不上传第三方服务。
- **合规边界**：预检结果用于发布前高效排雷，不构成正式法律意见；医疗器械、处方药、金融理财、保健食品等高风险类目正式投放前仍须经专业法务审核。

## 更多文档与许可

- 中文市场说明：[docs/MARKET-zh.md](docs/MARKET-zh.md)
- 英文市场说明：[docs/MARKET-en.md](docs/MARKET-en.md)
- 实拍截图分镜计划：[docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- 开源协议：Apache-2.0（详见 [LICENSE](LICENSE)）
