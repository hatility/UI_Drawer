// 0.8.0 에서 더한 장면 틀. 규칙은 PreviewMore.tsx 와 같아요: 주변은 회색 뼈대, 주인공 하나만 색과 진짜 글자.
// 칸 하나에 두 가지를 적을 때는 '이름|값' 으로 나눠 써요.
import type { ReactNode } from 'react'
import { Bar } from './kit/window'
import type { Pic } from './pic'

const pop = (yes: boolean) => (yes ? ' on pv-pop' : '')
const two = (s: string) => { const [a, b] = s.split('|'); return [a, b] as const }
const Lines = ({ w = [80, 64, 72] }: { w?: number[] }) => <div className="ps-lines">{w.map((x, i) => <Bar key={i} w={`${x}%`} h={5} tone={3} />)}</div>
/** 값 목록 → 그림 안의 점 (폭 w, 높이 h) */
const points = (v: number[], w: number, h: number) => { const lo = Math.min(...v), hi = Math.max(...v); return v.map((x, i) => [(i * w) / (v.length - 1), h - 5 - ((x - lo) / (hi - lo || 1)) * (h - 10)]) }
const TONES = ['#f3c58e', '#9cc7bd', '#e9a9a0', '#a9b8e6', '#d9c7f0', '#c9d99a', '#f0b98a', '#8fc3dc', '#e6c3cf']

