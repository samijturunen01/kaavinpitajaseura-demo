// QA helper: lists elements that extend past the viewport. Usage: node scripts/qa/overflow-scan.mjs <route> [width]
import { chromium } from '@playwright/test'
const [route = '', w = '360'] = process.argv.slice(2)
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: Number(w), height: 800 } })
await page.goto(`http://127.0.0.1:4361/kaavinpitajaseura-demo/${route}`)
await page.waitForTimeout(800)
const res = await page.evaluate(() => {
  const vw = document.documentElement.clientWidth
  return [...document.querySelectorAll('body *')]
    .map((el) => ({ el, r: el.getBoundingClientRect() }))
    .filter(({ r }) => r.right > vw + 0.5 && r.width > 0)
    .slice(0, 15)
    .map(({ el, r }) => `${el.tagName.toLowerCase()}.${String(el.className).slice(0, 80)} right=${Math.round(r.right)} w=${Math.round(r.width)}`)
})
console.log(res.join('\n') || 'none')
await browser.close()
