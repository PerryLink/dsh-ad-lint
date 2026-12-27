export type RiskTier = 'ABSOLUTE_ILLEGAL' | 'REQUIRES_PROOF' | 'PLATFORM_THROTTLE'

export interface AdRule {
  ruleId: string
  term: string
  tier: RiskTier
  citation: string
  suggestion: string
  exemptions?: RegExp[]
}

export interface RulepackInfo {
  packId: string
  name: string
  effectiveFrom: string
  ruleCount: number
}

export const AD_RULEPACKS: Record<string, { info: RulepackInfo; rules: AdRule[] }> = {
  cn_ad_law: {
    info: { packId: 'cn_ad_law', name: '《中华人民共和国广告法》核心极限词与医疗宣称规则包', effectiveFrom: '2021-04-29', ruleCount: 8 },
    rules: [
      { ruleId: 'AD-001', term: '国家级', tier: 'ABSOLUTE_ILLEGAL', citation: '《广告法》第九条第（三）项', suggestion: '删去或改为具体行业标准编号' },
      { ruleId: 'AD-002', term: '最高级', tier: 'ABSOLUTE_ILLEGAL', citation: '《广告法》第九条第（三）项', suggestion: '改为“旗舰款/高配版”' },
      { ruleId: 'AD-003', term: '最佳', tier: 'ABSOLUTE_ILLEGAL', citation: '《广告法》第九条第（三）项', suggestion: '改为“优选/推荐”', exemptions: [/最佳赏味期|最佳食用期/] },
      { ruleId: 'AD-004', term: '全网最低', tier: 'ABSOLUTE_ILLEGAL', citation: '《广告法》第九条、第二十八条', suggestion: '改为“本店活动价/限时特惠”' },
      { ruleId: 'AD-005', term: '根治', tier: 'ABSOLUTE_ILLEGAL', citation: '《广告法》第十七条（非医疗用语禁止）', suggestion: '删去疗效宣称，改为“温和舒缓/日常护理”' },
      { ruleId: 'AD-006', term: '包治百病', tier: 'ABSOLUTE_ILLEGAL', citation: '《广告法》第十六条、第十七条', suggestion: '彻底删除医疗功效承诺' },
      { ruleId: 'AD-007', term: '第一', tier: 'REQUIRES_PROOF', citation: '《广告法》第九条、第十一条（需附权威统计出处与时间范围）', suggestion: '标注具体第三方统计口径与周期，或改为“人气热销”', exemptions: [/第一代|第一次|第一步|第一层|第一章/] },
      { ruleId: 'AD-008', term: '唯一', tier: 'REQUIRES_PROOF', citation: '《广告法》第十一条（需客观可核验依据）', suggestion: '改为“专属/特色”', exemptions: [/唯一标识|唯一编码/] },
    ],
  },
  cn_platform_feed: {
    info: { packId: 'cn_platform_feed', name: '抖音/小红书/微信视频号内容限流词规则包', effectiveFrom: '2026-01-01', ruleCount: 4 },
    rules: [
      { ruleId: 'PF-001', term: '加微信', tier: 'PLATFORM_THROTTLE', citation: '平台站外导流限流规则', suggestion: '引导站内私信或官方组件' },
      { ruleId: 'PF-002', term: '私信领', tier: 'PLATFORM_THROTTLE', citation: '平台诱导互动限流规则', suggestion: '改为“点击下方详情了解”' },
      { ruleId: 'PF-003', term: '100%有效', tier: 'ABSOLUTE_ILLEGAL', citation: '《广告法》第二十八条虚假承诺', suggestion: '改为“实测体验反馈良好（因人而异）”' },
      { ruleId: 'PF-004', term: '零风险', tier: 'ABSOLUTE_ILLEGAL', citation: '《广告法》第二十五条投资/效果承诺', suggestion: '改为“提供标准售后保障”' },
    ],
  },
}

export interface AdFinding {
  ruleId: string
  term: string
  tier: RiskTier
  index: number
  snippet: string
  citation: string
  suggestion: string
}

export function scanAdText(text: string, packIds: string[] = ['cn_ad_law', 'cn_platform_feed']): {
  clean: boolean
  findings: AdFinding[]
  countsByTier: Record<RiskTier, number>
} {
  const rules = packIds.flatMap((id) => AD_RULEPACKS[id]?.rules ?? [])
  const findings: AdFinding[] = []

  for (const rule of rules) {
    let pos = 0
    while (pos < text.length) {
      const idx = text.indexOf(rule.term, pos)
      if (idx < 0) break
      const start = Math.max(0, idx - 12)
      const end = Math.min(text.length, idx + rule.term.length + 12)
      const snippet = text.slice(start, end)
      const exempted = rule.exemptions?.some((re) => re.test(snippet)) ?? false
      if (!exempted) {
        findings.push({
          ruleId: rule.ruleId,
          term: rule.term,
          tier: rule.tier,
          index: idx,
          snippet,
          citation: rule.citation,
          suggestion: rule.suggestion,
        })
      }
      pos = idx + rule.term.length
    }
  }

  findings.sort((a, b) => a.index - b.index)
  const countsByTier: Record<RiskTier, number> = {
    ABSOLUTE_ILLEGAL: findings.filter((f) => f.tier === 'ABSOLUTE_ILLEGAL').length,
    REQUIRES_PROOF: findings.filter((f) => f.tier === 'REQUIRES_PROOF').length,
    PLATFORM_THROTTLE: findings.filter((f) => f.tier === 'PLATFORM_THROTTLE').length,
  }
  return { clean: findings.length === 0, findings, countsByTier }
}

export function explainAdRule(ruleIdOrTerm: string): AdRule | undefined {
  const q = ruleIdOrTerm.trim().toLowerCase()
  for (const pack of Object.values(AD_RULEPACKS)) {
    const hit = pack.rules.find((r) => r.ruleId.toLowerCase() === q || r.term.toLowerCase() === q)
    if (hit) return hit
  }
  return undefined
}
