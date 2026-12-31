// 휴대폰 · 태블릿 화면 (/m/). 카드 · 그림 · 저장한 것은 PC 화면과 같이 쓰고, 틀만 새로 짰어요.
// 주소의 # 뒤도 PC 와 똑같이 써서 링크가 두 화면 사이에서 그대로 이어져요 (public/device.js 가 기기에 맞는 쪽으로 보내요).
//  #/ · #/dict/<서랍>  사전 목록    #/w/<카드>  카드 (보던 화면 위에 떠요)    #/learn  퀴즈    #/mine  내 서랍
//  그 밖의 주소(체험관 · 비교 · 새 소식 …)는 PC 화면의 것을 그대로 불러와요.
import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import { ArrowLeft, BookOpen, Check, ChevronDown, ChevronLeft, ChevronRight, Copy, HelpCircle, Search, Shuffle, Star, X } from 'lucide-react'
import { Miss } from '../Miss'
import { DRAWERS, ENTRIES, FAMILIES, byId, findCards, inDrawer, type DrawerId, type Entry } from '../data'
import { applyTheme, applyView, goScreen, noteDay, noteMiss, noteOpen, quizResult, setPrefs, toggleCompare, usePrefs, type Prefs } from '../prefs'
import { useDex } from '../dex'
import { noteSeen, reviewed } from '../recall'
import { a11yTips, makeTips } from '../a11y'
import { HOW } from '../how'
import { NAMES, mistakesOf, tellOf } from '../lore'
import { cardPrompt, useVibe } from '../prompt'
import { HATILITY_HOME, issueUrl, siteUrl } from '../about'
import { DESC_EN, DRAWER_EN, useTx } from '../i18n'
import { Snackbar, copyText, say } from '../snack'
import { Preview } from '../Preview'
import { watchInView } from '../inView'
import '../kit/stage.css'
import '../app.css'
import './m.css'

const Playground = lazy(() => import('../Playground').then((m) => ({ default: m.Playground })))
const FindBy = lazy(() => import('../FindBy').then((m) => ({ default: m.FindBy })))
const Review = lazy(() => import('../Review').then((m) => ({ default: m.Review })))
const Learn = lazy(() => import('../Learn').then((m) => ({ default: m.Learn })))
const Tags = lazy(() => import('../Tags').then((m) => ({ default: m.Tags })))
const Annotate = lazy(() => import('../Annotate').then((m) => ({ default: m.Annotate })))
const Mine = lazy(() => import('../Pages').then((m) => ({ default: m.Mine })))
const Compare = lazy(() => import('../Pages').then((m) => ({ default: m.Compare })))
const News = lazy(() => import('../Pages').then((m) => ({ default: m.News })))
const Audit = lazy(() => import('../Pages').then((m) => ({ default: m.Audit })))
const Versus = lazy(() => import('../Pages').then((m) => ({ default: m.Versus })))
const ShareImport = lazy(() => import('../Pages').then((m) => ({ default: m.ShareImport })))
const About = lazy(() => import('../Pages').then((m) => ({ default: m.About })))
const DrawerMap = lazy(() => import('../Pages').then((m) => ({ default: m.DrawerMap })))

const PARTS = DRAWERS.filter((d) => d.group === 'part').map((d) => d.id)
const isDrawer = (x: string): x is DrawerId => DRAWERS.some((d) => d.id === x)
const PAGES = ['play', 'tags', 'compare', 'news', 'share', 'audit', 'vs', 'annotate', 'about', 'drawers', 'review', 'find']
const read = () => { const [, r = '', a = '', n = ''] = location.hash.split('/'); return { r, a, n } }
type At = ReturnType<typeof read>
/** 배우기와 내 서랍은 뒤에 뭐가 더 붙었을 때만 PC 쪽 화면을 써요 (#/learn/course, #/mine/all) */
const isPage = ({ r, a }: At) => PAGES.includes(r) || ((r === 'learn' || r === 'mine') && !!a)

