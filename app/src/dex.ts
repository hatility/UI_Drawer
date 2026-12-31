import { useSyncExternalStore } from 'react'
import { byId } from './data'

// ─── 내 서랍: 열어 보거나 체험관에서 본 UI 이름을 모아요 (이 브라우저에만 저장) ───
const DEX_KEY = 'ui-drawer-dex'
let dex: Set<string> = (() => { try { return new Set<string>(JSON.parse(localStorage.getItem(DEX_KEY) || '[]')) } catch { return new Set<string>() } })()
const subs = new Set<() => void>()
export const getDex = () => dex
export function setDex(next: Set<string>) {
  dex = next
  try { localStorage.setItem(DEX_KEY, JSON.stringify([...dex])) } catch { /* 저장이 막힌 브라우저면 이번 방문 동안만 */ }
  subs.forEach((f) => f())
}
const add = (id: string) => { if (!dex.has(id) && byId.has(id)) setDex(new Set(dex).add(id)) }
export const useDex = () => [useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f) }, getDex), add] as const
