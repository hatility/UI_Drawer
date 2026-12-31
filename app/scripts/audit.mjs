// 사이트 전체 점검: npm run audit (개발 서버가 켜져 있어야 해요)
// 모든 화면을 PC(1440 · 1024) · 태블릿(768) · 휴대폰(390 · 360 · 320) · 다크 모드로 열어서 이런 것을 찾아요.
//  콘솔 오류 · 넘치거나 찌그러지거나 겹친 곳(probe.mjs) · 이름 없는 버튼과 링크 · 글자가 잘린 버튼 · 너무 작은 누르는 곳(휴대폰)
//  · 겹친 id · 설명 없는 그림
// 휴대폰 · 태블릿 화면(/m/)은 따로 휴대폰 셋 · 눕힌 휴대폰 · 태블릿 둘 · 다크 모드로 봐요. 손가락 기기에서 PC 화면을 고른 경우도 보려고 앞의 것도 그대로 둬요.
import { chromium } from 'playwright-core'
import { probe } from './probe.mjs'

const BASE = process.argv.find((a) => a.startsWith('http')) || 'http://localhost:5180/'
const ROUTES = ['#/', '#/dict', '#/dict/feedback', '#/dict/price', '#/dict/bank', '#/dict/symbol', '#/w/snackbar', '#/learn/compare', '#/learn/course', '#/learn/misname', '#/learn/fix', '#/learn/quiz', '#/learn/speed', '#/learn/reverse', '#/learn/find', '#/learn/spot',
  '#/learn/wrong', '#/vs/modal/bottom-sheet', '#/vs/tooltip/popover', '#/annotate', '#/play', '#/tags', '#/mine', '#/compare', '#/news', '#/about', '#/drawers', '#/find', '#/find/in', '#/review', '#/audit', '#/test', '#/share/%7B%22n%22%3A%22a%22%2C%22i%22%3A%5B%22toast%22%5D%7D', '#/dict?q']
const M_ROUTES = ['#/', '#/dict/price', '#/w/snackbar', '#/w/fine-print', '#/learn', '#/mine', '#/mine/all', '#/play', '#/learn/course', '#/learn/quiz', '#/compare', '#/vs/modal/bottom-sheet', '#/tags', '#/news', '#/about', '#/drawers', '#/find', '#/find/in', '#/review']
const SITES = ['bakery', 'community', 'bank', 'messenger', 'shop', 'booking', 'join', 'admin', 'delivery', 'music', 'docs', 'route', 'app']
const problems = []
const add = (where, what) => problems.push(`${where} · ${what}`)

