import { expect, test } from 'vitest'
import { putBackup, takeBackup } from './backup'
import { getDex, setDex } from './dex'
import { getPrefs, setPrefs } from './prefs'

test('기록 파일: 내려받아 다시 넣으면 모두 그대로예요', () => {
  setDex(new Set(['toast', 'modal']))
  setPrefs(() => ({ theme: 'dark', folders: { 로그인: ['toast'] }, compare: ['toast', 'modal'], quiz: { streak: 2, best: 7, wrong: ['drawer'] }, view: { big: true, contrast: false }, misses: ['없는 말'], week: { id: '2026-W53', score: 3, best: 9 }, opens: { toast: 4 }, recent: ['toast'], density: 'compact', days: ['2026-12-31'], audit: ['toast'], rules: [['.toast', 'toast']], team: { toast: ['하단 알림'] } }))
  const file = takeBackup(), was = getPrefs()
  const undo0 = putBackup(JSON.stringify({ app: 'ui-drawer', dex: [], quiz: { best: 1 }, misses: [], team: {} }))
  expect(getDex().size).toBe(0)
  expect(getPrefs().quiz).toEqual({ streak: 0, best: 1, wrong: [] })
  expect(getPrefs().theme).toBe('dark') // 파일에 없는 항목은 그대로
  expect(putBackup(file)).toBeTypeOf('function')
  expect(getPrefs()).toEqual(was)
  expect([...getDex()]).toEqual(['toast', 'modal'])
  undo0!()
  expect(getPrefs()).toEqual(was)
})

test('기록 파일: 이상한 값은 버리고, 다른 파일은 넣지 않아요', () => {
  const was = getPrefs()
  for (const bad of ['', '{', '[]', 'null', '{}', '{"app":"other","dex":["toast"]}']) expect(putBackup(bad), bad).toBeNull()
  const undo = putBackup(JSON.stringify({ app: 'ui-drawer', dex: ['toast', '없는카드', 3], theme: 'red', lang: 5, folders: { 가: ['toast', '없음'], 나: 'x' }, compare: ['toast', 'modal', 'drawer', 'tabs', 'card'], quiz: 'x', opens: { toast: '많이', modal: 2, 없음: 3 }, days: ['어제', '2026-12-30'], rules: [['.a', 'toast'], ['.b', '없음'], 'x'], team: { toast: [1, '팝'] }, notify: true, week: { id: 'x', score: -3, best: null }, evil: 1 }))
  const p = getPrefs() as unknown as Record<string, unknown>
  expect([...getDex()]).toEqual(['toast'])
  expect(p).toMatchObject({ theme: was.theme, lang: was.lang, quiz: was.quiz, notify: was.notify, folders: { 가: ['toast'] }, opens: { modal: 2 }, days: ['2026-12-30'], rules: [['.a', 'toast']], team: { toast: ['팝'] }, week: { id: '', score: 0, best: 0 } })
  expect(p.compare).toHaveLength(4)
  expect('evil' in p).toBe(false)
  undo!()
  expect(getPrefs()).toEqual(was)
})
