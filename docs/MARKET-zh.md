# Ad Lint 市场说明（中文）

## 一句话定位

`dsh-ad-lint`（Cordis ID：`perrylink-ad-lint`）是面向 **DeepSeek Harness（DSH 0.4.x）** 的《广告法》与国内主流平台内容合规确定性预检插件，面向品牌市场、电商运营、MCN 机构与投流团队，在广告投放、小红书/抖音笔记发布与商品详情页上线前快速排雷。

## 核心能力

- **三层风险定级**：明确区分 **绝对违法词（`prohibited`）**、**需附资质/数据证明词（`proof_required`）** 与 **平台限流词（`platform_throttle`）**，避免一刀切误伤正常营销表达。
- **语境豁免白名单**：基于 DFA/Aho-Corasick 确定性匹配与语境豁免规则，自动放行客观技术参数（如“最高耐温 120℃”“第一代产品”），大幅降低误报。
- **版本化行业与平台规则包（`ad_list_rulepacks`）**：内置通用《广告法》、美妆护肤、食品保健、小红书/抖音平台规则包，每条规则附 `effectiveFrom` 与法条依据。
- **纯文本与详情页长图 OCR 扫描（`ad_scan_text` / `ad_scan_image_ocr`）**：同时支持 Markdown/纯文本与详情页切片 OCR 文本位置回溯扫描，可与 `dsh-ingest` 串联完成本地 OCR 前置处理。
- **法条溯源与整改建议（`ad_explain_rule`）**：按规则 ID 返回法条摘要、执法口径与安全替换示例。

## 为什么选择它

- **全部 R0 只读、纯本地离线**：`Plugin Local-Only` / `Egress: Unknown (Host-Managed)`，未发布新品文案与营销素材不上传第三方服务，零原生依赖。
- **合规免责清晰**：预检结果用于发布前高效排雷，不构成正式法律意见；医疗器械、处方药、金融理财、保健食品等高风险类目投放前仍需专业法务审核。

## 安装与配置

```bash
dsh plugin --profile <name> add dsh-ad-lint
```

无需插件级配置键，安装后即可调用全部 4 个 R0 只读工具。

## 兼容性与许可

- **DSH 版本**：`>=0.4.0-rc.1 <0.5.0-0`（已适配 `0.4.1-alpha.1` 默认 PTC 模式）
- **Node.js 版本**：`^24.22.3 || >=26.13.1`
- **开源协议**：Apache-2.0（详见 [LICENSE](../LICENSE)）
