// 이름 카드 격자. 사전 · 홈에서 함께 써요.
import { useEffect, useState } from 'react'
import { Check } from 'lucide-react'
import type { Entry } from './data'
import { Preview } from './Preview'
import { watchInView } from './inView'
import { useTx } from './i18n'
import { usePrefs } from './prefs'

/** 한 번에 그리는 카드 수. 넘으면 ‘더보기’로 이어요 (그림이 많으면 화면이 무거워져요) */
const FIRST = 60
const STEP = 120

export function Grid({ list, onOpen, dex }: { list: Entry[]; onOpen: (id: string) => void; dex?: Set<string> }) {
  const en = usePrefs().lang === 'en'
  const tx = useTx()
  const [shown, setShown] = useState(FIRST)
  useEffect(() => setShown(FIRST), [list.length, list[0]?.id])
  // 몇 장만 남았으면 버튼을 두지 않고 마저 보여 줘요
  const cut = list.length > shown + 12
  return (
    <>
      <div className="grid">
        {(cut ? list.slice(0, shown) : list).map((e) => (
          <button key={e.id} ref={watchInView} className="ec" data-card={e.id} onClick={() => onOpen(e.id)}>
            <div className="ec-pv"><Preview id={e.id} /></div>
            <b>{en ? e.en : e.ko}</b>
            <span>{en ? e.ko : e.en}</span>
            {dex?.has(e.id) && <i className="ec-got" title="내 서랍에 모았어요"><Check size={14} /></i>}
          </button>
        ))}
      </div>
      {cut && <button className="more-btn" onClick={() => setShown((n) => n + STEP)}>{tx(`더보기 (${list.length - shown}장 남음)`, `Show more (${list.length - shown} left)`)}</button>}
    </>
  )
}
