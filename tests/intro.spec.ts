import { expect, test, type Page } from '@playwright/test'
import { H1, hasIntro, openNav, ready, routes, url } from './helpers'

const doorDisplay = (page: Page) => page.locator('.door').evaluate((el) => getComputedStyle(el).display)

test('intro plays on every fresh homepage load and refresh, and content is usable at once', async ({ page }) => {
  await page.goto(url())
  expect(await hasIntro(page)).toBe(true)
  // H1 and primary CTA are visible immediately – the intro never blocks the page
  await expect(H1(page)).toBeVisible()
  await expect(page.locator('section[aria-labelledby="hero-title"]').getByRole('link', { name: 'Liity jäseneksi' })).toBeVisible()
  await ready(page)
  await expect.poll(() => hasIntro(page), { timeout: 6000 }).toBe(false)
  expect(await doorDisplay(page)).toBe('none')

  await page.reload()
  expect(await hasIntro(page)).toBe(true)
})

test('intro really animates: the plank door covers the photo and the keys are arriving shortly after load', async ({ page }) => {
  await page.goto(url(), { waitUntil: 'commit' })
  await page.waitForSelector('.door', { state: 'attached' })
  await page.waitForTimeout(200)
  expect(await doorDisplay(page)).toBe('block')
  const keyAnim = await page.locator('.door-key').first().evaluate((el) => getComputedStyle(el).animationName)
  expect(keyAnim).toContain('key-in')
  const letterAnim = await page.locator('header .wordmark-intro use').first().evaluate((el) => getComputedStyle(el).animationName)
  expect(letterAnim).toBe('letter-in')
})

test('intro does not replay when returning to the homepage via in-app navigation', async ({ page }) => {
  await page.goto(url('yhdistys/'))
  await ready(page)
  expect(await hasIntro(page)).toBe(false)
  const nav = await openNav(page)
  await nav.getByRole('link', { name: /Etusivu/ }).first().click()
  await expect(H1(page)).toHaveText(routes[0].h1)
  expect(await hasIntro(page)).toBe(false)
  expect(await doorDisplay(page)).toBe('none')

  // start on the homepage, leave during the intro and come back
  await page.goto(url())
  await ready(page)
  const nav2 = await openNav(page)
  await nav2.getByRole('link', { name: /Kohteet/ }).first().click()
  await expect(H1(page)).toHaveText(routes[1].h1)
  await page.goBack()
  await expect(H1(page)).toHaveText(routes[0].h1)
  expect(await hasIntro(page)).toBe(false)
  expect(await doorDisplay(page)).toBe('none')
})

test('the intro only runs on the homepage', async ({ page }) => {
  await page.goto(url('kohteet/'))
  expect(await hasIntro(page)).toBe(false)
})

test('reduced motion: no intro, everything in its final state', async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: 'reduce' })
  const page = await ctx.newPage()
  await page.goto(url())
  expect(await hasIntro(page)).toBe(false)
  expect(await doorDisplay(page)).toBe('none')
  await ctx.close()
})

test('without JavaScript the prerendered page shows content in its final state', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false })
  const page = await ctx.newPage()
  await page.goto(url())
  await expect(H1(page)).toHaveText(routes[0].h1)
  expect(await page.evaluate(() => document.documentElement.className)).toBe('')
  await ctx.close()
})
