// 카드 썸네일 자동 촬영: npm run thumbs [-- 개수] (개발 서버가 켜져 있어야 해요)
// 사전 화면의 카드 그림을 한 장씩 찍어 개발/docs/cards/<카드 id>.png 로 (공유 이미지 · 발표 자료용, 깃허브에는 안 올려요)
// 움직임 줄이기로 찍어서 멈춘 장면이에요.
import { chromium } from 'playwright-core'
import { eachDrawer } from './cards.mjs'
import { mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const LIMIT = Number(process.argv.find((a) => /^\d+$/.test(a))) || Infinity
const BASE = process.argv.find((a) => a.startsWith('http')) || 'http://localhost:5180/'
const OUT = fileURLToPath(new URL('../../docs/cards/', import.meta.url))
mkdirSync(OUT, { recursive: true })

const browser = await chromium.launch({ channel: 'chrome' }).catch(() => chromium.launch())
const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 2, reducedMotion: 'reduce' })
// 같은 카드가 두 서랍에 있으면 한 번만
const done = new Set()
await eachDrawer(page, BASE, async () => {
  for (const id of await page.$$eval('.main .ec[data-card]', (els) => els.map((e) => e.dataset.card))) {
    if (done.has(id) || done.size >= LIMIT) continue
    done.add(id)
    const pv = page.locator(`.main .ec[data-card="${id}"] .ec-pv`).first()
    await pv.scrollIntoViewIfNeeded()
    await pv.screenshot({ path: `${OUT}${id}.png`, animations: 'disabled' })
    if (done.size % 200 === 0) console.log(`… ${done.size}장`)
  }
})
await browser.close()
console.log(`✓ 썸네일 ${done.size}장 → ${OUT}`)
