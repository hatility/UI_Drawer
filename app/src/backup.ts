// 기록 파일: 이 브라우저에 있는 기록과 설정을 한 파일로 내려받고 다시 넣어요.
// 파일은 누구나 고칠 수 있으니 하나하나 확인하고, 모르는 값은 버려요. 파일에 없는 항목은 지금 것을 그대로 둬요.
import { byId } from './data'
import { getDex, setDex } from './dex'
import { getPrefs, setPrefs, type Prefs } from './prefs'
import { askable } from './recall'
import { TECHS } from './prompt'

const VIBE = 'ui-drawer-vibe', MISSION = 'ui-drawer-mission-best'
const read = (k: string) => { try { return localStorage.getItem(k) } catch { return null } }
const write = (k: string, v: string | null) => { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v) } catch { /* 이번만 */ } }

const DAY = /^\d{4}-\d\d-\d\d$/
type Obj = Record<string, unknown>
const parse = (s: string | null) => { try { return obj(JSON.parse(s ?? '')) } catch { return undefined } }
const obj = (x: unknown): Obj | undefined => (x && typeof x === 'object' && !Array.isArray(x) ? (x as Obj) : undefined)
const strs = (x: unknown, max: number, ok = (s: string) => s.length > 0 && s.length <= 100) => (Array.isArray(x) ? [...new Set(x.filter((s): s is string => typeof s === 'string' && ok(s)))].slice(0, max) : undefined)
const ids = (x: unknown, max = byId.size) => strs(x, max, (s) => byId.has(s))
const num = (x: unknown) => (typeof x === 'number' && Number.isFinite(x) && x > 0 ? Math.floor(x) : 0)
const flag = (x: unknown) => (typeof x === 'boolean' ? x : undefined)
const map = <T,>(x: unknown, max: number, okKey: (k: string) => boolean, val: (v: unknown) => T | undefined) => { const o = obj(x); return o && (Object.fromEntries(Object.entries(o).filter(([k]) => okKey(k)).map(([k, v]) => [k, val(v)] as const).filter(([, v]) => v !== undefined).slice(0, max)) as Record<string, T>) }

/** 설정 항목마다 확인하는 법 (항목을 새로 만들면 여기도 적어야 타입이 맞아요) */
const CLEAN: { [K in keyof Prefs]: (x: unknown) => Prefs[K] | undefined } = {
  theme: (x) => (x === 'light' || x === 'dark' || x === 'auto' ? x : undefined),
  lang: (x) => (x === 'ko' || x === 'en' ? x : undefined),
  density: (x) => (x === 'cozy' || x === 'compact' ? x : undefined),
  folders: (x) => { const f = map(x, 100, (k) => k.length > 0 && k.length <= 40, (v) => ids(v)); return f && Object.keys(f).length ? f : undefined },
  compare: (x) => ids(x, 4),
  recent: (x) => ids(x, 12),
  audit: (x) => ids(x),
  misses: (x) => strs(x, 30),
  days: (x) => strs(x, 60, (s) => DAY.test(s)),
  quiz: (x) => { const o = obj(x); return o && { streak: num(o.streak), best: num(o.best), wrong: ids(o.wrong, 30) ?? [] } },
  week: (x) => { const o = obj(x); return o && { id: typeof o.id === 'string' && /^\d{4}-W\d\d$/.test(o.id) ? o.id : '', score: num(o.score), best: num(o.best) } },
  view: (x) => { const o = obj(x); return o && { big: o.big === true, contrast: o.contrast === true } },
  opens: (x) => map(x, 300, (k) => byId.has(k), (v) => num(v) || undefined),
  team: (x) => map(x, byId.size, (k) => byId.has(k), (v) => strs(v, 20)),
  due: (x) => map(x, byId.size, askable, (v) => (Array.isArray(v) && DAY.test(v[0]) && num(v[1]) ? [v[0], Math.min(num(v[1]), 60)] as [string, number] : undefined)),
  review: (x) => { const o = obj(x), l = ids(o?.ids, 5); return o && l?.length === 5 && l.every(askable) && typeof o.day === 'string' && DAY.test(o.day) && Array.isArray(o.ok) && o.ok.length <= 5 && o.ok.every((b) => typeof b === 'boolean') ? { day: o.day, ids: l, ok: o.ok as boolean[] } : undefined },
  rules: (x) => (Array.isArray(x) ? x.filter((r): r is [string, string] => Array.isArray(r) && r.length === 2 && typeof r[0] === 'string' && r[0].length > 0 && r[0].length <= 200 && byId.has(r[1])).slice(0, 30) : undefined),
  // 알림은 브라우저마다 따로 허락해야 해서, 여기서 허락한 적이 있을 때만 켜요
  notify: (x) => (x === true && (typeof Notification === 'undefined' || Notification.permission !== 'granted') ? undefined : flag(x)),
}

export function takeBackup(): string {
  const vibe = parse(read(VIBE)), mission = Number(read(MISSION))
  return JSON.stringify({ app: 'ui-drawer', dex: [...getDex()], ...getPrefs(), ...(vibe ? { vibe } : {}), ...(mission ? { mission } : {}) }, null, 1)
}

/** 넣으면 되돌리는 함수를, 우리 파일이 아니면 null 을 줘요 */
export function putBackup(json: string): (() => void) | null {
  const d = parse(json)
  if (d?.app !== 'ui-drawer') return null
  const was = { prefs: getPrefs(), dex: getDex(), vibe: read(VIBE), mission: read(MISSION) }
  const next = Object.fromEntries((Object.keys(CLEAN) as (keyof Prefs)[]).map((k) => [k, CLEAN[k](d[k])]).filter(([, v]) => v !== undefined)) as Partial<Prefs>
  setPrefs(() => next)
  const dex = ids(d.dex)
  if (dex) setDex(new Set(dex))
  const v = obj(d.vibe)
  if (v && TECHS.includes(v.tech as never) && (v.tone === 'detail' || v.tone === 'short')) write(VIBE, JSON.stringify({ tech: v.tech, tone: v.tone }))
  if (typeof d.mission === 'number' && d.mission > 0) write(MISSION, String(d.mission)) // 초 단위 기록이라 소수예요
  return () => { setPrefs(() => was.prefs); setDex(was.dex); write(VIBE, was.vibe); write(MISSION, was.mission) }
}