/** 마우스 커서 모양 (24칸 그림) · 돌려 쓰는 것은 r */
const ARROW = 'M5 2.5v16l4.2-3.8 2.7 6 2.6-1.2-2.7-5.9H18z'
const CURSORS: Record<string, { d?: string; line?: string; badge?: string; r?: number; ring?: boolean; dash?: boolean; hot?: boolean; big?: boolean }> = {
  arrow: { d: ARROW }, none: { d: ARROW, dash: true }, help: { d: ARROW, badge: '?' }, copy: { d: ARROW, badge: '+' }, alias: { d: ARROW, badge: '↗' }, menu: { d: ARROW, badge: '≡' }, progress: { d: ARROW, ring: true }, nodrop: { d: ARROW, badge: '⃠' },
  hand: { d: 'M9 12V4.6a1.6 1.6 0 0 1 3.2 0V10l5.6 1.2a2 2 0 0 1 1.5 2.3l-.9 5A3.1 3.1 0 0 1 15.3 21h-3.5a3.2 3.2 0 0 1-2.6-1.3L5.5 15a1.6 1.6 0 0 1 2.4-2z' },
  grab: { d: 'M7 12.5V7a1.4 1.4 0 0 1 2.8 0V4.6a1.4 1.4 0 0 1 2.8 0V6a1.4 1.4 0 0 1 2.8 0v1.5a1.4 1.4 0 0 1 2.8 0V15a6 6 0 0 1-6 6h-.7a5.5 5.5 0 0 1-4.6-2.5L3.7 14a1.5 1.5 0 0 1 2.3-1.9z' },
  grabbing: { d: 'M7 11V9.4a1.4 1.4 0 0 1 2.8 0V8.5a1.4 1.4 0 0 1 2.8 0V9a1.4 1.4 0 0 1 2.8 0v.8a1.4 1.4 0 0 1 2.8 0V15a6 6 0 0 1-6 6h-1a5.5 5.5 0 0 1-5.5-5.5v-3a1.3 1.3 0 0 1 1.3-1.5z' },
  text: { line: 'M8.5 4c2 0 3.5.6 3.5 2v12c0 1.4-1.5 2-3.5 2M15.5 4c-2 0-3.5.6-3.5 2v12c0 1.4 1.5 2 3.5 2M10 12h4' }, vtext: { line: 'M8.5 4c2 0 3.5.6 3.5 2v12c0 1.4-1.5 2-3.5 2M15.5 4c-2 0-3.5.6-3.5 2v12c0 1.4 1.5 2 3.5 2M10 12h4', r: 90 },
  cross: { line: 'M12 3v18M3 12h18' }, move: { line: 'M12 2.5v19M2.5 12h19M9.5 5 12 2.5 14.5 5M9.5 19l2.5 2.5 2.5-2.5M5 9.5 2.5 12 5 14.5M19 9.5l2.5 2.5-2.5 2.5' },
  ew: { line: 'M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4' }, ns: { line: 'M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4', r: 90 }, nwse: { line: 'M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4', r: 45 }, nesw: { line: 'M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4', r: -45 },
  col: { line: 'M10.5 4v16M13.5 4v16M7.5 12h-5M5 9.5 2.5 12 5 14.5M16.5 12h5M19 9.5l2.5 2.5-2.5 2.5' }, row: { line: 'M10.5 4v16M13.5 4v16M7.5 12h-5M5 9.5 2.5 12 5 14.5M16.5 12h5M19 9.5l2.5 2.5-2.5 2.5', r: 90 },
  no: { line: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M5.7 5.7l12.6 12.6' }, zoomin: { line: 'M10.5 3.5a7 7 0 1 0 0 14 7 7 0 0 0 0-14M15.6 15.6 21 21M10.5 7.5v6M7.5 10.5h6' }, zoomout: { line: 'M10.5 3.5a7 7 0 1 0 0 14 7 7 0 0 0 0-14M15.6 15.6 21 21M7.5 10.5h6' },
  cell: { d: 'M9.5 3h5v6.5H21v5h-6.5V21h-5v-6.5H3v-5h6.5z' }, scroll: { line: 'M12 10.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3M9.5 6.5 12 3.5l2.5 3M9.5 17.5l2.5 3 2.5-3M6.5 9.5l-3 2.5 3 2.5M17.5 9.5l3 2.5-3 2.5' },
  wait: { d: 'M6 3h12v3.5L13.5 12l4.5 5.5V21H6v-3.5l4.5-5.5L6 6.5z' }, brush: { line: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16M12 11.5v1M11.5 12h1' }, pick: { d: 'M20 4a2.8 2.8 0 0 0-4 0l-2.5 2.5-1.3-1.3-1.7 1.7 1.2 1.2L4 15.8V20h4.2l7.7-7.7 1.2 1.2 1.7-1.7-1.3-1.3L20 8a2.8 2.8 0 0 0 0-4z' },
  pen: { d: 'M12 2.5 7 12c0 3 2 4.5 3.5 7h3c1.5-2.5 3.5-4 3.5-7zM12 5v7' }, hot: { d: ARROW, hot: true }, big: { d: ARROW, big: true },
}

export function moreScene(p: Pic): ReactNode {
  const items = p.items ?? []
  const on = p.on ?? 0
  switch (p.k) {
    // ─── 숫자 · 그래프 ───
    case 'line': {
      const v = (p.items ?? ['20', '34', '28', '46', '40', '62', '58', '80']).map(Number), q = points(v, 172, 58), at = q[p.on ?? q.length - 1]
      const d = q.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join('')
      return <div className={`ps-panel ps-line${p.i === 'down' ? ' down' : ''}`}><header><small>{p.s}</small>{p.b && <em>{p.b}</em>}</header>{p.t && <b>{p.t}</b>}<svg viewBox="-5 0 182 58"><path className="a" d={`${d}L172 58L0 58Z`} /><path d={d} /><circle className="pv-pop" cx={at[0]} cy={at[1]} r="4.5" /></svg></div>
    }
    case 'candle': {
      const c = (p.items ?? ['30,44,22,50', '44,38,30,52', '38,58,34,64', '58,50,44,66', '50,70,46,76', '70,62,54,80', '62,84,58,90']).map((x) => x.split(',').map(Number))
      return <div className="ps-panel ps-line"><header><small>{p.s}</small></header><svg viewBox="0 0 182 84">{c.map(([o, cl, lo, hi], i) => <g key={i} className={`${cl >= o ? 'up' : 'dn'}${i === on ? ' pv-pop' : ''}`} opacity={i === on || p.on === undefined ? 1 : 0.35}><path d={`M${14 + i * 25} ${90 - hi}V${90 - lo}`} /><rect x={7 + i * 25} y={90 - Math.max(o, cl)} width="14" height={Math.max(2, Math.abs(cl - o))} rx="1.5" /></g>)}</svg>{p.t && <span className="ps-note">{p.t}</span>}</div>
    }
    case 'dial': { const r = 46, len = Math.PI * r, v = Math.min(100, p.n ?? 60); return <div className="pv-center pv-col ps-dial"><svg viewBox="0 0 112 62"><path d={`M10 56a${r} ${r} 0 0 1 92 0`} /><path className="f pv-fade" d={`M10 56a${r} ${r} 0 0 1 92 0`} strokeDasharray={`${(len * v) / 100} ${len}`} /></svg><b className="pv-pop">{p.t}</b>{p.s && <small>{p.s}</small>}</div> }
    case 'heat': { const c = p.n ?? 12, r = 5; return <div className="ps-panel ps-heat"><header><small>{p.s}</small></header><div style={{ gridTemplateColumns: `repeat(${c}, minmax(0, 12px))` }}>{Array.from({ length: c * r }, (_, i) => <i key={i} className={i === (p.on ?? -1) ? 'on pv-pop' : ''} style={{ ['--v' as string]: `${8 + ((i * 37 + (i % c) * 11) % 9) * 10}%` }} />)}</div>{p.t && <span className="ps-note">{p.t}</span>}</div> }
    case 'dash': return <div className="ps-panel ps-dash"><div>{items.map((x, i) => { const [a, b] = two(x); return <span key={i} className={pop(i === on)}><small>{a}</small><b>{b}</b></span> })}</div><div className="ps-mini">{[24, 38, 30, 46, 34, 52, 44, 60].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div></div>
    case 'score': return <div className="ps-panel ps-score">{p.s && <small>{p.s}</small>}<div><span>{items[0]}</span><b className="pv-pop">{p.t}</b><span>{items[1]}</span></div>{p.b && <em>{p.b}</em>}</div>
    case 'bracket': return <div className="ps-bracket">{[0, 2].map((k) => <div key={k}>{[k, k + 1].map((i) => <span key={i} className={i === on ? 'on' : ''}>{items[i]}</span>)}</div>)}<svg viewBox="0 0 40 100" preserveAspectRatio="none"><path d="M0 14h12v22H0M0 64h12v22H0M12 25h14v50H12M26 50h14" /></svg><b className="pv-pop">{p.t ?? items[on]}</b></div>
    // ─── 자리 · 시간 ───
    case 'seat': { const c = p.n ?? 8, pick = p.items ? items.map(Number) : [on]; return <div className={`ps-seat${p.i ? ` ps-seat--${p.i}` : ''}`}>{p.s && <small>{p.s}</small>}<div style={{ gridTemplateColumns: `repeat(${c}, auto)` }}>{Array.from({ length: c * 5 }, (_, i) => <i key={i} className={`${pick.includes(i) ? 'on pv-pop' : (i * 7) % 5 === 1 ? 'x' : ''}${i % c === c / 2 ? ' gap' : ''}`} />)}</div>{p.t && <b>{p.t}</b>}</div> }
    case 'week': return <div className={`ps-panel ps-week ps-week--${p.i ?? 'dots'}`}>{(p.t || p.s) && <header><b>{p.t}</b>{p.s && <small>{p.s}</small>}</header>}<div>{(p.items ?? ['월', '화', '수', '목', '금', '토', '일']).map((x, i) => <span key={i} className={i === on ? 'on' : i < on ? 'past' : ''}><i className={i === on ? 'pv-pop' : ''} style={p.i === 'bars' ? { height: 14 + ((i * 17 + 9) % 34) } : undefined}>{p.i !== 'bars' && i <= on ? '✓' : ''}</i><small>{x}</small></span>)}</div></div>
    case 'vtl': return <div className="ps-vtl">{items.map((x, i) => { const [a, b] = two(x); return <div key={i} className={i < on ? 'done' : i === on ? 'on' : ''}><i className={i === on ? 'pv-pop' : ''} /><b>{a}</b>{b && <small>{b}</small>}</div> })}</div>
    case 'clock': { const v = p.n ?? 15; return <div className="pv-center ps-clock"><svg viewBox="0 0 76 76"><circle cx="38" cy="38" r="32" /><path className="w pv-fade" d={`M38 38V8A30 30 0 ${v > 30 ? 1 : 0} 1 ${(38 + 30 * Math.sin((v * Math.PI) / 30)).toFixed(1)} ${(38 - 30 * Math.cos((v * Math.PI) / 30)).toFixed(1)}Z`} /><path className="h" d={`M38 38L${(38 + 24 * Math.sin((v * Math.PI) / 30)).toFixed(1)} ${(38 - 24 * Math.cos((v * Math.PI) / 30)).toFixed(1)}`} /></svg><div><b className="pv-pop">{p.t}</b>{p.s && <small>{p.s}</small>}</div></div> }
    case 'arc': { const a = Math.PI * (1 - (p.n ?? 60) / 100); return <div className="ps-arc"><svg viewBox="0 0 190 78"><path d="M15 72a80 66 0 0 1 160 0" /><path className="g" d="M4 72h182" /></svg><span className="pv-pop" style={{ left: `${50 + 42 * Math.cos(a)}%`, top: 78 - 66 * Math.sin(a) }}>{p.i ?? '☀️'}</span><div><small>{p.t}</small><small>{p.s}</small></div></div> }
    // ─── 컴퓨터 · 휴대폰 화면 ───
    case 'win': return <div className={`ps-win ps-win--${p.i ?? 'mac'}`}><header className={p.b === 'title' ? 'hit pv-pop' : ''}><span className={`lights${p.b === 'lights' ? ' hit pv-pop' : ''}`}>{p.i === 'win' ? <>– ▢ ✕</> : <><i /><i /><i /></>}</span><b>{p.t}</b></header>{items.length > 0 && <nav className={p.b === 'bar' ? 'hit' : ''}>{items.map((x, i) => <span key={i} className={pop(i === p.on)}>{x}</span>)}</nav>}<Lines />{p.s && <em className={`pv-fade ${p.b ?? 'body'}`}>{p.s}</em>}</div>
    case 'desk': return <div className={`ps-desk ps-desk--${p.i ?? 'dock'}`}>{p.i === 'menu' ? <><header>{items.map((x, i) => <span key={i} className={i === on ? 'on' : ''}>{x}</span>)}</header>{p.s && <div className="drop pv-drop">{p.s.split('|').map((x, i) => <span key={i}>{x}</span>)}</div>}</> : <footer>{(items.length ? items : ['', '', '', '', '', '']).map((x, i) => <i key={i} className={pop(i === on)} style={{ background: x ? undefined : TONES[i] }}>{x}</i>)}{p.i === 'task' && <small>9:41</small>}</footer>}{p.t && <b className="pv-fade">{p.t}</b>}</div>
    case 'browser': return <div className="ps-br"><header>{(items.length ? items : ['새 탭']).map((x, i) => <span key={i} className={pop(i === on)}>{x}</span>)}</header><nav><i>‹</i><i>›</i><span>{p.i && <em>{p.i}</em>}{p.t ?? 'example.com'}</span><i>⋮</i></nav><Lines w={[72, 60]} />{p.s && <div className="ask pv-drop"><b>{p.s}</b>{p.b && <span className="pv-btn">{p.b}</span>}</div>}</div>
    case 'lock': return <div className="ps-lock"><small>{p.b ?? '12월 23일 수요일'}</small><b className="pv-fade">{p.t ?? '9:41'}</b>{p.s && <span className="pv-pop">{p.i && <i>{p.i}</i>}{p.s}</span>}</div>
    case 'mob': return <div className="ps-mob">{p.i === 'widget' && <b className="pv-pop">{p.t}</b>}<div>{Array.from({ length: p.i === 'widget' ? 8 : 12 }, (_, i) => <i key={i} className={i === p.on ? 'on pv-pop' : ''} style={{ background: TONES[i % 9] }}>{i === p.on ? p.s : ''}</i>)}</div>{p.t && p.i !== 'widget' && <small>{p.t}</small>}<footer>{[0, 1, 2, 3].map((i) => <i key={i} style={{ background: TONES[(i + 4) % 9] }} />)}</footer></div>
    case 'edge': return <div className={`ps-edge ps-edge--${p.i ?? 'top'}${p.b ? ' ps-edge--wide' : ''}`}><i className="hit pv-pop">{p.s}</i><Lines w={[80, 64, 72, 56]} />{p.t && <b className="pv-fade">{p.t}</b>}</div>
    case 'notif': return <div className="ps-notif">{(p.n ?? 1) > 1 && <><u /><u /></>}<div className="pv-drop"><i>{p.i ?? '🔔'}</i><div><b>{p.t}</b><small>{p.s}</small></div></div>{p.b && <nav className="pv-fade">{p.b.split('|').map((x, i) => <span key={i}>{x}</span>)}</nav>}</div>
    case 'split': return p.i === 'half' ? <div className="ps-panel ps-split ps-split--half">{items.map((x, i) => <main key={i} className={i === on ? 'hit' : ''}><b className={i === on ? 'pv-pop' : ''}>{x}</b><Lines w={[86, 70, 78]} /></main>)}</div>
      : <div className="ps-panel ps-split"><aside className={on === 0 ? 'hit' : ''}>{(items.length ? items : ['', '', '']).map((x, i) => x ? <span key={i} className={i === 0 ? 'pv-pop' : ''}>{x}</span> : <Bar key={i} w="80%" h={5} tone={3} />)}</aside><main className={on === 1 ? 'hit' : ''}>{on === 1 && p.t ? <b className="pv-pop">{p.t}</b> : null}<Lines w={[86, 70, 78]} /></main>{on === 2 && <aside className="r hit"><b className="pv-pop">{p.t}</b><Lines w={[90, 70]} /></aside>}</div>
    case 'kiosk': return <div className="ps-kiosk"><b>{p.t}</b><div>{items.map((x, i) => { const [a, b] = two(x); return <span key={i} className={pop(i === on)}>{b && <i>{a}</i>}{b ?? a}</span> })}</div>{p.b && <em>{p.b}</em>}</div>
    case 'pad': return <div className="ps-pad">{p.t && <b>{p.t}</b>}<div>{(p.items ?? ['1', '2', '3', '4', '5', '6', '7', '8', '9', '⌫', '0', '✓']).map((x, i) => <i key={i} className={pop(i === on)}>{x}</i>)}</div></div>
    // ─── 일 · 개발 · 디자인 ───
    case 'kanban': return <div className="ps-kan">{items.map((x, i) => <div key={i}><small>{x}</small>{i === on && <b className="pv-pop">{p.t}</b>}{Array.from({ length: [2, 1, 2][i % 3] - (i === on ? 1 : 0) }, (_, j) => <u key={j}><Bar w="70%" h={4} tone={3} /></u>)}</div>)}</div>
    case 'tree': return <div className="ps-panel ps-tree">{items.map((x, i) => <span key={i} className={i === on ? 'on pv-pop' : ''} style={{ paddingLeft: 8 + Number(x[0]) * 14 }}>{x.slice(1)}{i === on && p.s && <em>{p.s}</em>}</span>)}</div>
    case 'diff': return <div className="ps-panel ps-diff">{p.t && <header>{p.t}</header>}{items.map((x, i) => <code key={i} className={x[0] === '+' ? 'add pv-fade' : x[0] === '-' ? 'del pv-fade' : ''}>{x}</code>)}</div>
    case 'term': return <div className="ps-term"><header><i /><i /><i />{p.t && <small>{p.t}</small>}</header>{items.map((x, i) => <code key={i} className={`${x[0] === '✓' ? 'ok' : x[0] === '✕' ? 'no' : x[0] === '$' ? 'cmd' : ''}${i === items.length - 1 ? ' pv-fade' : ''}`}>{x}</code>)}</div>
    case 'flow': return <div className={`pv-center ps-flow${p.i === 'v' ? ' ps-flow--v' : ''}`}>{items.map((x, i) => <span key={i} className={i === on ? 'on pv-pop' : i < on ? 'done' : ''}>{x}</span>)}</div>
    case 'canvas': return <div className={`ps-canvas ps-canvas--${p.i ?? 'sel'}`}>
      {p.i === 'pen' ? <svg viewBox="0 0 150 90"><path className="h" d="M20 20 62 78M90 12l46 40" /><path d="M20 70C40 20 80 10 112 32" /><circle cx="20" cy="70" r="3" /><circle className="pv-pop" cx="112" cy="32" r="3.5" /><circle className="n" cx="62" cy="78" r="2.5" /><circle className="n" cx="136" cy="52" r="2.5" /></svg>
        : /guide$/.test(p.i ?? '') ? <><i className="o" /><i className="o b pv-pop" /><u /><em>{p.t}</em></>
          : p.i === 'ruler' ? <><u className="x" /><u className="y" /><i className="o pv-pop" /></>
            : p.i === 'people' ? <><i className="o" /><span className="who pv-pop">{p.t}</span></>
              : p.i === 'grid' ? <><i className="o pv-pop" /></>
                : p.i === 'gap' ? <div className="row"><i /><u className="pv-pop">{p.t}</u><i /><u /><i /></div>
                  : <div className="sel pv-pop"><b>{p.s}</b><q /><q /><q /><q /></div>}
      {p.t && !['guide', 'vguide', 'people', 'gap'].includes(p.i ?? '') && <small>{p.t}</small>}
    </div>
    case 'lens': return <div className="ps-canvas ps-lens"><Lines w={[88, 74, 82, 60, 78, 50]} /><b className="pv-pop">{p.t}</b></div>
    case 'space': return <div className={`ps-space ps-space--${p.i ?? 'pad'}`}><div>{['gap', 'near', 'cols'].includes(p.i ?? '') ? [0, 1, 2, 3].map((i) => <i key={i} />) : p.i === 'line' ? <p>글과 글 사이<br />줄 간격이에요</p> : <i>{p.s}</i>}</div><b className="pv-pop">{p.t}</b></div>
    case 'glyph': return <div className="pv-center ps-glyph"><b className="pv-pop">{p.i}</b><div><strong>{p.t}</strong>{p.s && <small>{p.s}</small>}</div></div>
    case 'shape': return <div className="pv-center pv-col ps-shape"><svg viewBox="0 0 64 64" className="pv-pop"><path d={p.i} /></svg>{p.t && <small>{p.t}</small>}</div>
    case 'swatch': return p.i === 'wheel'
      ? <div className="pv-center ps-hue"><span>{items.map((x, i) => <i key={i} className={i === on ? 'pv-pop' : ''} style={{ background: `hsl(${x} 75% 50%)`, transform: `rotate(${x}deg) translateY(-31px)` }} />)}</span>{p.t && <small>{p.t}</small>}</div>
      : <div className={`pv-center pv-col ps-sw ps-sw--${p.i ?? 'row'}`}><span style={p.i === 'grad' ? { background: items.length > 1 ? `linear-gradient(90deg, ${items.join(', ')})` : items[0] } : undefined}>{p.i !== 'grad' && items.map((x, i) => <i key={i} className={i === p.on ? 'on pv-pop' : ''} style={{ background: x }} />)}</span>{p.t && <b className="pv-fade">{p.t}</b>}{p.s && <small>{p.s}</small>}</div>
    case 'cursor': { const c = CURSORS[p.i ?? 'arrow'] ?? {}; return <div className="pv-center pv-col ps-cur">{p.i === 'ball' ? <i className="ps-ball pv-pop" /> : <svg viewBox="0 0 24 24" className={`pv-pop${c.big ? ' big' : ''}`} style={c.r ? { rotate: `${c.r}deg` } : undefined}>{c.d && <path className={c.dash ? 'dash' : 'fill'} d={c.d} />}{c.line && <><path className="halo" d={c.line} /><path className="line" d={c.line} /></>}{c.ring && <circle cx="18.5" cy="6" r="4" />}{c.hot && <circle className="hot" cx="5" cy="2.5" r="2.4" />}{c.badge && <text x="19" y="10">{c.badge === '⃠' ? '⊘' : c.badge}</text>}</svg>}{p.t && <small>{p.t}</small>}</div> }
    // ─── 종이 · 물건 ───
    case 'ticket': return <div className="ps-ticket pv-pop"><div><small>{p.s}</small><b>{p.t}</b>{p.b && <em>{p.b}</em>}</div><aside /></div>
    case 'receipt': return <div className="ps-receipt pv-drop"><small>{p.s}</small>{items.map((x, i) => { const [a, b] = two(x); return <p key={i}><span>{a}</span><span>{b}</span></p> })}<b><span>{p.b ?? '합계'}</span>{p.t}</b></div>
    case 'stamp': return <div className="ps-panel ps-stamp">{p.t && <header><b>{p.t}</b>{p.s && <small>{p.s}</small>}</header>}<div>{Array.from({ length: p.n ?? 10 }, (_, i) => <i key={i} className={i < on ? `on${i === on - 1 ? ' pv-pop' : ''}` : ''}>{i < on ? (p.i ?? '★') : i === (p.n ?? 10) - 1 ? '🎁' : ''}</i>)}</div></div>
    case 'wheel': return <div className="pv-center ps-wheel"><span className="pv-pop">{items.map((x, i) => <i key={i} style={{ rotate: `${i * 60 + 30}deg` }}>{x}</i>)}</span><u /><b>{p.t ?? 'GO'}</b></div>
    case 'flip': return <div className="pv-center ps-flip"><div><b>{p.t}</b><small>앞</small></div><div className="pv-pop"><b>{p.s}</b><small>뒤</small></div></div>
    case 'mail': return <div className="ps-panel ps-mail"><header><i>{p.i ?? '✉️'}</i><small>{p.s}</small></header><b>{p.t}</b>{items.length ? items.map((x, i) => <span key={i} className={i === on ? 'on pv-fade' : ''}>{x}</span>) : <Lines w={[90, 70]} />}{p.b && <span className="pv-btn pv-pop">{p.b}</span>}</div>
    case 'doc': return <div className={`ps-panel ps-doc ps-doc--${p.i ?? 'plain'}`}>{p.b && <small>{p.b}</small>}{p.t && <b className={p.s ? '' : 'pv-pop'}>{p.t}</b>}{p.i === 'img' && <i className="im" />}{p.s && <span className="hit pv-pop">{p.s}</span>}<Lines w={[94, 88, 72]} /></div>
    case 'person': return <div className="ps-panel ps-person"><header><i className={p.b ? undefined : 'pv-pop'}>{p.i ?? '🙂'}</i><div><b>{p.t}</b><small>{p.s}</small></div>{p.b && <span className="pv-btn pv-pop">{p.b}</span>}</header>{items.length > 0 && <div>{items.map((x, i) => { const [a, b] = two(x); return <span key={i} className={i === p.on ? 'on' : ''}><b>{b}</b><small>{a}</small></span> })}</div>}</div>
    // ─── 사진 · 영상 · 소리 ───
    case 'photo': return <div className={`ps-photo ps-photo--${p.i ?? 'grid'}`} style={{ ['--c' as string]: p.n ?? 4 }}>{Array.from({ length: (p.n ?? 4) * (p.i === 'one' ? 1 : 3) }, (_, i) => <i key={i} className={i === on ? 'on pv-pop' : ''} style={{ background: `linear-gradient(150deg, ${TONES[i % 9]}, ${TONES[(i + 3) % 9]})` }}>{i === on ? p.s : ''}</i>)}{p.t && <b>{p.t}</b>}</div>
    case 'shot': return <div className={`ps-shot ps-shot--${p.i ?? 'focus'}`}><i className="hit pv-pop" />{p.t && <b>{p.t}</b>}<footer>{(p.items ?? ['', '', '']).map((x, i) => <span key={i} className={`${i === on ? 'on' : ''}${p.i === 'none' && i === (p.items ? on : 1) ? ' pv-pop' : ''}`}>{x}</span>)}</footer></div>
    case 'live': return <div className="ps-live"><header><em>{p.t ?? 'LIVE'}</em>{p.s && <small>{p.s}</small>}</header><div>{items.map((x, i) => <span key={i} className={i === on ? 'on pv-pop' : ''}>{x}</span>)}</div>{p.b && <b className="pv-pop">{p.b}</b>}</div>
    case 'wave': return <div className="pv-center pv-col ps-wave"><div>{p.i && <span>{p.i}</span>}{Array.from({ length: 22 }, (_, i) => <i key={i} className={i < ((p.n ?? 50) * 22) / 100 ? 'on' : ''} style={{ height: 6 + ((i * 29 + (i % 4) * 17) % 30) }} />)}</div><b className="pv-fade">{p.t}</b>{p.s && <small>{p.s}</small>}</div>
    case 'speaker': return <div className="ps-spk"><div className="orb pv-pop" /><div><span className="me">{p.t}</span>{p.s && <span className="pv-fade">{p.s}</span>}</div></div>
    case 'xr': return <div className={`ps-xr ps-xr--${p.i ?? 'panel'}`}><i className="floor" /><div className="pv-pop">{p.t}</div><u />{p.s && <small>{p.s}</small>}</div>
    // ─── 지도 · 집 · 날씨 ───
    case 'pins': return <div className={`pv-map ps-pins${p.i ? ' ps-pins--dots' : ''}`}><i className="pv-road1" /><i className="pv-road2" />{items.map((x, i) => <span key={i} className={i === on ? 'on pv-pop' : ''} style={{ left: `${[24, 66, 40, 78][i]}%`, top: `${[26, 20, 62, 58][i]}%` }}>{x}</span>)}</div>
    case 'route': return <div className="pv-map ps-route"><i className="pv-road1" /><i className="pv-road2" /><svg viewBox="0 0 236 152"><path d="M34 118C70 118 60 60 104 62S150 40 196 34" /><circle cx="34" cy="118" r="5" /><circle cx="196" cy="34" r="5" /></svg><span className="pv-pop">{p.i ?? '🛵'}</span><div><b>{p.t}</b>{p.s && <small>{p.s}</small>}</div></div>
    case 'plan': return <div className="ps-plan">{items.map((x, i) => <span key={i} className={i === on ? 'on pv-pop' : ''}>{x}{i === on && p.t && <b>{p.t}</b>}</span>)}</div>
    case 'temp': return <div className="ps-panel ps-temp"><header><i className="pv-pop">{p.i ?? '☀️'}</i><b>{p.t}</b><small>{p.s}</small></header>{items.length > 0 && <div>{items.map((x, i) => { const [a, b] = two(x); return <span key={i} className={i === p.on ? 'on' : ''}><small>{a}</small>{b}</span> })}</div>}</div>
    case 'tile': return <div className="ps-tile">{items.map((x, i) => { const [a, b] = two(x); return <span key={i} className={pop(i === on)}><b>{a}</b>{b && <small>{b}</small>}</span> })}</div>
    // ─── 고르기 · 답하기 ───
    case 'likert': return <div className="ps-lik">{p.b && <b>{p.b}</b>}<div>{Array.from({ length: p.n ?? 5 }, (_, i) => <i key={i} className={pop(i === on)}>{items[i] ?? (p.i === 'num' ? i : i + 1)}</i>)}</div><footer><small>{p.t}</small><small>{p.s}</small></footer></div>
    case 'pair': return <div className="pv-center ps-pair">{items.slice(0, 2).map((x, i) => { const [a, b] = two(x); return <span key={i} className={p.on === undefined ? 'pv-fade' : pop(i === p.on)}><b>{a}</b>{b && <small>{b}</small>}</span> })}{p.t && <em>{p.t}</em>}</div>
    case 'emoji': return <div className="pv-center pv-col ps-emo"><div>{items.map((x, i) => <span key={i} className={pop(i === on)}>{x}</span>)}</div>{p.t && <small>{p.t}</small>}</div>
  }
  return null
}