const WIDE = matchMedia('(min-width: 700px) and (min-height: 500px)')
const useWide = () => useSyncExternalStore((f) => { WIDE.addEventListener('change', f); return () => WIDE.removeEventListener('change', f) }, () => WIDE.matches)

/** 이 방문에서 몇 번째 화면인지 기록에 적어 둬요. 링크로 바로 들어온 첫 화면(0)에서는 ‘뒤로’가 사이트 밖으로 나가지 않게요 */
let depth = 0
const mark = () => { if (typeof history.state?.n === 'number') depth = history.state.n; else history.replaceState({ n: ++depth }, '') }

export function MApp() {
  const wide = useWide(), prefs = usePrefs(), tx = useTx()
  const [dex, collect] = useDex()
  const [at, setAt] = useState<At>(read)
  // 카드는 보던 화면(base) 위에 떠요. 그래서 닫으면 보던 자리 그대로예요
  const base = useRef<At>(at.r === 'w' ? { r: 'dict', a: byId.get(at.a)?.drawer ?? '', n: '' } : at)
  if (at.r !== 'w') base.current = at
  const b = base.current
  const [d, setD] = useState<DrawerId>(isDrawer(b.a) ? b.a : 'feedback')
  const [q, setQ] = useState('')
  const card = at.r === 'w' && byId.has(at.a) ? at.a : null

  const sync = useCallback(() => { mark(); setAt(read()) }, [])
  useEffect(() => {
    if (typeof history.state?.n !== 'number') history.replaceState({ n: 0 }, '')
    depth = history.state.n
    addEventListener('popstate', sync); addEventListener('hashchange', sync)
    return () => { removeEventListener('popstate', sync); removeEventListener('hashchange', sync) }
  }, [sync])
  const go = useCallback((hash: string, swap = false) => {
    if (swap) history.replaceState({ n: depth }, '', hash); else history.pushState({ n: depth + 1 }, '', hash)
    sync()
  }, [sync])
  const back = () => { if (depth > 0) history.back(); else go(card ? `#/dict/${byId.get(card)!.drawer}` : '#/mine', true) }

  useEffect(() => { if (b.r === 'dict' && isDrawer(b.a)) { setD(b.a); setQ('') } }, [b.r, b.a])
  // 없는 카드 주소는 검색으로 (비슷한 이름을 보여 줘요)
  useEffect(() => { if (at.r === 'w' && !byId.has(at.a)) { setQ(at.a); say(tx(`‘${at.a}’ 카드는 없어요. 비슷한 이름을 찾아봤어요.`, `No card named ‘${at.a}’.`)); go('#/dict', true) } }, [at, go]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (card) { collect(card); noteOpen(card); noteSeen(card) } }, [card, collect])
  useEffect(() => { document.title = card ? `${byId.get(card)!.ko} · UI Drawer` : 'UI Drawer' }, [card])
  useEffect(() => { noteDay() }, [])
  useEffect(() => {
    applyTheme(prefs.theme)
    const mq = matchMedia('(prefers-color-scheme: dark)'), on = () => applyTheme(prefs.theme)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [prefs.theme])
  useEffect(() => applyView(prefs.view), [prefs.view])

  const tab = b.r === 'learn' ? 'quiz' : b.r === 'mine' ? 'mine' : 'find'
  const page = isPage(b)
  // 태블릿: 왼쪽 목록 · 오른쪽 카드. 아직 고른 카드가 없으면 목록의 첫 카드를 보여 줘요
  const two = wide && !page && tab !== 'quiz'
  const saved = Object.values(prefs.folders).flat()
  const right = card ?? (two ? (tab === 'mine' ? saved.find((x) => byId.has(x)) : (q.trim() ? findCards(q, prefs.team)[0]?.id : undefined) ?? inDrawer(d)[0].id) ?? null : null)
  const open = useCallback((id: string) => go(`#/w/${id}`, WIDE.matches && read().r === 'w'), [go])

  // 휴대폰: 카드가 뜨면 초점을 카드로, 닫으면 눌렀던 줄로 돌려줘요
  const opener = useRef<HTMLElement | null>(null), over = !!card && !two
  useEffect(() => {
    if (!over) { opener.current?.focus({ preventScroll: true }); opener.current = null; return }
    opener.current ??= document.activeElement as HTMLElement | null
    document.querySelector<HTMLElement>('.m-card h1')?.focus({ preventScroll: true })
  }, [over, card])

  return (
    <div className={`m${two ? ' two' : ''}`}>
      {page
        ? <Page at={b} back={back} inert={over} dex={dex} collect={collect} open={open} />
        : <main className="mc m-main" {...(over ? { inert: '' } : {})}>
          {tab === 'find' ? <List q={q} setQ={setQ} d={d} pick={(x) => { setQ(''); go(`#/dict/${x}`) }} open={open} now={two ? right ?? undefined : undefined} />
            : tab === 'quiz' ? <Quiz open={open} />
            : <My open={open} now={two ? right ?? undefined : undefined} />}
          <nav className="m-tabs" aria-label={tx('메뉴', 'Menu')}>
            {([['find', `#/dict/${d}`, tx('사전', 'Dictionary'), BookOpen], ['quiz', '#/learn', tx('퀴즈', 'Quiz'), HelpCircle], ['mine', '#/mine', tx('내 서랍', 'My drawer'), Star]] as const).map(([k, h, t, I]) =>
              <a key={k} href={h} aria-current={tab === k ? 'page' : undefined}><I size={22} />{t}</a>)}
          </nav>
        </main>}
      {right && <Card key={two ? 'side' : 'over'} id={right} open={open} step={(x) => go(`#/w/${x}`, true)} back={two ? undefined : back} />}
      <Snackbar />
    </div>
  )
}

