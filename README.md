# dsh-ad-lint

[![npm version](https://img.shields.io/npm/v/dsh-ad-lint?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-ad-lint)
[![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE)
[![dshfind downloads](https://dshfind.com/api/badge/PerryLink/dsh-ad-lint?metric=downloads)](https://dshfind.com/plugins/PerryLink/dsh-ad-lint?ref=badge)

简体中文 | [English](README-en.md)

**面向 DeepSeek Harness 的《广告法》与国内主流平台内容合规确定性预检插件：按“绝对违法词 / 需附资质证明 / 平台限流词”三级定级扫描文案与长图 OCR 文本，带语境豁免白名单与安全替换建议。**

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0`（已适配 `0.4.1-alpha.1` PTC 默认模式） · Node `^24.22.3 || >=26.13.1` · Apache-2.0 · Zero native deps
<!-- /automd:compat -->

> **双轴隐私边界**：轴1 执行隔离：`Plugin Local-Only`（全部法规词库匹配、语境豁免与修订建议均在本机离线运行，未发布营销物料不外泄）；轴2 端到端数据边界：`Egress: Unknown (Host-Managed)`（命中条款与改写建议会进入宿主 LLM 上下文，取决于宿主机模型端点）。

## 简介

`dsh-ad-lint`（Cordis 行 ID `perrylink-ad-lint`）面向品牌市场、电商运营、MCN 机构与投流团队。在广告投放、小红书/抖音笔记发布或商品详情页上线前，用确定性规则引擎精准拦截《广告法》绝对化用语、医疗功效越界宣传及平台限流敏感词，提供带法条出处与安全替换词的修订对照表，避免动辄数万元的行政处罚或账号限流。

## 快速上手

1. 在 DSH 工作区安装插件：

```bash
dsh plugin --profile <name> add dsh-ad-lint
```

2. 确认 profile 中已挂载 `perrylink-ad-lint`：

```powershell
dsh --profile <name> --dump-config | Select-String 'perrylink-ad-lint'
```

### 装完后第一句试试

> 用小红书和《广告法》通用规则包扫描这段新品推广文案，按高危违法词、需资质证明词、平台限流词分级标出位置，并给出安全替换词和法条依据。

卸载请执行 `dsh plugin --profile <name> remove dsh-ad-lint`。


### 从 DSH Desktop 市场安装

所有 PerryLink 插件均可在 DSH Desktop 内置市场中浏览：**市场 → 来源 → 添加来源 → 粘贴** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 选中**。安装仍需通过市场的 npm 身份校验与你的确认。

## 核心能力

- **三层风险定级**：明确区分 **绝对违法词（`prohibited`）**、**需附资质/数据证明词（`proof_required`）** 与 **平台限流词（`platform_throttle`）**，避免一刀切误伤正常营销表达。
- **语境豁免白名单**：自动识别合理客观语境（如“最高耐温 120℃”“第一代产品”等），显著压低传统正则词表的误报率。
- **版本化行业与平台规则包**：内置通用《广告法》、美妆护肤、食品保健、小红书/抖音平台规则包，每条规则附 `effectiveFrom` 与法规依据。
- **详情页长图 OCR 文本联动**：支持直接对详情页切片 OCR 结果做位置回溯扫描，补齐纯文字检查盲区。

## 工作原理

`ad_list_rulepacks` 展示可用规则包及版本；`ad_scan_text` 与 `ad_scan_image_ocr` 在确定性多模式匹配引擎上执行扫描并应用语境豁免过滤，输出命中片段、行号/切片位置与安全替换词；`ad_explain_rule` 返回对应法条原文摘要与合规整改要点。

## 命令、工具与界面

插件注册 4 个核心工具，无独立 Web UI：

| 工具名 | 权限/风险 | 用途 |
| --- | --- | --- |
| `ad_scan_text` | R0（只读） | 按指定规则包扫描纯文本/Markdown 文案，输出分级命中与安全替换建议 |
| `ad_scan_image_ocr` | R0（只读） | 对详情页长图 OCR 分段文本执行合规预检并定位违规切片 |
| `ad_explain_rule` | R0（只读） | 查询特定规则 ID 的法条出处、执法口径与整改示例 |
| `ad_list_rulepacks` | R0（只读） | 列出全部已内置规则包名称、适用场景、规则数量与生效版本 |

## 配置

```yaml
- insert:
    - id: perrylink-ad-lint
      name: 'dsh-ad-lint'
```

## 安全边界、权限与已知限制

- **非正式法律意见**：预检结果用于发布前高效排雷，高风险类目（医疗器械、处方药、金融理财、保健食品）正式投放前仍须经专业法务审核。
- **纯本地离线**：全部工具均为 R0 只读，不上传未发布新品文案与详情页素材。
- **图片识别前置**：`ad_scan_image_ocr` 接收 OCR 提取后的分段文本，纯图片文件可先经 `dsh-ingest` 完成本地 OCR。

## 兼容性

- **DeepSeek Harness**：`>=0.4.0-rc.1 <0.5.0-0`（已适配 `0.4.1-alpha.1` PTC 默认模式）
- **Node.js**：`^24.22.3 || >=26.13.1`
- **Peer Dependencies**：`@deepseek-ai/dsh-tools >=0.4.0-rc.1 <0.5.0-0`、`@deepseek-ai/cordis >=4.0.5 <5.0.0`

## FAQ

- **为什么“第一季度销量”不会被误报成绝对化用语？**
  引擎内置语境豁免规则，能够区分序数/时间/客观物理参数与主观绝对化吹嘘。
- **能否同时叠加《广告法》通用包和小红书平台包？**
  可以。`ad_scan_text` 支持传入多个规则包 ID 联合扫描。
- **需要联网更新词库吗？**
  不需要，全部规则包随插件离线内置并带明确版本号。

## 生态与互操作

可与 `dsh-sku-prep`（商品上架前标题/主图联检）、`dsh-ingest`（详情页长图本地 OCR）及 `dsh-rulepacks` 协同使用。

## 开发与许可证

```bash
pnpm install
pnpm run check
```

基于 Apache-2.0 许可证发布。

<!-- automd:footer -->
© PerryLink · Apache-2.0 · `dsh-ad-lint`
<!-- /automd:footer -->
