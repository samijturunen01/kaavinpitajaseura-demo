/**
 * Recreates the association's existing wordmark ("KAAVIN / PITÄJÄSEURA RY.", two centred lines of
 * widely tracked bold geometric capitals – see source-assets/brand/original-wordmark-kotiseudut.jpg)
 * as vector outlines. The typeface was identified as League Spartan Bold by comparing glyph widths
 * against the original (scripts/qa/logo-metrics.mjs); tracking and line spacing are measured from the
 * original image (cap height 19 px, "KAAVIN" 125 px wide, baselines 40 px apart).
 *
 * Outputs
 *  - src/components/brand/logo.json   per-letter path data for the animated React wordmark
 *  - public/brand/*.svg               static wordmark files (ink + light) and favicon
 *  - public/favicon-32.png, apple-touch-icon.png
 */
import opentype from 'opentype.js'
import sharp from 'sharp'
import fs from 'node:fs/promises'

const buf = await fs.readFile('node_modules/@fontsource/league-spartan/files/league-spartan-latin-700-normal.woff')
const font = opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength))

const CAP = 100 // design units: cap height
const scale = CAP / font.tables.os2.sCapHeight
const size = font.unitsPerEm * scale

// Measured on the original (px, cap height 19): "KAAVIN" ink width 125, baseline gap 40.
const TARGET_L1 = (125 / 19) * CAP
const LEAD = (40 / 19) * CAP

function layout(text, tracking) {
  const glyphs = font.stringToGlyphs(text)
  let x = 0
  const items = glyphs.map((g, i) => {
    const it = { g, x, ch: text[i] }
    x += g.advanceWidth * scale + tracking
    return it
  })
  const ink = items.filter((it) => it.ch !== ' ')
  const first = ink[0]
  const last = ink[ink.length - 1]
  const left = first.x + first.g.getBoundingBox().x1 * scale
  const right = last.x + last.g.getBoundingBox().x2 * scale
  return { items, left, width: right - left }
}

let tracking = 30
for (let i = 0; i < 60; i++) tracking += (TARGET_L1 - layout('KAAVIN', tracking).width) / 6

const l1 = layout('KAAVIN', tracking)
const l2 = layout('PITÄJÄSEURA RY.', tracking)
const W = Math.ceil(Math.max(l1.width, l2.width))
const pad = 0
const base1 = CAP
const base2 = CAP + LEAD
// Lowest point: "J" may dip slightly below the baseline.
const H = Math.ceil(base2 + 4)

const glyphPaths = (line, baseline) => {
  const offset = (W - line.width) / 2 - line.left + pad
  return line.items
    .filter((it) => it.ch !== ' ')
    .map((it) => ({ ch: it.ch, d: it.g.getPath(offset + it.x, baseline, size).toPathData(1) }))
}

const logo = {
  viewBox: `0 -16 ${W} ${H + 16}`,
  width: W,
  height: H + 16,
  lines: [glyphPaths(l1, base1), glyphPaths(l2, base2)],
}
await fs.writeFile('src/components/brand/logo.json', JSON.stringify(logo))

const allD = logo.lines.flat().map((p) => p.d).join('')
const svg = (fill, title = 'Kaavin Pitäjäseura ry') =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${logo.viewBox}" role="img" aria-label="${title}"><title>${title}</title><path fill="${fill}" d="${allD}"/></svg>\n`
await fs.mkdir('public/brand', { recursive: true })
await fs.writeFile('public/brand/kaavin-pitajaseura-wordmark.svg', svg('#1d1915'))
await fs.writeFile('public/brand/kaavin-pitajaseura-wordmark-light.svg', svg('#f4efe4'))

// Favicon: "KP" monogram in the same face on the Eloaitta red. Conceptual – the association has no
// favicon of its own (kotiseudut.fi serves a platform default). Requires approval before production.
const mono = layout('KP', tracking * 0.35)
const mScale = 66 / mono.width
const mOff = (100 / mScale - mono.width) / 2 - mono.left
const monoD = mono.items.map((it) => it.g.getPath(mOff + it.x, (100 / mScale + CAP) / 2, size).toPathData(1)).join('')
const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="18" fill="#8e3324"/><g transform="scale(${mScale})"><path fill="#f4efe4" d="${monoD}"/></g></svg>\n`
await fs.writeFile('public/favicon.svg', favicon)
await sharp(Buffer.from(favicon)).resize(32, 32).png().toFile('public/favicon-32.png')
await sharp(Buffer.from(favicon.replace('rx="18"', 'rx="0"'))).resize(180, 180).png().toFile('public/apple-touch-icon.png')

console.log(`Wordmark ${W}×${H} units, tracking ${tracking.toFixed(1)} (${((tracking / size) * 1000).toFixed(0)}/1000 em)`)
