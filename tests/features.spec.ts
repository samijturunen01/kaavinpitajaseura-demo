import { expect, test } from '@playwright/test'
import { H1, ready, url } from './helpers'

test('membership form: validates, keeps input, and the demo sends nothing', async ({ page }) => {
  const requests: string[] = []
  page.on('request', (r) => {
    if (r.method() !== 'GET') requests.push(`${r.method()} ${r.url()}`)
  })
  await page.goto(url('jaseneksi/'))
  await ready(page)
  const form = page.getByRole('form', { name: 'Liittymislomake' })
  await form.getByRole('button', { name: 'Lähetä jäsenhakemus' }).click()
  // Error summary gets focus and lists the problems
  await expect(page.getByTestId('error-summary')).toBeFocused()
  await expect(page.getByTestId('error-summary')).toContainText(/Tarkista \d kohtaa ennen lähettämistä/)
  await expect(form.getByLabel('Etu- ja sukunimi')).toHaveAttribute('aria-invalid', 'true')
  await expect(form.getByLabel('Kotikunta')).toHaveAttribute('aria-invalid', 'true')

  await form.getByLabel('Etu- ja sukunimi').fill('Testi Henkilö')
  await form.getByLabel('Sähköposti').fill('ei-sahkoposti')
  await form.getByLabel('Kotikunta').fill('Kaavi')
  await form.getByRole('button', { name: 'Lähetä jäsenhakemus' }).click()
  await expect(form.getByLabel('Sähköposti')).toHaveAttribute('aria-invalid', 'true')
  // input is preserved after a validation error
  await expect(form.getByLabel('Etu- ja sukunimi')).toHaveValue('Testi Henkilö')

  await form.getByLabel('Sähköposti').fill('testi@esimerkki.fi')
  await form.getByLabel('Kesän tapahtumat Telkkämäellä').check()
  await form.getByRole('button', { name: 'Lähetä jäsenhakemus' }).click()
  await expect(page.getByRole('status')).toContainText('Demoversio – viestiä ei lähetetty.')
  await expect(page.getByRole('status')).toContainText('FI61 5096 0040 0003 29')
  expect(requests).toEqual([])
})

test('contact form: visit topics reveal date and group size; the demo sends nothing', async ({ page }) => {
  const requests: string[] = []
  page.on('request', (r) => {
    if (r.method() !== 'GET') requests.push(r.url())
  })
  await page.goto(url('yhteystiedot/'))
  await ready(page)
  const form = page.getByRole('form', { name: 'Yhteydenottolomake' })
  await expect(form.getByLabel('Ryhmän koko')).toHaveCount(0)
  await form.getByLabel('Mitä asiasi koskee?').selectOption('juutila')
  await expect(form.getByLabel('Ryhmän koko')).toBeVisible()
  await form.getByLabel('Nimi').fill('Testi Henkilö')
  await form.getByLabel('Puhelinnumero').fill('040 123 4567')
  await form.getByLabel('Viesti').fill('Haluaisimme tutustua valimomuseoon kesällä.')
  await form.getByRole('button', { name: 'Lähetä viesti' }).click()
  await expect(page.getByRole('status')).toContainText('Demoversio – viestiä ei lähetetty.')
  expect(requests).toEqual([])
})

test('map loads only on request and points to Eloaitta, Kaavintie 7', async ({ page }) => {
  await page.goto(url('yhteystiedot/'))
  await ready(page)
  await expect(page.locator('iframe')).toHaveCount(0)
  await page.getByRole('button', { name: 'Näytä kartta' }).click()
  const frame = page.locator('iframe[title^="Kartta: Kotiseutumuseo Eloaitta"]')
  await expect(frame).toHaveAttribute('src', /google\.com\/maps\?q=Eloaitta%2C%20Kaavintie%207%2C%2073600%20Kaavi/)
  await expect(page.getByRole('link', { name: /Avaa Google Mapsissa/ })).toHaveAttribute('href', /Kaavintie%207/)
})

test('every page is noindex, has the footer concept notice and no tracking scripts', async ({ page }) => {
  for (const p of ['', 'kohteet/telkkamaki/', 'jaseneksi/', 'yhteystiedot/']) {
    await page.goto(url(p))
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow')
    const notice = page.getByTestId('concept-demo')
    await expect(notice).toContainText('Konseptidemo')
    // the notice lives only in the footer
    expect(await page.locator('header :text("Konseptidemo"), main :text("Konseptidemo")').count()).toBe(0)
    const scripts = await page.locator('script[src]').evaluateAll((s) => s.map((x) => x.getAttribute('src')))
    expect(scripts.filter((s) => /googletagmanager|google-analytics|gtag|facebook|hotjar/.test(s ?? ''))).toEqual([])
  }
})

test('robots.txt lets crawlers see the noindex directive', async ({ request }) => {
  const res = await request.get(url('robots.txt'))
  expect(res.ok()).toBe(true)
  expect(await res.text()).toContain('Allow: /')
})

test('unknown URLs show the branded 404 page with a way back', async ({ page }) => {
  const res = await page.goto(url('ei-tallaista-sivua/'))
  expect(res?.status()).toBe(404)
  await expect(H1(page)).toHaveText(/Tähän oveen ei löytynyt avainta\./)
  await page.getByRole('link', { name: 'Etusivulle', exact: true }).click()
  await expect(H1(page)).toHaveText(/Kaavin perinne aukeaa yhdessä\./)
})
