// QA helper: resource waterfall under the perf-lab mobile profile. Usage: node scripts/qa/waterfall.mjs <url>
import { chromium } from '@playwright/test'
const browser = await chromium.launch()
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true })
const page = await ctx.newPage()
const cdp = await ctx.newCDPSession(page)
await cdp.send('Network.enable')
await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: (1.6 * 1024 * 1024) / 8, uploadThroughput: (750 * 1024) / 8 })
await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 })
await page.goto(process.argv[2], { waitUntil: 'load' })
await page.waitForTimeout(1500)
const out = await page.evaluate(() => {
  const fcp = performance.getEntriesByName('first-contentful-paint')[0]?.startTime
  const nav = performance.getEntriesByType('navigation')[0]
  const rs = performance.getEntriesByType('resource').map((r) => `${Math.round(r.startTime).toString().padStart(5)} → ${Math.round(r.responseEnd).toString().padStart(5)}  ${(r.transferSize / 1024).toFixed(0).padStart(4)}kB  ${r.name.split('/').pop().slice(0, 60)}`)
  return [`FCP ${Math.round(fcp)}  html ${Math.round(nav.responseEnd)} (${(nav.transferSize / 1024).toFixed(0)}kB) domInteractive ${Math.round(nav.domInteractive)}`, ...rs]
})
console.log(out.join('\n'))
await browser.close()
