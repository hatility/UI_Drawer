// 서랍 하나의 카드를 한 줄에 하나씩 적는 도우미 (0.8.0 부터).
// [아이디, 이름, 영어, 별명, 모양으로 찾는 말, 설명, 이럴 때, 그림, 헷갈리는 친구] · 별명과 '이럴 때'는 | 로 나눠요
import type { DrawerId, Entry } from '../data'
import type { Pic } from '../pic'

export type Row = [id: string, ko: string, en: string, aliases: string, hint: string, desc: string, when: string, pic: Pic, vs?: Record<string, string>]

export const rows = (drawer: DrawerId, list: Row[]): Entry[] =>
  list.map(([id, ko, en, aliases, hint, desc, when, pic, vs]) => ({
    id, drawer, ko, en, hint, desc, when: when.split('|'), pic,
    ...(aliases && { aliases: aliases.split('|') }),
    ...(vs && { vs: Object.entries(vs).map(([to, diff]) => ({ id: to, diff })) }),
  }))
