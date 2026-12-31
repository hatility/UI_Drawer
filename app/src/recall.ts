// 오늘 복습: 하루 다섯 장을 다시 물어봐요. 틀린 카드 → 물어볼 날이 된 카드 → 전에 연 카드 → 꼭 아는 카드 순서로 골라요.
import { DRAWERS, ENTRIES, byId, type Entry } from './data'
import { BASIC } from './lore'
import { getPrefs, quizResult, setPrefs, today, type Prefs } from './prefs'

const PARTS = new Set<string>(DRAWERS.filter((d) => d.group === 'part').map((d) => d.id))
// 자동으로 그린 그림(pic)은 글자에 답이 적힌 것이 있어서 손으로 그린 카드만 물어봐요
const ASKABLE = ENTRIES.filter((e) => !e.pic && PARTS.has(e.drawer))
const OK = new Set(ASKABLE.map((e) => e.id))
export const askable = (id: string) => OK.has(id)

const num = (day: string) => { const [y, m, d] = day.split('-').map(Number); return Date.UTC(y, m - 1, d) / 864e5 }
export const daysTo = (day: string, from = today()) => num(day) - num(from)
export const addDays = (day: string, n: number) => new Date((num(day) + n) * 864e5).toISOString().slice(0, 10)

/** 카드를 처음 열면 일주일 뒤에 물어볼 카드로 적어 둬요 */
export const noteSeen = (id: string) => { if (askable(id) && !getPrefs().due[id]) setPrefs((p) => ({ due: { ...p.due, [id]: [addDays(today(), 7), 7] } })) }

/** 오늘 물어볼 다섯 장 */
export function pickFive(p: Prefs, day = today()): string[] {
  const due = Object.entries(p.due).sort((a, b) => a[1][0].localeCompare(b[1][0]))
  const all = [...p.quiz.wrong, ...due.filter(([, [d]]) => d <= day).map(([id]) => id), ...Object.keys(p.opens).filter((id) => !p.due[id]), ...BASIC.filter((id) => !p.due[id]), ...due.map(([id]) => id), ...BASIC, ...OK]
  return [...new Set(all.filter(askable))].slice(0, 5)
}
/** 왜 이 카드를 물어보는지 */
export function whyOf(id: string, p: Prefs): [string, string] {
  if (p.quiz.wrong.includes(id)) return ['지난번에 틀렸어요', 'You missed this last time']
  const d = p.due[id]
  if (!d) return p.opens[id] ? ['전에 열어 본 카드예요', 'You opened this before'] : ['처음 물어보는 카드예요', 'New for you']
  const ago = d[1] - daysTo(d[0])
  return ago > 0 ? [`${ago}일 전에 봤어요`, `Seen ${ago} days ago`] : ['오늘 본 카드예요', 'Seen today']
}
/** 보기 넷: 헷갈리는 친구, 그 친구의 친구를 먼저, 모자라면 같은 서랍에서. 순서는 카드와 날짜로 정해서 다시 들어와도 그대로예요 */
export function choicesOf(id: string, day: string): Entry[] {
  let seed = [...id + day].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7)
  const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32
  const mix = <T,>(l: T[]) => l.map((x) => [rnd(), x] as const).sort((a, b) => a[0] - b[0]).map(([, x]) => x)
  const e = byId.get(id)!
  const vs = (x: string) => (byId.get(x)?.vs ?? []).map((v) => v.id), near = vs(id)
  const others = [...near, ...near.flatMap(vs).filter(askable), ...mix(ASKABLE.filter((x) => x.drawer === e.drawer).map((x) => x.id))].filter((x) => x !== id && byId.has(x))
  return mix([id, ...[...new Set(others)].slice(0, 3)]).map((x) => byId.get(x)!)
}
export const startReview = (day = today()) => { if (getPrefs().review.day !== day) setPrefs((p) => ({ review: { day, ids: pickFive(p, day), ok: [] } })) }
/** 맞히면 7일 → 21일 → 60일 뒤, 틀리면 내일 다시 물어봐요 */
export function answerReview(id: string, right: boolean, day = today()) {
  quizResult(id, right)
  setPrefs((p) => { const was = p.due[id]?.[1] ?? 0, gap = !right ? 1 : was < 7 || !p.review.ids.includes(id) ? 7 : was < 21 ? 21 : 60; return { due: { ...p.due, [id]: [addDays(day, gap), gap] }, review: { ...p.review, ok: [...p.review.ok, right] } } })
}
/** 오늘 몇 장 풀었나 (다 풀면 5) */
export const reviewed = (p: Prefs) => (p.review.day === today() ? p.review.ok.length : 0)
