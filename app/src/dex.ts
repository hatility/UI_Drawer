import { useCallback, useState } from 'react'
import { byId } from './data'

// ─── 내 서랍: 열어 보거나 체험관에서 본 UI 이름을 모아요 (이 브라우저에만 저장) ───
const DEX_KEY = 'ui-drawer-dex'
export function useDex() {
  const [dex, setDex] = useState<Set<string>>(() => {
    try { return new Set(JSON.parse(localStorage.getItem(DEX_KEY) || '[]')) } catch { return new Set() }
  })
  const add = useCallback((id: string) => setDex((d) => {
    if (d.has(id) || !byId.has(id)) return d
    const n = new Set(d).add(id)
    try { localStorage.setItem(DEX_KEY, JSON.stringify([...n])) } catch { /* 저장이 막힌 브라우저면 이번 방문 동안만 */ }
    return n
  }), [])
  return [dex, add] as const
}
