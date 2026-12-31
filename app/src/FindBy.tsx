// 골라서 찾기 화면 (PC · /m 같이 써요): 작은 화면 그림에서 자리 하나만 고르고, 결과는 그림으로 훑어봐요
import { useState, type ReactNode } from 'react'
import { useTx } from './i18n'
import { Preview } from './Preview'
import { watchInView } from './inView'
import { ASK, groupsAt } from './pick'
import './findby.css'

const SPOTS = ASK[0].opts
const DRAW: Record<string, ReactNode> = {
  top: <rect x="6" y="6" width="36" height="9" rx="3" />, bottom: <rect x="6" y="45" width="36" height="9" rx="3" />, side: <rect x="6" y="6" width="13" height="48" rx="3" />, mid: <rect x="10" y="20" width="28" height="20" rx="4" />,
  near: <><circle cx="13" cy="17" r="4" className="fb-d" /><rect x="19" y="21" width="22" height="15" rx="4" /></>, in: <><path d="M8 13h32M8 47h32" className="fb-l" /><rect x="6" y="21" width="36" height="17" rx="3" /></>, full: <rect x="6" y="6" width="36" height="48" rx="3" />,
}
const FEW = 8

export function FindBy({ start, onOpen }: { start: string; onOpen: (id: string) => void }) {
  const tx = useTx()
  const [w, setW] = useState<string>(SPOTS.some(([v]) => v === start) ? start : 'bottom'), [all, setAll] = useState<string[]>([])
  // 주소에도 적어 둬서 카드를 보고 돌아오거나 링크를 보내도 고른 자리 그대로예요
  const pick = (v: string) => { setW(v); setAll([]); history.replaceState(history.state, '', `#/find/${v}`) }
  return (
    <div className="fb">
      <h1>{tx('골라서 찾기', 'Find by place')}</h1>
      <p>{tx('이름을 몰라도 괜찮아요. 어디에 있는 UI인가요?', 'Where on the screen is it?')}</p>
      <div className="fb-spots" role="group" aria-label={tx('자리', 'Place')}>{SPOTS.map(([v, ko, en]) => <button key={v} aria-pressed={w === v} onClick={() => pick(v)}><svg viewBox="0 0 48 60" aria-hidden="true"><rect x="1" y="1" width="46" height="58" rx="7" className="fb-f" />{DRAW[v]}</svg>{tx(ko, en)}</button>)}</div>
      {groupsAt(w).map(({ v, ko, en, list }) => {
        const cut = !all.includes(v) && list.length > FEW + 2 // 두 장 남짓 남으면 그냥 다 보여 줘요
        return <section key={w + v}><h2>{tx(ko, en)}<small>{tx(`${list.length}장`, `${list.length} cards`)}</small></h2>
          <div className="fb-cards">{(cut ? list.slice(0, FEW) : list).map((e) => <button key={e.id} ref={watchInView} onClick={() => onOpen(e.id)}><span className="fb-pic"><Preview id={e.id} /></span><b>{tx(e.ko, e.en)}</b></button>)}</div>
          {cut && <button className="more-btn" onClick={() => setAll([...all, v])}>{tx(`더 보기 (${list.length - FEW}장 남음)`, `Show ${list.length - FEW} more`)}</button>}</section>
      })}
      <p className="fb-end">{tx('찾는 것이 없나요?', 'Not here?')} <a href="#/dict">{tx('사전에서 말로 찾기', 'Search the dictionary')}</a></p>
    </div>
  )
}