/** 이 카드를 설명하는 한 문장 (영어 설정이면 영어가 있는 카드는 영어로) */
const useText = () => { const en = usePrefs().lang === 'en'; return { name: (e: Entry) => (en ? e.en : e.ko), sub: (e: Entry) => (en ? e.ko : e.en), desc: (e: Entry) => (en && DESC_EN[e.id]) || e.desc, drawer: (id: DrawerId) => (en ? DRAWER_EN[id][0] : DRAWERS.find((d) => d.id === id)!.label) } }

/** 목록 한 줄: 작은 그림 + 이름 + 설명 */
function Row({ e, on, open, note }: { e: Entry; on?: boolean; open: (id: string) => void; note?: string }) {
  const t = useText()
  return (
    <button ref={watchInView} className={`m-row${on ? ' on' : ''}`} aria-current={on || undefined} onClick={() => open(e.id)}>
      <span className="m-thumb"><Preview id={e.id} /></span>
      <span className="m-row-t"><b>{t.name(e)}</b><small>{note ?? t.desc(e)}</small></span>
    </button>
  )
}
/** 태블릿에서 옆 카드로 넘기면 왼쪽 목록도 그 줄이 보이게 따라가요 */
const useFollow = (now?: string) => { const box = useRef<HTMLDivElement>(null); useEffect(() => { if (now) box.current?.querySelector('.m-row.on')?.scrollIntoView({ block: 'nearest' }) }, [now]); return box }

