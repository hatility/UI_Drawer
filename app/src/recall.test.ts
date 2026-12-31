import { expect, test } from 'vitest'
import { byId } from './data'
import { getPrefs, noteOpen, quizResult, setPrefs } from './prefs'
import { addDays, answerReview, askable, choicesOf, daysTo, noteSeen, pickFive, startReview, whyOf } from './recall'

test('오늘 복습: 틀린 것 → 물어볼 날이 된 것 → 전에 연 것 → 꼭 아는 카드 순서로 늘 다섯 장', () => {
  const p = getPrefs()
  expect(pickFive(p)).toHaveLength(5) // 처음 온 사람도
  const got = pickFive({ ...p, quiz: { ...p.quiz, wrong: ['없는카드', 'modal'] }, due: { toast: ['2026-01-02', 7], tabs: ['2026-01-01', 7], drawer: ['2099-01-01', 7] }, opens: { popover: 2 } }, '2026-01-05')
  expect(got.slice(0, 4)).toEqual(['modal', 'tabs', 'toast', 'popover'])
  expect(got).toHaveLength(5)
  expect(got).not.toContain('drawer')
})
test('오늘 복습: 맞히면 7일, 21일, 60일로 늘고 틀리면 내일', () => {
  const D = '2026-12-31'
  setPrefs(() => ({ due: {}, quiz: { streak: 0, best: 0, wrong: ['modal'] } }))
  startReview(D)
  const id = getPrefs().review.ids[0]
  expect(id).toBe('modal')
  const next = (right: boolean) => { answerReview(id, right, D); return getPrefs().due[id][0] }
  expect([next(true), next(true), next(true), next(false), next(true)]).toEqual(['2027-01-07', '2027-01-21', '2027-03-01', '2027-01-01', '2027-01-07'])
  startReview(D)
  expect(getPrefs().review.ok).toHaveLength(5) // 같은 날 다시 들어와도 이어져요
  startReview('2027-01-01')
  expect(getPrefs().review.ok).toEqual([])
})
test('오늘 복습: 보기는 늘 서로 다른 넷이고 답이 들어 있고, 다시 불러도 그대로예요', () => {
  for (const id of [...byId.keys()].filter(askable)) { const c = choicesOf(id, '2026-12-31').map((e) => e.ko); expect(new Set(c).size, id).toBe(4); expect(c).toContain(byId.get(id)!.ko); expect(choicesOf(id, '2026-12-31').map((e) => e.ko)).toEqual(c) }
})
test('복습 날짜: 연 카드는 일주일 뒤, 까닭도 맞게 적어요', () => {
  setPrefs(() => ({ due: {}, quiz: { streak: 0, best: 0, wrong: [] } }))
  noteOpen('toast'); noteSeen('toast')
  expect(daysTo(getPrefs().due.toast[0])).toBe(7)
  expect(whyOf('toast', getPrefs())[0]).toBe('오늘 본 카드예요')
  setPrefs((p) => ({ due: { ...p.due, toast: [addDays(p.due.toast[0], -12), 7] } }))
  expect(whyOf('toast', getPrefs())[0]).toBe('12일 전에 봤어요')
  quizResult('toast', false)
  expect(whyOf('toast', getPrefs())[0]).toBe('지난번에 틀렸어요')
})
