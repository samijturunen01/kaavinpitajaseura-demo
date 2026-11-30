// QA helper: compares glyph widths of wordmark font candidates with the original wordmark.
import opentype from 'opentype.js'
import fs from 'node:fs'
const orig1 = [15, 18, 18, 18, 4, 15]
const orig2 = [13, 4, 15, 19, 11, 18, 16, 11, 15, 13, 18, 13, 17, 5]
const files = {
  'ls-700': 'league-spartan/files/league-spartan-latin-700-normal.woff',
  'ls-600': 'league-spartan/files/league-spartan-latin-600-normal.woff',
  'ls-800': 'league-spartan/files/league-spartan-latin-800-normal.woff',
  'mo-700': 'montserrat/files/montserrat-latin-700-normal.woff',
  'mo-600': 'montserrat/files/montserrat-latin-600-normal.woff',
}
for (const [n, f] of Object.entries(files)) {
  const p = 'node_modules/@fontsource/' + f
  if (!fs.existsSync(p)) continue
  const font = opentype.parse(((b) => b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength))(fs.readFileSync(p)))
  const scale = 19 / font.tables.os2.sCapHeight
  const w = (t) => font.stringToGlyphs(t).filter((g) => g.unicode !== 32).map((g) => { const b = g.getBoundingBox(); return Math.round((b.x2 - b.x1) * scale) })
  const a = w('KAAVIN'), b = w('PITÄJÄSEURA RY.')
  const err = [...a.map((v, i) => v - orig1[i]), ...b.map((v, i) => v - orig2[i])].reduce((s, v) => s + Math.abs(v), 0)
  console.log(n, 'err', err, a.join(','), '|', b.join(','))
}
console.log('orig', orig1.join(','), '|', orig2.join(','))