const STEP = 60
function List({ q, setQ, d, pick, open, now }: { q: string; setQ: (s: string) => void; d: DrawerId; pick: (d: DrawerId) => void; open: (id: string) => void; now?: string }) {
  const tx = useTx(), t = useText(), team = usePrefs().team, dlg = useRef<HTMLDialogElement>(null), input = useRef<HTMLInputElement>(null)
  const word = q.trim()
  const list = useMemo(() => (word ? findCards(word, team) : inDrawer(d)), [word, d, team])
  const [n, setN] = useState(STEP)
  const box = useFollow(now)
  useEffect(() => { setN(STEP); box.current?.scrollTo(0, 0) }, [word, d, box])
  // 찾아도 없으면 잠깐 기다렸다가 ‘없던 말’로 적어 둬요 (치는 중인 글자는 빼려고)
  useEffect(() => { if (!word || list.length) return; const x = setTimeout(() => noteMiss(word), 1500); return () => clearTimeout(x) }, [word, list])
  // 서랍 창을 연 채로 뒤로 가면 창도 닫아요
  useEffect(() => { const f = () => dlg.current?.close(); addEventListener('popstate', f); return () => removeEventListener('popstate', f) }, [])
  const cut = list.length > n + 12
  return <>
    <h1 className="sr-only">{tx('UI 이름 사전', 'UI name dictionary')}</h1>
    <form className="m-field" role="search" onSubmit={(e) => { e.preventDefault(); input.current?.blur() }}>
      <Search size={20} aria-hidden="true" />
      <input ref={input} type="search" enterKeyHint="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={tx('이름이나 생김새로 찾기', 'Search by name or shape')} aria-label={tx('UI 이름 찾기', 'Search UI names')} />
      {q && <button type="button" aria-label={tx('지우기', 'Clear')} onClick={() => { setQ(''); input.current?.focus() }}><X size={18} /></button>}
      {!q && <a className="m-link" href="#/find">{tx('골라서 찾기', 'By place')}</a>}
    </form>
    {word
      ? <h2 className="m-now"><b>‘{word}’</b><small>{list.length}{tx('장', ' cards')}</small></h2>
      : <button className="m-now" aria-haspopup="dialog" onClick={() => dlg.current?.showModal()}><b>{t.drawer(d)}</b><small>{list.length}{tx('장', ' cards')}</small><span>{tx('다른 서랍', 'Drawers')}<ChevronDown size={18} /></span></button>}
    <div className="m-scroll" ref={box}>
      {(cut ? list.slice(0, n) : list).map((e) => <Row key={e.id} e={e} on={now === e.id} open={open} />)}
      {cut && <button className="m-link m-more" onClick={() => setN(n + STEP)}>{tx(`더 보기 (${list.length - n}장 남음)`, `Show more (${list.length - n} left)`)}</button>}
      {word && list.length > 0 && !cut && <Miss q={word} />}
      {word && !list.length && <div className="m-empty">
        <b>{tx('이 이름의 카드는 아직 없어요.', 'No card with this name yet.')}</b>
        <p>{tx('이름 대신 생김새로 적어 보세요.', 'Try describing its shape.')}</p>
        {['아래에서 올라오는 창', '점 세 개', '빙글빙글 도는 것'].map((x) => <button key={x} className="m-line" onClick={() => setQ(x)}>{x}<ChevronRight size={20} /></button>)}
        <a className="m-line" href="#/find">{tx('어디에 있는지로 골라서 찾기', 'Find by place on screen')}<ChevronRight size={20} /></a>
        <a className="m-line" href={issueUrl('new-card', `[새 카드] ${word}`, { ko: word })} target="_blank" rel="noopener noreferrer">{tx('새 카드로 제안하기', 'Suggest this card')}<ChevronRight size={20} /></a>
      </div>}
    </div>
    <dialog ref={dlg} className="mc m-pick" aria-labelledby="m-pick-h" onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close() }}>
      <div>
        <header><h2 id="m-pick-h">{tx('서랍 고르기', 'Choose a drawer')}</h2><button aria-label={tx('닫기', 'Close')} onClick={() => dlg.current?.close()}><X size={22} /></button></header>
        <div className="m-pick-in">{[{ label: 'UI 부품', en: 'UI parts', ids: PARTS }, ...FAMILIES].map((f) => <section key={f.label}><h3>{tx(f.label, f.en)}</h3>
          {f.ids.map((x) => <button key={x} className={`m-line${x === d ? ' on' : ''}`} aria-current={x === d || undefined} onClick={() => { dlg.current?.close(); pick(x) }}>{t.drawer(x)}<small>{inDrawer(x).length}</small></button>)}</section>)}</div>
      </div>
    </dialog>
  </>
}

