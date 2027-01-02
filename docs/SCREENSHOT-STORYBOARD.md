# dsh-ad-lint 实拍截图分镜脚本（Screenshot Storyboard）

> **当前状态**：本插件为纯工具型插件（无独立 Web UI），11 语 README 暂不嵌入占位 `<img>`；待后续在本地 DSH 桌面端完成 `1440×900` 实拍截图后再回填。
> **建议落盘目录**：`C:\dshcap\dsh-ad-lint\`

## 计划分镜（1440×900 PNG，脱敏演示数据）

| 序号 | 目标文件名 | 场景主题 | 展示要素 | 脱敏要求 |
| --- | --- | --- | --- | --- |
| 1 | `01-scan-copy.png` | 营销文案三级合规预检 | 调用 `ad_scan_text` 扫描虚构新品推广文案，展示 `prohibited` / `proof_required` / `platform_throttle` 分级命中与安全替换词 | 使用虚构品牌与示例文案，不含真实未发布物料 |
| 2 | `02-ocr-and-explain.png` | 详情页 OCR 扫描与法条释义 | 展示 `ad_scan_image_ocr` 定位违规切片，并联动 `ad_explain_rule` 输出法条出处与整改建议 | 使用脱敏示例 OCR 分段文本 |
| 3 | `03-rulepacks.png` | 行业与平台规则包清单 | 调用 `ad_list_rulepacks` 展示通用《广告法》、美妆护肤、食品保健及平台规则包版本与规则数 | 确保界面无个人路径或令牌信息 |

## 实拍验收清单

1. 分辨率统一 `1440×900`，PNG 无裁切、无系统弹窗遮挡。
2. 确认所有演示文案均已脱敏后，再移入 `docs/screenshots/` 并同步更新 11 语 README。
