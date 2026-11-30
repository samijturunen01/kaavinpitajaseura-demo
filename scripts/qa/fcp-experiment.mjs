// QA helper: FCP under the mobile lab profile with optional CSS overrides / blocked fonts.
import { chromium } from '@playwright/test'
const url = process.argv[2]
const variants = {
  baseline: { css: '', blockFonts: false },
  noGrain: { css: '.paper-grain{background-image:none!important}', blockFonts: false },
  noFonts: { css: '', blockFonts: true },
  noShadows: { css: '*{box-shadow:none!important;text-shadow:none!important}', blockFonts: false },
}
const b = await chromium.launch()
for (const [name, v] of Object.entries(variants)) {
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, javaScriptEnabled: false })
  const p = await ctx.newPage()
  if (v.blockFonts) await p.route(/\.woff2?$/, (r) => r.abort())
  if (v.css)
    await p.route(/\.css$/, async (r) => {
      const res = await r.fetch()
      await r.fulfill({ response: res, body: (await res.text()) + v.css })
    })
  const cdp = await ctx.newCDPSession(p)
  await cdp.send('Network.enable')
  await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: (1.6 * 1024 * 1024) / 8, uploadThroughput: (750 * 1024) / 8 })
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 })
  await p.goto(url, { waitUntil: 'load' })
  await p.waitForTimeout(600)
  const fcp = await p.evaluate(() => performance.getEntriesByName('first-contentful-paint')[0]?.startTime)
  console.log(name.padEnd(10), Math.round(fcp))
  await ctx.close()
}
await b.close()