/** 카드 한 장: 휴대폰은 화면 전체, 태블릿은 오른쪽 칸 */
function Card({ id, open, step, back }: { id: string; open: (id: string) => void; step: (id: string) => void; back?: () => void }) {
  const tx = useTx(), t = useText(), prefs = usePrefs(), [vibe] = useVibe()
  const e = byId.get(id)!, l = inDrawer(e.drawer), i = l.indexOf(e), prev = l[i - 1]?.id, next = l[i + 1]?.id
  const x = useRef<number | null>(null), top = useRef<HTMLDivElement>(null)
  const [again, setAgain] = useState(0)
  useEffect(() => { top.current?.scrollTo(0, 0) }, [id])
  const inAny = Object.values(prefs.folders).some((f) => f.includes(id)), inCmp = prefs.compare.includes(id)
  // 별: 첫 폴더에 담고, 다시 누르면 담긴 폴더 모두에서 빼요 (실행 취소로 되돌려요)
  const save = () => {
    const was = prefs.folders, first = Object.keys(was)[0]
    setPrefs(() => ({ folders: inAny ? Object.fromEntries(Object.entries(was).map(([k, v]) => [k, v.filter((y) => y !== id)])) : { ...was, [first]: [...was[first], id] } }))
    say(inAny ? tx('내 서랍에서 뺐어요.', 'Removed.') : tx('내 서랍에 담았어요.', 'Saved.'), () => setPrefs(() => ({ folders: was })))
  }
  const send = () => {
    const url = siteUrl() + (import.meta.env.DEV ? `#/w/${id}` : `c/${id}.html`)
    if (navigator.share) navigator.share({ title: `${e.ko} · UI Drawer`, url }).catch(() => { /* 보내기를 닫았어요 */ })
    else copyText(url, tx('카드 링크를 복사했어요.', 'Link copied.'))
  }
  const names = NAMES[id]
  return (
    <section className="mc m-card" aria-label={t.name(e)}>
      <header className="m-bar">
        {back ? <button aria-label={tx('뒤로', 'Back')} onClick={back}><ArrowLeft size={24} /></button> : <i />}
        <span>{t.drawer(e.drawer)} <em>{i + 1}/{l.length}</em></span>
        <button aria-label={tx('내 서랍에 담기', 'Save')} aria-pressed={inAny} onClick={save}><Star size={24} fill={inAny ? 'currentColor' : 'none'} /></button>
      </header>
      <div className="m-card-in" ref={top}>
        {/* 옆으로 밀면 옆 카드, 톡 누르면 그림이 한 번 더 움직여요 */}
        <div className="m-pic" ref={watchInView} onClick={() => setAgain((n) => n + 1)}
          onTouchStart={(ev) => { x.current = ev.touches.length === 1 ? ev.touches[0].clientX : null }}
          onTouchEnd={(ev) => { if (x.current === null) return; const dx = ev.changedTouches[0].clientX - x.current, to = dx < 0 ? next : prev; if (Math.abs(dx) > 60 && to) step(to) }}><Preview key={id + again} id={id} size="large" /></div>
        <div className="m-text">
          <h1 tabIndex={-1}>{t.name(e)}</h1><p className="m-en">{t.sub(e)}</p>
          <p className="m-desc">{t.desc(e)}</p>
          {e.vs && <><h2>{tx('헷갈리기 쉬운 것', 'Often confused with')}</h2>{e.vs.map((v) => byId.get(v.id)).filter((v): v is Entry => !!v).map((v) => <Row key={v.id} e={v} open={open} note={tellOf(id, v.id) ?? e.vs!.find((y) => y.id === v.id)!.diff} />)}</>}
          <h2>{e.drawer === 'dark' ? tx('알아 둘 점', 'Watch out') : tx('이럴 때 써요', 'When to use')}</h2>
          <ul>{e.when.map((w) => <li key={w}>{w}</li>)}</ul>
          <Fold t={tx('만드는 법', 'How to build')}>
            {e.drawer !== 'dark' && <>{!HOW[id] && <p className="m-gen">{tx('같은 서랍 카드에 두루 맞는 글이에요.', 'General tips for this drawer.')}</p>}<h3>{tx('이렇게 해요', 'Do')}</h3><ul>{makeTips(id, e.drawer).map((y) => <li key={y}>{y}</li>)}</ul><h3>{tx('이건 피해요', 'Avoid')}</h3><ul>{mistakesOf(id, e.drawer).map((y) => <li key={y}>{y}</li>)}</ul></>}
            <h3>{tx('누구나 쓸 수 있게', 'Accessibility')}</h3><ul>{a11yTips(id, e.drawer).map((y) => <li key={y}>{y}</li>)}</ul>
          </Fold>
          {(names || e.aliases) && <Fold t={tx('다른 이름', 'Other names')}><dl>
            {names && (['머티리얼 · 피그마', 'iOS', 'HTML · 웹'] as const).map((k, j) => <div key={k}><dt>{k}</dt><dd>{names[j]}</dd></div>)}
            {e.aliases && <div><dt>{tx('이렇게도 불러요', 'Also called')}</dt><dd>{e.aliases.join(', ')}</dd></div>}
          </dl></Fold>}
          <Fold t={tx('이 카드로 더 하기', 'More with this card')}>
            {e.play && <a className="m-line" href={`#/play/${id}/${Date.now()}`}>{tx('체험관에서 보기', 'Try it')}<ChevronRight size={20} /></a>}
            <button className="m-line" aria-pressed={inCmp} onClick={() => { toggleCompare(id); say(inCmp ? tx('비교에서 뺐어요.', 'Removed from compare.') : tx('비교에 담았어요. 내 서랍의 ‘비교’에서 볼 수 있어요.', 'Added to compare.'), () => toggleCompare(id)) }}>{inCmp ? tx('비교에서 빼기', 'Remove from compare') : tx('비교에 담기', 'Add to compare')}{inCmp && <Check size={20} />}</button>
            <button className="m-line" onClick={send}>{tx('링크 보내기', 'Share link')}<ChevronRight size={20} /></button>
          </Fold>
        </div>
      </div>
      <footer className="m-act">
        <button aria-label={tx('이전 카드', 'Previous card')} disabled={!prev} onClick={() => step(prev)}><ChevronLeft size={24} /></button>
        <button className="m-go" onClick={() => copyText(cardPrompt(e, vibe.tech, vibe.tone), tx('프롬프트를 복사했어요. AI 채팅창에 붙여 넣어 보세요.', 'Prompt copied.'))}><Copy size={18} />{tx('AI 프롬프트 복사', 'Copy AI prompt')}</button>
        <button aria-label={tx('다음 카드', 'Next card')} disabled={!next} onClick={() => step(next)}><ChevronRight size={24} /></button>
      </footer>
    </section>
  )
}
const Fold = ({ t, children }: { t: string; children: ReactNode }) => <details className="m-fold"><summary>{t}<ChevronDown size={20} /></summary><div>{children}</div></details>