const browser = await chromium.launch({ channel: 'chrome' }).catch(() => chromium.launch())
for (const [w, h, dark, m] of [[1440, 900], [1024, 800], [768, 1024], [390, 844], [360, 740], [320, 568], [390, 844, true],
  [390, 844, false, true], [360, 740, false, true], [320, 568, false, true], [844, 390, false, true], [820, 1180, false, true], [1180, 820, false, true], [390, 844, true, true]]) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, colorScheme: dark ? 'dark' : 'light', hasTouch: m || w < 500, isMobile: m || w < 500 })
  const tag = `${m ? '/m ' : ''}${w}${dark ? ' 다크' : ''}`
  await page.addInitScript((s) => localStorage.setItem('ui-drawer-screen', s), m ? 'm' : 'pc')
  page.on('pageerror', (e) => add(`${tag} ${page.url().split('#')[1]}`, `오류: ${e.message}`))
  page.on('console', (m) => { if (m.type() === 'error') add(`${tag} ${page.url().split('#')[1]}`, `콘솔: ${m.text().slice(0, 160)}`) })
  await page.addInitScript(() => { localStorage.setItem('ui-drawer-guide-seen', '1'); localStorage.setItem('ui-drawer-welcome-seen', '1') })
  const check = async (where) => {
    const found = await page.evaluate((mobile) => {
      const out = []
      const vis = (el) => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && !el.closest('[inert],[aria-hidden="true"],.pv,.ss-stage,.ec-pv,.sheet:not(.on)') }
      const name = (el) => (el.getAttribute('aria-label') || el.getAttribute('title') || el.textContent || el.querySelector('img')?.alt || '').trim()
      for (const el of document.querySelectorAll('button, a[href], [role=button], [role=tab], [role=radio], input:not([type=hidden]), select')) {
        if (!vis(el)) continue
        const r = el.getBoundingClientRect()
        const label = name(el) || (el.id && document.querySelector(`label[for="${el.id}"]`)?.textContent) || el.closest('label')?.textContent || el.getAttribute('placeholder')
        if (!label) out.push(`이름 없는 ${el.tagName.toLowerCase()} .${[...el.classList].join('.')}`)
        if (el.matches('button, a, [role=tab], [role=radio]') && getComputedStyle(el).whiteSpace !== 'normal' && el.scrollWidth > el.clientWidth + 2 && getComputedStyle(el).overflow !== 'visible') out.push(`글자 잘림 “${name(el).slice(0, 20)}”`)
        if (mobile && (r.width < 24 || r.height < 24) && !el.closest('.site, .mb, .pg-body, .ss-phone, label') && !(el.closest('p, li') && el.tagName === 'A')) out.push(`누르는 곳이 작음 ${Math.round(r.width)}×${Math.round(r.height)} “${name(el).slice(0, 16)}”`)
      }
      // 글자가 칸 밖으로 넘친 제목 · 문단
      for (const el of document.querySelectorAll('h1, h2, h3, p, b, small, span')) {
        if (!vis(el) || !el.textContent.trim() || el.children.length > 2 || el.matches('.lbl')) continue
        const s = getComputedStyle(el)
        if (s.overflow === 'hidden' && s.textOverflow !== 'ellipsis' && el.scrollWidth > el.clientWidth + 2 && !el.closest('.mu-title, .site, .pg-body, .sr-only')) out.push(`글자가 칸을 넘음 “${el.textContent.trim().slice(0, 24)}”`)
      }
      // 상자가 넘친 것을 가려서 화면 폭으로는 안 보이는 넘침 (첫 화면 배너 · 체험 사이트 안쪽)
      for (const el of document.querySelectorAll('.hh, .pg-scroll, .site-scroll, .site-bar, .pg-header-in')) if (el.scrollWidth > el.clientWidth + 2) out.push(`안에서 옆으로 넘침 .${el.classList[0]} ${el.scrollWidth - el.clientWidth}px`)
      const ids = [...document.querySelectorAll('[id]')].map((e) => e.id); const dup = ids.filter((x, i) => ids.indexOf(x) !== i)
      if (dup.length) out.push(`겹친 id: ${[...new Set(dup)].slice(0, 5).join(', ')}`)
      for (const img of document.querySelectorAll('img:not([alt])')) if (vis(img)) out.push('설명(alt) 없는 그림')
      return [...new Set(out)].slice(0, 12)
    }, m || w < 500)
    for (const f of [...found, ...await page.evaluate(probe)]) add(where, f)
  }
  if (dark) await page.addInitScript(() => localStorage.setItem('ui-drawer-prefs', JSON.stringify({ theme: 'dark' })))
  if (m) {
    for (const r of M_ROUTES) {
      await page.goto(`${BASE}m/${r}`); await page.waitForTimeout(1000); await check(`${tag} ${r}`)
      if (r === '#/dict/price') { await page.locator('.m-now').click(); await page.waitForTimeout(400); await check(`${tag} 서랍 고르기 창`) }
      if (r.startsWith('#/w/')) { for (const f of await page.locator('.m-fold summary').all()) await f.click(); await check(`${tag} ${r} 다 펼침`) }
      if (r === '#/learn') { await page.locator('.m-opts button').first().click(); await check(`${tag} ${r} 답 고름`) }
    }
    await page.close(); continue
  }
  for (const r of ROUTES) {
    await page.goto(BASE + r.replace('#/dict?q', '#/dict'))
    await page.waitForTimeout(r.startsWith('#/play') || r.startsWith('#/w/') ? 1500 : 900)
    if (r === '#/dict?q') { await page.fill('.searchbar input', '없는말없는말'); await page.waitForTimeout(400) }
    await check(`${tag} ${r}`)
    if (r === '#/dict/price' && w < 1100) { await page.locator('.dpick').click(); await page.waitForTimeout(300); await check(`${tag} 서랍 고르기 창`); await page.keyboard.press('Escape') }
    if (r === '#/w/snackbar') for (const t of ['만들기', '더 알기']) { await page.getByRole('tab', { name: t }).click(); await page.waitForTimeout(200); await check(`${tag} ${r} ${t}`) }
    if (r === '#/mine') for (const t of ['기록', '설정']) { await page.getByRole('tab', { name: t }).click(); await page.waitForTimeout(200); await check(`${tag} ${r} ${t}`) }
  }
  for (const s of SITES) {
    await page.goto(BASE + '#/play'); await page.waitForTimeout(900)
    await page.selectOption('.pg-site-pick select', s); await page.waitForTimeout(700)
    await check(`${tag} 체험관 ${s}`)
  }
  await page.close()
}
await browser.close()
console.log(problems.length ? problems.join('\n') : '문제 없음')
console.log(`\n${problems.length}건`)
