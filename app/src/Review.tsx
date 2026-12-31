// 오늘 복습 화면 (PC · /m 같이 써요): 그림을 보고 네 이름 중에 골라요
import { useEffect, useMemo, useRef, useState } from 'react'
import { Check, X } from 'lucide-react'
import { byId, type Entry } from './data'
import { DESC_EN, useTx } from './i18n'
import { Preview } from './Preview'
import { getPrefs, today, usePrefs } from './prefs'
import { answerReview, choicesOf, daysTo, startReview, whyOf } from './recall'
import './review.css'

export function Review({ onOpen }: { onOpen: (id: string) => void }) {
  const tx = useTx(), p = usePrefs(), [day] = useState(today), [at, pick] = useState<string | null>(null), head = useRef<HTMLHeadingElement>(null)
  useEffect(() => startReview(day), [day])
  const { ids, ok } = p.review.day === day ? p.review : { ids: [], ok: [] }
  const i = at ? ok.length - 1 : ok.length, id = ids[i]
  // 고르고 나면 ‘틀린 카드’ 목록이 바뀌니 물어볼 때의 까닭을 그대로 들고 있어요
  const why = useMemo(() => (id ? whyOf(id, getPrefs()) : null), [id])
  const name = (e: Entry) => tx(e.ko, e.en), desc = (e: Entry) => tx(e.desc, DESC_EN[e.id] ?? e.desc)
  if (!ids.length) return null

  if (!id) return (
    <div className="rv rv-end">
      <h1 ref={head} tabIndex={-1}>{tx(`오늘 복습 끝! 다섯 장 중 ${ok.filter(Boolean).length}장을 맞혔어요.`, `Done for today. ${ok.filter(Boolean).length} of 5 correct.`)}</h1>
      <p>{tx('틀린 카드는 내일, 맞힌 카드는 더 나중에 다시 물어볼게요.', 'Missed cards come back tomorrow, the rest later.')}</p>
      <ul>{ids.map((x, k) => { const e = byId.get(x); if (!e) return null; const n = daysTo(p.due[x]?.[0] ?? day, day); return (
        <li key={x}><button onClick={() => onOpen(x)}><span className="rv-thumb"><Preview id={x} /></span><span><b>{name(e)}</b><small>{desc(e)}</small></span>
          <em className={ok[k] ? 'ok' : 'no'}>{ok[k] ? <Check size={16} aria-label={tx('맞음', 'Correct')} /> : <X size={16} aria-label={tx('틀림', 'Missed')} />}{n <= 1 ? tx('내일', 'Tomorrow') : tx(`${n}일 뒤`, `In ${n} days`)}</em></button></li>) })}</ul>
    </div>
  )
  const e = byId.get(id)!
  return (
    <div className="rv">
      <h1 ref={head} tabIndex={-1}>{tx('오늘 복습', 'Daily review')}</h1>
      <header><h2>{tx('이 UI의 이름은 무엇일까요?', 'What is this called?')}</h2><ol aria-label={tx(`다섯 장 중 ${i + 1}번째`, `${i + 1} of 5`)}>{ids.map((x, k) => <li key={x} className={k < ok.length ? (ok[k] ? 'ok' : 'no') : k === i ? 'now' : ''} />)}</ol></header>
      <div className="rv-pic"><Preview key={id} id={id} size="large" /></div>
      <div className="rv-side">
        <p className="rv-why">{why && tx(...why)}</p>
        <div className="rv-opts">{choicesOf(id, day).map((x) => (
          <button key={x.id} disabled={!!at} className={at ? (x.id === id ? 'ok' : x.id === at ? 'no' : '') : ''} onClick={() => { pick(x.id); answerReview(id, x.id === id, day) }}>{name(x)}{at && (x.id === id ? <Check size={18} aria-hidden="true" /> : x.id === at && <X size={18} aria-hidden="true" />)}</button>))}</div>
        <div role="status">{at && <p className="rv-tell"><b>{at === id ? tx('맞았어요.', 'Correct.') : tx(`아쉬워요. 정답은 ‘${e.ko}’예요.`, `It is ${e.en}.`)}</b> {desc(e)}</p>}</div>
        {at && <button className="rv-next" autoFocus onClick={() => { pick(null); requestAnimationFrame(() => head.current?.focus()) }}>{ok.length < ids.length ? tx('다음 카드', 'Next card') : tx('결과 보기', 'See result')}</button>}
      </div>
    </div>
  )
}