// ─── 퀴즈: 그림은 위, 보기는 엄지가 닿는 아래 ───
// 자동으로 그린 그림(pic)은 글자에 답이 적힌 것이 있어서 손으로 그린 카드만 내요
const QS = ENTRIES.filter((e) => !e.pic && PARTS.includes(e.drawer) && e.vs?.some((v) => byId.has(v.id)))
const ask = () => { const e = QS[Math.floor(Math.random() * QS.length)], o = byId.get(e.vs!.find((v) => byId.has(v.id))!.id)!; return { e, two: Math.random() < 0.5 ? [e, o] : [o, e], o } }
function Quiz({ open }: { open: (id: string) => void }) {
  const tx = useTx(), t = useText()
  const [k, setK] = useState(ask), [p, setP] = useState<string | null>(null), [s, setS] = useState({ ok: 0, all: 0 })
  const { e, o, two } = k, right = p === e.id
  const next = () => { setK(ask()); setP(null) }
  const done = reviewed(usePrefs())
  return (
    <div className="m-quiz">
      <header className="m-head"><h1>{tx('이건 무엇일까요?', 'What is this?')}</h1>{s.all > 0 ? <small>{tx(`${s.all}문제 중 ${s.ok}개 맞음`, `${s.ok} of ${s.all}`)}</small> : done < 5 && <a className="m-link m-rv" href="#/review">{tx('오늘 복습', 'Daily review')}<ChevronRight size={18} /></a>}</header>
      <div className="m-pic" ref={watchInView}><Preview key={e.id} id={e.id} size="large" /></div>
      <div className="m-side">
        <div className="m-res" role="status">{p && <><b className={right ? 'ok' : 'no'}>{right ? tx('맞았어요', 'Correct') : tx(`아쉬워요. 정답은 ‘${e.ko}’`, `It is ${e.en}`)}</b><p>{tellOf(e.id, o.id) ?? t.desc(e)}</p></>}</div>
        <div className="m-opts">{two.map((x) => <button key={x.id} disabled={!!p} className={p ? (x.id === e.id ? 'ok' : x.id === p ? 'no' : '') : ''} onClick={() => { setP(x.id); quizResult(e.id, x.id === e.id); setS({ ok: s.ok + (x.id === e.id ? 1 : 0), all: s.all + 1 }) }}>{p && (x.id === e.id ? <Check size={18} /> : x.id === p && <X size={18} />)}{t.name(x)}</button>)}</div>
        <div className="m-next">{p ? <><button className="m-go" onClick={next}><Shuffle size={18} />{tx('다음 문제', 'Next')}</button><button className="m-link" onClick={() => open(e.id)}>{tx('카드 보기', 'See card')}</button></> : <button className="m-link" onClick={next}>{tx('건너뛰기', 'Skip')}</button>}</div>
      </div>
    </div>
  )
}

