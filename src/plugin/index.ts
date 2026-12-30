import type { Context } from '@deepseek-ai/cordis'
import { createTools } from './tools.js'

export const name = 'dsh-ad-lint'
export const inject = ['tools']
export * from '../core/engine.js'

export async function apply(ctx: Context): Promise<void> {
  const fiber = (ctx as { fiber?: { isDisposed?: boolean; uid?: number | null; signal?: AbortSignal } }).fiber
  if (fiber?.isDisposed || fiber?.signal?.aborted || fiber?.uid === null) return
  const host = ctx as unknown as { tools?: { register: (t: unknown) => (() => void) | void }; effect?: (cb: () => (() => void) | void, label?: string) => void }
  const registerTools = () => {
    const disposers = createTools().map((t) => host.tools?.register(t))
    return () => { for (let i = disposers.length - 1; i >= 0; i -= 1) disposers[i]?.() }
  }
  if (typeof host.effect === 'function') host.effect(registerTools, 'dsh-ad-lint: tools')
  else registerTools()
}
