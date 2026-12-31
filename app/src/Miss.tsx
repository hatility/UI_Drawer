// 찾은 것 가운데 원하는 카드가 없을 때: 그 말을 ‘못 찾은 말’로 적어 둬요 (다시 누르면 빼요). PC 사전과 /m 이 같이 써요.
import { Check, NotebookPen } from 'lucide-react'
import { dropMiss, noteMiss, usePrefs } from './prefs'
import { useTx } from './i18n'

export function Miss({ q }: { q: string }) {
  const tx = useTx(), on = usePrefs().misses.includes(q)
  return (
    <p className="miss">
      <span>{tx('찾는 카드가 없나요?', 'Not what you wanted?')}</span>
      <button className="btn-text" aria-pressed={on} onClick={() => (on ? dropMiss : noteMiss)(q)}>{on ? <Check size={16} /> : <NotebookPen size={16} />}{on ? tx('적어 뒀어요', 'Noted') : tx('못 찾은 말로 적기', 'Note this word')}</button>
      {on && <a className="btn-text" href="#/mine/log">{tx('모은 말 보기', 'See notes')}</a>}
    </p>
  )
}