// ─── 내 서랍: 담은 카드 → 더 보기 → 화면 설정 ───
const FEW = 5
function My({ open, now }: { open: (id: string) => void; now?: string }) {
  const tx = useTx(), p = usePrefs(), [all, setAll] = useState(false), box = useFollow(now)
  const folders = Object.entries(p.folders).map(([k, v]) => [k, v.filter((x) => byId.has(x))] as const).filter(([, v]) => v.length)
  const total = folders.reduce((n, [, v]) => n + v.length, 0)
  let left = all ? Infinity : FEW
  const more: [string, string, string?][] = [
    ['#/play', tx('체험관', 'Playground')], ['#/find', tx('골라서 찾기', 'Find by place')], ['#/review', tx('오늘 복습', 'Daily review'), `${reviewed(p)} / 5`], ['#/learn/course', tx('배우기 코스와 다른 문제', 'More ways to learn')], ['#/compare', tx('비교', 'Compare'), p.compare.length ? String(p.compare.length) : ''],
    ['#/mine/all', tx('폴더 정리와 기록', 'Folders and history')], ...(p.misses.length ? [['#/mine/log', tx('못 찾은 말', 'Words not found'), String(p.misses.length)] as [string, string, string]] : []), ['#/drawers', tx('서랍 지도', 'Drawer map')], ['#/tags', tx('어디서나 이름표', 'Name tags')], ['#/news', tx('새 소식', 'News')], ['#/about', tx('UI Drawer 소개', 'About')],
  ]
  const pick = (name: string, now: string, list: [string, string][], set: (v: string) => void) => <div className="m-set" role="radiogroup" aria-label={name}><span>{name}</span><div>{list.map(([v, l]) => <button key={v} role="radio" aria-checked={v === now} onClick={() => set(v)}>{l}</button>)}</div></div>
  return (
    <div className="m-scroll" ref={box}>
      <header className="m-head"><h1>{tx('내 서랍', 'My drawer')}</h1>{total > 0 && <small>{total}{tx('장', ' cards')}</small>}</header>
      {folders.map(([k, v]) => { const cut = v.slice(0, left); left -= cut.length; return cut.length > 0 && <section key={k}>{folders.length > 1 && <h3>{k}</h3>}{cut.map((x) => <Row key={x} e={byId.get(x)!} on={now === x} open={open} />)}</section> })}
      {!all && total > FEW && <button className="m-link m-more" onClick={() => setAll(true)}>{tx(`담은 카드 ${total}장 모두 보기`, `See all ${total}`)}</button>}
      {!total && <p className="m-none">{tx('카드에서 별을 누르면 여기에 모여요.', 'Tap the star on a card to keep it here.')}</p>}
      <h2>{tx('더 보기', 'More')}</h2>
      {more.map(([h, l, n]) => <a key={h} className="m-line" href={h}>{l}{n ? <small>{n}</small> : <ChevronRight size={20} />}</a>)}
      <h2>{tx('화면 설정', 'Display')}</h2>
      {pick(tx('밝기', 'Theme'), p.theme, [['auto', tx('기기대로', 'Auto')], ['light', tx('밝게', 'Light')], ['dark', tx('어둡게', 'Dark')]], (v) => setPrefs(() => ({ theme: v as Prefs['theme'] })))}
      {pick(tx('글자', 'Text'), p.view.big ? 'big' : 'base', [['base', tx('보통', 'Normal')], ['big', tx('크게', 'Large')]], (v) => setPrefs((o) => ({ view: { ...o.view, big: v === 'big' } })))}
      {pick(tx('말', 'Language'), p.lang, [['ko', '한국어'], ['en', 'English']], (v) => setPrefs(() => ({ lang: v as Prefs['lang'] })))}
      <button className="m-line" onClick={() => goScreen('pc')}>{tx('PC 화면으로 보기', 'Desktop version')}<ChevronRight size={20} /></button>
      <p className="m-foot">UI Drawer v{__APP_VERSION__} · <a href={HATILITY_HOME} target="_blank" rel="noopener noreferrer">{tx('하틸리티', 'hatility')}</a></p>
    </div>
  )
}

