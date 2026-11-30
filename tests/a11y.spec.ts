import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { ready, routes, scrollThrough, url } from './helpers'

/**
 * Automated WCAG 2.2 A/AA checks with axe-core. This does not replace a manual review
 * (keyboard, screen reader, zoom) – see docs/PROJECT_STATUS.md for what was checked by hand.
 */
for (const r of routes) {
  test(`axe: /${r.path}`, async ({ page }) => {
    await page.goto(url(r.path))
    await ready(page)
    await scrollThrough(page)
    // Let reveal transitions finish so contrast is measured on final colours.
    await page.evaluate(() => document.querySelectorAll('.reveal').forEach((e) => e.classList.add('is-in')))
    await page.waitForTimeout(r.path === '' ? 3200 : 900)
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze()
    const summary = results.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(' ')).slice(0, 4).join(' | ')}`)
    expect(summary).toEqual([])
  })
}
