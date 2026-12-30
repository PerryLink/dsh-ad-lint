import { defineTool } from '@deepseek-ai/dsh-tools'
import { AD_RULEPACKS, explainAdRule, scanAdText } from '../core/engine.js'

function text(value: string): { type: 'text'; text: string }[] {
  return [{ type: 'text', text: value }]
}

export function createTools() {
  const adScanText = defineTool({
    name: 'ad_scan_text',
    description: 'Deterministically scan marketing copy against versioned Chinese Advertising Law and platform throttling rulepacks with context exemptions and safe replacements.',
    parameters: {
      copy_text: { type: 'string', required: true, description: 'Marketing copy text or Markdown' },
      pack_ids: { type: 'array', items: { type: 'string' }, description: 'Rulepack IDs (default ["cn_ad_law","cn_platform_feed"])' },
    },
    output: {
      schema: {
        type: 'object',
        additionalProperties: false,
        properties: {
          clean: { type: 'boolean', required: true },
          finding_count: { type: 'number', required: true },
          findings: { type: 'array', items: { type: 'string' }, required: true },
        },
      },
      render: (_args, value) => text(value.clean ? 'PASS: no ad-law or throttle hits.' : `Found ${value.finding_count} risk(s):\n${value.findings.join('\n')}`),
    },
    isConcurrencySafe: () => true,
    async execute(args) {
      const res = scanAdText(args.copy_text, args.pack_ids)
      return {
        clean: res.clean,
        finding_count: res.findings.length,
        findings: res.findings.slice(0, 25).map((f) => `[${f.tier}:${f.ruleId}] "${f.term}" in "...${f.snippet}..." -> ${f.suggestion} (${f.citation})`),
      }
    },
  })

  const adScanImageOcr = defineTool({
    name: 'ad_scan_image_ocr',
    description: 'Scan OCR-extracted text slices from long e-commerce detail images (pass pre-extracted text from dsh-ingest or OCR pipeline).',
    parameters: {
      ocr_slices: { type: 'array', items: { type: 'string' }, required: true, description: 'Ordered text slices extracted from image tiles' },
      pack_ids: { type: 'array', items: { type: 'string' }, description: 'Optional rulepack IDs' },
    },
    output: {
      schema: {
        type: 'object',
        additionalProperties: false,
        properties: {
          clean: { type: 'boolean', required: true },
          slice_count: { type: 'number', required: true },
          findings: { type: 'array', items: { type: 'string' }, required: true },
        },
      },
      render: (_args, value) => text(`Scanned ${value.slice_count} image slice(s): ${value.findings.length} finding(s).\n${value.findings.join('\n')}`),
    },
    isConcurrencySafe: () => true,
    async execute(args) {
      const all: string[] = []
      args.ocr_slices.forEach((slice: string, idx: number) => {
        const res = scanAdText(slice, args.pack_ids)
        for (const f of res.findings) all.push(`Slice #${idx + 1} [${f.tier}:${f.ruleId}] "${f.term}" -> ${f.suggestion}`)
      })
      return { clean: all.length === 0, slice_count: args.ocr_slices.length, findings: all.slice(0, 25) }
    },
  })

  const adExplainRule = defineTool({
    name: 'ad_explain_rule',
    description: 'Return legal citation, risk tier, and compliant replacement guidance for a rule ID or keyword.',
    parameters: { query: { type: 'string', required: true, description: 'Rule ID (e.g. AD-001) or keyword' } },
    output: {
      schema: { type: 'object', additionalProperties: false, properties: { found: { type: 'boolean', required: true }, detail: { type: 'string', required: true } } },
      render: (_args, value) => text(value.detail),
    },
    isConcurrencySafe: () => true,
    async execute(args) {
      const rule = explainAdRule(args.query)
      if (!rule) return { found: false, detail: `No rule matched "${args.query}".` }
      return { found: true, detail: `${rule.ruleId} [${rule.tier}] "${rule.term}" | 依据：${rule.citation} | 建议：${rule.suggestion}` }
    },
  })

  const adListRulepacks = defineTool({
    name: 'ad_list_rulepacks',
    description: 'List installed versioned ad-compliance rulepacks with effectiveFrom dates.',
    parameters: {},
    output: {
      schema: { type: 'object', additionalProperties: false, properties: { packs: { type: 'array', items: { type: 'string' }, required: true } } },
      render: (_args, value) => text(value.packs.join('\n')),
    },
    isConcurrencySafe: () => true,
    async execute() {
      return { packs: Object.values(AD_RULEPACKS).map((p) => `${p.info.packId}: ${p.info.name} (effectiveFrom ${p.info.effectiveFrom}, ${p.info.ruleCount} rules)`) }
    },
  })

  return [adScanText, adScanImageOcr, adExplainRule, adListRulepacks]
}
