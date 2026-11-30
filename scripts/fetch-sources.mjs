/**
 * Downloads the openly licensed source photographs listed in src/data/photo-sources.json
 * (Wikimedia Commons + Finna / Finnish Heritage Agency) into source-assets/photos/.
 * The originals are not committed; run this before `npm run images` on a fresh clone.
 * Usage: node scripts/fetch-sources.mjs [--force]
 */
import fs from 'node:fs/promises'
import path from 'node:path'

const UA = 'HadesDesignDemo/1.0 (website concept; image pipeline)'
const outDir = 'source-assets/photos'
const force = process.argv.includes('--force')
const sources = JSON.parse(await fs.readFile('src/data/photo-sources.json', 'utf8'))
await fs.mkdir(outDir, { recursive: true })

const exists = (p) => fs.access(p).then(() => true, () => false)

async function commonsUrl(file) {
  const q = new URLSearchParams({ action: 'query', titles: file, prop: 'imageinfo', iiprop: 'url|size', iiurlwidth: '2600', format: 'json' })
  const res = await fetch(`https://commons.wikimedia.org/w/api.php?${q}`, { headers: { 'User-Agent': UA } })
  const page = Object.values((await res.json()).query.pages)[0]
  const info = page.imageinfo[0]
  return info.width > 2600 ? info.thumburl : info.url
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

/** Polite download with backoff – Wikimedia answers 429 to rapid sequential requests. */
async function download(url) {
  for (let attempt = 0; attempt < 6; attempt++) {
    const res = await fetch(url, { headers: { 'User-Agent': UA } })
    if (res.ok) return Buffer.from(await res.arrayBuffer())
    if (res.status !== 429 && res.status < 500) throw new Error(`HTTP ${res.status} ${url}`)
    await sleep(4000 * (attempt + 1))
  }
  throw new Error(`Gave up: ${url}`)
}

for (const s of sources) {
  const dest = path.join(outDir, `${s.id}.jpg`)
  if (!force && (await exists(dest))) continue
  const url = s.provider === 'commons' ? await commonsUrl(s.file) : `https://api.finna.fi/Cover/Show?id=${encodeURIComponent(s.finnaId)}&index=0&size=master`
  await fs.writeFile(dest, await download(url))
  console.log(`✓ ${s.id}`)
  await sleep(1500)
}
console.log('Sources ready in', outDir)
