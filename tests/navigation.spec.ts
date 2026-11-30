import { expect, test } from '@playwright/test'
import { CHAIR_PHONE, EMAIL, H1, isMobile, navLabels, openNav, PHONES, ready, routes, url, userClick } from './helpers'

test('"Etusivu" is the first main navigation item and the active page is highlighted', async ({ page }) => {
  await page.goto(url('yhdistys/'))
  await ready(page)
  const nav = await openNav(page)
  await expect(nav.getByRole('link').first()).toHaveText(/Etusivu/)
  for (const label of navLabels) await expect(nav.getByRole('link', { name: new RegExp(label) }).first()).toBeVisible()
  await expect(nav.locator('a[aria-current="page"]').first()).toHaveText(/Yhdistys/)
})

test('place pages mark "Kohteet" active in the desktop navigation', async ({ page }) => {
  test.skip(isMobile(page), 'desktop nav')
  await page.goto(url('kohteet/telkkamaki/'))
  await ready(page)
  const nav = page.getByRole('navigation', { name: 'Päävalikko' })
  await expect(nav.locator('a[aria-current="page"]')).toHaveText('Kohteet')
})

test('the wordmark links to the homepage', async ({ page }) => {
  await page.goto(url('yhdistys/'))
  await ready(page)
  await page.getByRole('link', { name: 'Kaavin Pitäjäseura ry – etusivulle' }).first().click()
  await expect(H1(page)).toHaveText(routes[0].h1)
})

test('main navigation opens destination pages at the top; back/forward restore the position', async ({ page }) => {
  await page.goto(url())
  await ready(page)
  await page.evaluate(() => window.scrollTo(0, 2400))
  await page.waitForTimeout(150)
  const nav = await openNav(page)
  await userClick(page, nav.getByRole('link', { name: /Yhdistys/ }).first())
  await expect(H1(page)).toHaveText(routes[7].h1)
  expect(await page.evaluate(() => window.scrollY)).toBe(0)
  // No transition curtain or blocking overlay
  expect(await page.locator('.fixed.inset-0:visible').count()).toBe(0)

  await page.goBack()
  await expect(H1(page)).toHaveText(routes[0].h1)
  await expect.poll(() => page.evaluate(() => Math.round(window.scrollY))).toBeGreaterThan(2000)
  await page.goForward()
  await expect(H1(page)).toHaveText(routes[7].h1)
})

test('hero CTA leads to the membership form; secondary CTA to the places', async ({ page }) => {
  await page.goto(url())
  await ready(page)
  const hero = page.locator('section[aria-labelledby="hero-title"]')
  await hero.getByRole('link', { name: 'Liity jäseneksi' }).click()
  await expect(H1(page)).toHaveText(routes[6].h1)
  await expect(page).toHaveURL(/\/jaseneksi\/?$/)
  await page.goBack()
  await hero.getByRole('link', { name: 'Tutustu kohteisiin' }).click()
  await expect(H1(page)).toHaveText(routes[1].h1)
})

test('"Kolme avainta": choosing a key opens that place; arrow keys move between keys', async ({ page }) => {
  await page.goto(url())
  await ready(page)
  const tabs = page.getByRole('tablist', { name: 'Seuran kohteet' })
  await tabs.getByRole('tab', { name: /Juutilan valimomuseo/ }).click()
  const panel = page.getByRole('tabpanel', { name: /Juutilan valimomuseo/ })
  await expect(panel).toBeVisible()
  await expect(panel.getByRole('heading', { level: 3 })).toHaveText('Juutilan valimomuseo')
  await page.keyboard.press('ArrowRight')
  await expect(tabs.getByRole('tab', { name: /Telkkämäen/ })).toHaveAttribute('aria-selected', 'true')
  await page.getByRole('tabpanel', { name: /Telkkämäen/ }).getByRole('link', { name: 'Tutustu kohteeseen' }).click()
  await expect(H1(page)).toHaveText(routes[4].h1)
})

test('direct links and refreshes of nested routes work', async ({ page }) => {
  await page.goto(url('kohteet/juutilan-valimomuseo/'))
  await ready(page)
  await page.reload()
  await ready(page)
  await expect(H1(page)).toHaveText(routes[3].h1)
  const res = await page.goto(url('kohteet/eloaitta'))
  expect(res?.status()).toBe(200)
  await expect(H1(page)).toHaveText(routes[2].h1)
})

test('links with a topic preselect the contact form topic and scroll to the form', async ({ page }) => {
  await page.goto(url('kohteet/juutilan-valimomuseo/'))
  await ready(page)
  await page.getByRole('link', { name: 'Kysy ryhmävierailusta viestillä' }).click()
  await expect(page).toHaveURL(/aihe=juutila#yhteydenotto$/)
  await expect(page.getByLabel('Mitä asiasi koskee?')).toHaveValue('juutila')
  await expect(page.locator('#yhteydenotto')).toBeInViewport()
})

test('click-to-call and email links use only verified contact details', async ({ page }) => {
  await page.goto(url('yhteystiedot/'))
  await ready(page)
  await expect(page.locator(`main a[href="${CHAIR_PHONE}"]`).first()).toBeVisible()
  const tels = await page.locator('a[href^="tel:"]').evaluateAll((as) => [...new Set(as.map((a) => a.getAttribute('href')))])
  for (const t of tels) expect(PHONES).toContain(t)
  const mails = await page.locator('a[href^="mailto:"]').evaluateAll((as) => [...new Set(as.map((a) => a.getAttribute('href')))])
  expect(mails).toEqual([EMAIL])
})

test('mobile menu: opens, closes with Escape and on navigation', async ({ page }) => {
  test.skip(!isMobile(page), 'mobile only')
  await page.goto(url())
  await ready(page)
  const btn = page.getByRole('button', { name: 'Avaa valikko' })
  await btn.click()
  const nav = page.getByRole('navigation', { name: 'Mobiilivalikko' })
  await expect(nav).toBeVisible()
  await expect(nav.getByRole('link').first()).toHaveText(/Etusivu/)
  await page.keyboard.press('Escape')
  await expect(nav).toBeHidden()
  await expect(btn).toBeFocused()
  await btn.click()
  await nav.getByRole('link', { name: /Tapahtumat/ }).click()
  await expect(nav).toBeHidden()
  await expect(H1(page)).toHaveText(routes[5].h1)
  expect(await page.evaluate(() => window.scrollY)).toBe(0)
})

test('mobile action bar appears after the first screen and is omitted on the membership page', async ({ page }) => {
  test.skip(!isMobile(page), 'mobile only')
  await page.goto(url('kohteet/'))
  await ready(page)
  const bar = page.getByTestId('mobile-bar')
  await expect(bar).toHaveAttribute('aria-hidden', 'true')
  await page.evaluate(() => window.scrollTo(0, 1600))
  await expect(bar).not.toHaveAttribute('aria-hidden', 'true')
  await expect(bar.getByRole('link', { name: /Soita/ })).toHaveAttribute('href', CHAIR_PHONE)
  await bar.getByRole('link', { name: /Liity jäseneksi/ }).click()
  await expect(H1(page)).toHaveText(routes[6].h1)
  await expect(page.getByTestId('mobile-bar')).toHaveCount(0)
})
