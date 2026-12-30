// 화면 하나에서 넘침 · 잘림 · 찌그러짐 · 겹침을 찾아요 (브라우저 안에서 돌아요. audit 이 써요)
export const probe = () => {
  const out = []
  const SKIP = 'details:not([open]) > :not(summary),details:not([open]) > :not(summary) *,[inert],[aria-hidden="true"],.pv,.ss-stage,.sheet:not(.on),.scrim,.sr-only,.pg-body,.site,.mb,.ss-phone,.hs,.ls,.bs,.ts,.gs,svg'
  const vis = (el) => { const r = el.getBoundingClientRect(), s = getComputedStyle(el); return r.width > 1.5 && r.height > 1.5 && s.visibility !== 'hidden' && +s.opacity !== 0 && !el.closest(SKIP) }
  const nm = (el) => `${el.tagName.toLowerCase()}${el.classList.length ? '.' + [...el.classList].slice(0, 2).join('.') : ''}`
  const tx = (el) => (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 18)
  const vw = document.documentElement.clientWidth
  if (document.documentElement.scrollWidth > vw + 1) out.push(`페이지가 가로로 넘침 ${document.documentElement.scrollWidth - vw}px`)
  const top = [...document.querySelectorAll('dialog[open]')].pop()
  const all = [...(top ?? document.body).querySelectorAll('*')].filter(vis)
  for (const el of all) {
    const s = getComputedStyle(el), r = el.getBoundingClientRect()
    // 옆으로 밀어야 보이는 줄
    if (/auto|scroll/.test(s.overflowX) && el.scrollWidth > el.clientWidth + 3) out.push(`밀어야 보이는 줄 ${nm(el)} +${el.scrollWidth - el.clientWidth}px`)
    // 칸 밖으로 나간 아이
    const boxy = (s.backgroundColor !== 'rgba(0, 0, 0, 0)' || s.boxShadow !== 'none' || parseFloat(s.borderTopWidth) > 0) && s.overflowX === 'visible' && s.position !== 'fixed'
    if (boxy) for (const c of el.children) {
      if (!vis(c) || c.matches('.btn-text')) continue
      const cs = getComputedStyle(c); if (/absolute|fixed/.test(cs.position)) continue
      const q = c.getBoundingClientRect()
      const o = Math.max(r.left - q.left, q.right - r.right)
      if (o > 2) { out.push(`칸 밖으로 ${nm(el)} > ${nm(c)} ${Math.round(o)}px “${tx(c)}”`); break }
    }
    // 글자가 잘림 (말줄임 없이)
    if (s.overflowX === 'hidden' && s.textOverflow !== 'ellipsis' && el.scrollWidth > el.clientWidth + 2 && el.children.length === 0 && el.textContent.trim()) out.push(`글자 잘림 ${nm(el)} “${tx(el)}”`)
    // 찌그러진 글자: 한두 글자씩 줄바꿈
    if (el.matches('a,button,b,span,small,label,h1,h2,h3,dt,dd,li,th,td,p')) for (const n of el.childNodes) {
      const t = n.nodeType === 3 ? n.textContent.trim() : ''; if (t.length < 3) continue
      const g = document.createRange(); g.selectNodeContents(n)
      const lines = new Set([...g.getClientRects()].filter((q) => q.width > 1).map((q) => Math.round(q.top))).size
      if (lines > 1 && t.length / lines < 3) out.push(`찌그러진 글자 ${nm(el)} ${lines}줄 “${tx(el)}”`)
    }
  }
  // 누르는 것끼리 겹침 (스크롤 칸에 가려진 부분은 빼고 보이는 만큼만 재요)
  const seen = (el) => { let { left, right, top, bottom } = el.getBoundingClientRect(); for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) if (getComputedStyle(p).overflowY !== 'visible') { const q = p.getBoundingClientRect(); left = Math.max(left, q.left); right = Math.min(right, q.right); top = Math.max(top, q.top); bottom = Math.min(bottom, q.bottom) } return { left, right, top, bottom } }
  const hit = all.filter((e) => e.matches('button,a[href],input,select,textarea') && getComputedStyle(e).position !== 'fixed' && !e.closest('.rail,.topbar,.cmp-tray,.sheet,.dict-bar'))
  for (let i = 0; i < hit.length; i++) { const a = seen(hit[i]); for (let j = i + 1; j < Math.min(hit.length, i + 14); j++) { if (hit[i].contains(hit[j]) || hit[j].contains(hit[i])) continue; const b = seen(hit[j]); const w = Math.min(a.right, b.right) - Math.max(a.left, b.left), h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top); if (w > 6 && h > 6) out.push(`겹침 ${nm(hit[i])} “${tx(hit[i])}” × ${nm(hit[j])} “${tx(hit[j])}” ${Math.round(w)}×${Math.round(h)}`) } }
  return [...new Set(out)]
}