/** PC 쪽 화면을 그대로 불러와요. 위에 ‘뒤로’만 붙어요 */
function Page({ at, back, inert, dex, collect, open }: { at: At; back: () => void; inert: boolean; dex: Set<string>; collect: (id: string) => void; open: (id: string) => void }) {
  const tx = useTx(), { r, a, n } = at
  return (
    <div className="m-page" {...(inert ? { inert: '' } : {})}>
      <header className="mc m-bar"><button aria-label={tx('뒤로', 'Back')} onClick={back}><ArrowLeft size={24} /></button></header>
      <main className="main" key={r}>
        <Suspense fallback={<p className="m-wait" role="status">{tx('불러오는 중이에요', 'Loading')}</p>}>
          {r === 'play' ? <Playground onOpen={open} onSee={collect} show={a || undefined} showKey={n} />
            : r === 'learn' ? <Learn key={a} onOpen={open} dex={dex} duel={a === 'duel' ? n : ''} start={a} />
            : r === 'mine' ? <Mine onOpen={open} dex={dex} start={a} />
            : r === 'find' ? <FindBy start={a} onOpen={open} />
            : r === 'review' ? <Review onOpen={open} />
            : r === 'tags' ? <Tags />
            : r === 'compare' ? <Compare onOpen={open} />
            : r === 'news' ? <News onOpen={open} dex={dex} />
            : r === 'audit' ? <Audit onOpen={open} />
            : r === 'annotate' ? <Annotate onOpen={open} />
            : r === 'vs' ? <Versus a={a} b={n} onOpen={open} />
            : r === 'share' ? <ShareImport arg={a} onOpen={open} dex={dex} />
            : r === 'drawers' ? <DrawerMap />
            : <About />}
        </Suspense>
      </main>
    </div>
  )
}
