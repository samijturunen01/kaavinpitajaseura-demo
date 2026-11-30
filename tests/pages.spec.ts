import { expect, test } from '@playwright/test'
import { H1, ready, routes, scrollThrough, url } from './helpers'

test('every route renders its own H1, title and description without console errors', async ({ page }) => {
  const titles = new Set<string>()
  const descriptions = new Set<string>()
  for (const r of routes) {
    const errors: string[] = []
    page.on('pageerror', (e) => errors.push(String(e)))
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
    const res = await page.goto(url(r.path))
    expect(res?.status(), r.path).toBe(200)
    await ready(page)
    await expect(H1(page)).toHaveText(r.h1)
    await expect(H1(page)).toHaveCount(1)
    titles.add(await page.title())
    descriptions.add((await page.locator('meta[name="description"]').getAttribute('content')) ?? '')
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1)
    expect(errors, r.path).toEqual([])
    page.removeAllListeners('pageerror')
    page.removeAllListeners('console')
  }
  expect(titles.size).toBe(routes.length)
  expect(descriptions.size).toBe(routes.length)
})

test('all images load and have alt text; no horizontal overflow', async ({ page }) => {
  for (const r of routes) {
    await page.goto(url(r.path))
    await ready(page)
    await scrollThrough(page)
    await page.evaluate(() => Promise.all([...document.images].map((i) => (i.loading = 'eager', i.complete ? 0 : new Promise((res) => ((i.onload = res), (i.onerror = res)))))))
    const broken = await page.evaluate(() => [...document.images].filter((i) => !i.naturalWidth).map((i) => i.currentSrc || i.src))
    expect(broken, r.path).toEqual([])
    const noAlt = await page.evaluate(() => [...document.images].filter((i) => !i.hasAttribute('alt')).map((i) => i.src))
    expect(noAlt, r.path).toEqual([])
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    expect(overflow, r.path).toBeLessThanOrEqual(0)
  }
})

for (const width of [360, 390, 768, 1024]) {
  test(`no horizontal overflow at ${width}px`, async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width, height: 900 } })
    const page = await ctx.newPage()
    for (const r of routes) {
      await page.goto(url(r.path))
      await ready(page)
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
      expect(overflow, `${r.path} @ ${width}`).toBeLessThanOrEqual(0)
    }
    await ctx.close()
  })
}

test('internal links all resolve to existing pages', async ({ page, request }) => {
  const seen = new Set<string>()
  for (const r of routes) {
    await page.goto(url(r.path))
    const hrefs = await page.locator('a[href^="/kaavinpitajaseura-demo/"]').evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).pathname))
    hrefs.forEach((h) => seen.add(h))
  }
  for (const h of seen) {
    const res = await request.get(h)
    expect(res.status(), h).toBe(200)
  }
})
