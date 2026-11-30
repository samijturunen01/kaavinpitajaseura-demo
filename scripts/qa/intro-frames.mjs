/**
 * QA helper: screenshots of the homepage intro at fixed moments (serve dist first).
 * Usage: node scripts/qa/intro-frames.mjs <outDir> [width=1440] [times=300,900,1300,1700,2300]
 */
import { chromium } from '@playwright/test'
import fs from 'node:fs/promises'

const [outDir = 'shots', widthArg = '1440', timesArg = '300,900,1300,1700,2300'] = process.argv.slice(2)
const base = process.env.BASE || 'http://127.0.0.1:4361/kaavinpitajaseura-demo/'
await fs.mkdir(outDir, { recursive: true })
const w = Number(widthArg)
const browser = await chromium.launch()
for (const t of timesArg.split(',').map(Number)) {
  const ctx = await browser.newContext({ viewport: { width: w, height: w < 500 ? 844 : 900 }, isMobile: w < 500 })
  const page = await ctx.newPage()
  await page.goto(base, { waitUntil: 'commit' })
  await page.waitForTimeout(t)
  const clip = w < 500 ? undefined : { x: 700, y: 80, width: 740, height: 820 }
  await page.screenshot({ path: `${outDir}/intro_${w}_${t}.png`, clip })
  await ctx.close()
}
await browser.close()
console.log('done')
