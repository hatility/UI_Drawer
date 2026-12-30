// 사전의 서랍을 하나씩 열고 ‘더 보기’를 끝까지 눌러 카드를 모두 펼쳐요 (check-cards · readable · thumbs 가 함께 써요)
export async function eachDrawer(page, base, fn) {
  await page.goto(base + '#/dict'); await page.waitForTimeout(1200)
  const [drawers, total] = await page.evaluate(async () => { const { DRAWERS, ENTRIES } = await import('/src/data.ts'); return [DRAWERS.map((d) => d.id), ENTRIES.length] })
  const seen = new Set()
  for (const id of drawers) {
    await page.evaluate((id) => { location.hash = `#/dict/${id}` }, id); await page.waitForTimeout(350)
    while (await page.evaluate(() => { const m = document.querySelector('.main .more-btn'); m?.click(); return !!m })) await page.waitForTimeout(150)
    for (const c of await page.$$eval('.main .ec[data-card]', (l) => l.map((x) => x.dataset.card))) seen.add(c)
    await fn(id)
  }
  if (seen.size !== total) throw new Error(`카드 ${total}장 가운데 ${seen.size}장만 봤어요`)
  return total
}
