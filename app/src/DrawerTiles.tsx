// 서랍 타일: 서랍 하나를 그림 한 장 · 이름 · 장수로 보여 줘요. 사전(주제별 전체)과 서랍 지도에서 함께 써요.
import { DRAWERS, inDrawer, type DrawerId } from './data'
import { DRAWER_EN, useTx } from './i18n'
import { watchInView } from './inView'
import { Preview } from './Preview'

export function DrawerTiles({ ids }: { ids: DrawerId[] }) {
  const tx = useTx()
  return (
    <div className="grid">
      {ids.map((id) => DRAWERS.find((d) => d.id === id)!).map((d) => {
        const list = inDrawer(d.id)
        return (
          <a key={d.id} ref={watchInView} className="ec ec--drawer" href={`#/dict/${d.id}`}>
            <div className="ec-pv" aria-hidden="true">{list[0] && <Preview id={list[0].id} />}</div>
            <b>{tx(d.label, DRAWER_EN[d.id][0])} <small>{list.length}</small></b>
            <span>{tx(d.note, DRAWER_EN[d.id][1])}</span>
          </a>
        )
      })}
    </div>
  )
}
