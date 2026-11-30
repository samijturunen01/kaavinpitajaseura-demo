import type { Locator, Page } from '@playwright/test'

export const BASE = '/kaavinpitajaseura-demo/'
export const url = (p = '') => `${BASE}${p}`

export const routes = [
  { path: '', h1: /Kaavin perinne aukeaa yhdessä\./ },
  { path: 'kohteet/', h1: /Kolme ovea kaavilaiseen perinteeseen\./ },
  { path: 'kohteet/eloaitta/', h1: /Kotiseutumuseo Eloaitta/ },
  { path: 'kohteet/juutilan-valimomuseo/', h1: /Juutilan valimomuseo/ },
  { path: 'kohteet/telkkamaki/', h1: /Telkkämäen kaskiperinnetila/ },
  { path: 'tapahtumat/', h1: /Kesä, joka toistuu vuodesta toiseen\./ },
  { path: 'jaseneksi/', h1: /Liity jäseneksi – 10 € vuodessa\./ },
  { path: 'yhdistys/', h1: /Kaavin perinnetyötä vuodesta 1965\./ },
  { path: 'yhteystiedot/', h1: /Soita, kirjoita tai tule käymään\./ },
  { path: 'kuvalahteet/', h1: /Kuvat ja käyttöoikeudet/ },
]

export const navLabels = ['Etusivu', 'Kohteet', 'Tapahtumat', 'Yhdistys', 'Yhteystiedot']

/** Verified numbers (kaavi.fi): chair, secretary, Juutila guide, Eloaitta (summer). */
export const PHONES = ['tel:+358407060882', 'tel:+358405080839', 'tel:+358451013131', 'tel:+358405420233']
export const CHAIR_PHONE = PHONES[0]
export const EMAIL = 'mailto:marjaleka@gmail.com'

export const isMobile = (page: Page) => (page.viewportSize()?.width ?? 1440) < 1024

/** Wait until the app has hydrated. */
export const ready = (page: Page) => page.waitForFunction(() => (window as unknown as { __kpReady?: boolean }).__kpReady === true)

export async function openNav(page: Page) {
  if (isMobile(page)) {
    await userClick(page, page.getByRole('button', { name: 'Avaa valikko' }))
    const nav = page.getByRole('navigation', { name: 'Mobiilivalikko' })
    await nav.waitFor()
    return nav
  }
  return page.getByRole('navigation', { name: 'Päävalikko' })
}

export const hasIntro = (page: Page) => page.evaluate(() => document.documentElement.classList.contains('intro'))

export const H1 = (page: Page) => page.getByRole('heading', { level: 1 })

/**
 * Click like a user: at the element's current position, without Playwright's scroll-into-view
 * (which moves the page when the target sits in a sticky header and would distort scroll tests).
 */
export async function userClick(page: Page, locator: Locator) {
  const box = (await locator.boundingBox())!
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2)
}

/** Scroll through the page so lazy images and reveals run, then return to the top. */
export async function scrollThrough(page: Page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      window.scrollTo(0, y)
      await new Promise((res) => setTimeout(res, 40))
    }
    window.scrollTo(0, 0)
  })
}
