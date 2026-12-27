import test from 'node:test'
import assert from 'node:assert/strict'
import { scanAdText } from '../lib/core/engine.js'

test('dsh-ad-lint: detects illegal/throttle terms while respecting context exemptions', () => {
  const res = scanAdText('本品最佳赏味期30天，第一代工艺，但绝不是全网最低或加微信领取。')
  assert.equal(res.clean, false)
  // 最佳赏味期 & 第一代 are exempted; 全网最低 & 加微信 are flagged
  assert.equal(res.findings.length, 2)
  assert.equal(res.countsByTier.ABSOLUTE_ILLEGAL, 1)
  assert.equal(res.countsByTier.PLATFORM_THROTTLE, 1)
})
