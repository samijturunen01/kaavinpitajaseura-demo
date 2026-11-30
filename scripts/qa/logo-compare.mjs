/**
 * QA helper: renders the wordmark candidates next to the original kotiseudut.fi wordmark
 * (source-assets/brand/original-wordmark-kotiseudut.jpg) so the recreation can be checked by eye.
 * Usage: node scripts/qa/logo-compare.mjs <out.png>
 */
import opentype from 'opentype.js'
import sharp from 'sharp'
import fs from 'node:fs'

const out = process.argv[2]
const fonts = {
  'league-spartan-700': 'node_modules/@fontsource/league-spartan/files/league-spartan-latin-700-normal.woff',
  'league-spartan-600': 'node_modules/@fontsource/league-spartan/files/league-spartan-latin-600-normal.woff',
  'montserrat-700': 'node_modules/@fontsource/montserrat/files/montserrat-latin-700-normal.woff',
  'montserrat-600': 'node_modules/@fontsource/montserrat/files/montserrat-latin-600-normal.woff',
}

// Original (330×190): cap height ≈ 18.7 px, line 1 "KAAVIN" ≈ x 101–228.
const CAP = 18.7
function line(font, text, tracking, y, cx) {
  const scale = CAP / font.tables.os2.sCapHeight
  const size = font.unitsPerEm * scale
  let x = 0
  const glyphs = font.stringToGlyphs(text)
  const parts = []
  glyphs.forEach((g, i) => {
    parts.push({ g, x })
    x += g.advanceWidth * scale + (i < glyphs.length - 1 ? tracking : 0)
  })
  const width = x
  const d = parts.map(({ g, x: gx }) => g.getPath(cx - width / 2 + gx, y, size).toPathData(2)).join('')
  return { d, width }
}

const tiles = []
for (const [name, file] of Object.entries(fonts)) {
  const font = opentype.parse(((b) => b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength))(fs.readFileSync(file)))
  // Tracking tuned so "KAAVIN" spans ≈127 px like the original.
  let tr = 4
  for (let i = 0; i < 40; i++) {
    const w = line(font, 'KAAVIN', tr, 0, 0).width
    tr += (127 - w) / 5
  }
  const l1 = line(font, 'KAAVIN', tr, 82, 165)
  const l2 = line(font, 'PITÄJÄSEURA RY.', tr, 118, 165)
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="330" height="190"><rect width="330" height="190" fill="#fff"/><path d="${l1.d}${l2.d}" fill="#000"/><text x="6" y="182" font-size="11" font-family="Arial" fill="#c00">${name} tr=${tr.toFixed(1)} l2=${l2.width.toFixed(0)}</text></svg>`
  tiles.push(await sharp(Buffer.from(svg)).png().toBuffer())
}
const orig = await sharp('source-assets/brand/original-wordmark-kotiseudut.jpg').png().toBuffer()
const all = [orig, ...tiles]
await sharp({ create: { width: 330 * all.length, height: 190, channels: 3, background: '#fff' } })
  .composite(all.map((input, i) => ({ input, left: i * 330, top: 0 })))
  .resize({ width: 330 * all.length * 2 })
  .png()
  .toFile(out)
