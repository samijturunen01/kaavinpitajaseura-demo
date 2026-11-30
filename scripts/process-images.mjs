/**
 * Image pipeline: source-assets/photos/*.jpg (see scripts/fetch-sources.mjs) → public/images/.
 *  - photographs: optional crop (fractions of the source), responsive WebP widths, no upscaling
 *  - ink drawings (Paulaharju 1907): paper removed → ink-only WebP with alpha, tintable via CSS
 *  - og-kaavinpitajaseura.jpg: 1200×630 link-preview image with the recreated wordmark
 * Writes src/data/photos.generated.json (sizes + aspect ratios) for <Photo> to prevent layout shift.
 */
import sharp from 'sharp'
import fs from 'node:fs/promises'

const SRC = 'source-assets/photos'
const OUT = 'public/images'
const WIDTHS = [480, 800, 1200, 1600, 2000]
const sources = JSON.parse(await fs.readFile('src/data/photo-sources.json', 'utf8'))
await fs.mkdir(OUT, { recursive: true })

// Hero / feature crops chosen by eye for the layouts in which each photo is used.
const extraCrops = {
  'kaski-tulta-vasten': { left: 0.04, top: 0.0, width: 0.92, height: 1 },
  eloaitta: { left: 0.06, top: 0.02, width: 0.92, height: 0.96 },
  kellotapuli: { left: 0.0, top: 0.06, width: 1, height: 0.86 },
}

const manifest = {}
for (const s of sources) {
  const file = `${SRC}/${s.id}.jpg`
  let img = sharp(file).rotate()
  const meta = await img.metadata()
  const crop = s.crop || extraCrops[s.id]
  let w = meta.width
  let h = meta.height
  if (crop) {
    const region = {
      left: Math.round(crop.left * meta.width),
      top: Math.round(crop.top * meta.height),
      width: Math.round(crop.width * meta.width),
      height: Math.round(crop.height * meta.height),
    }
    img = img.extract(region)
    w = region.width
    h = region.height
  }
  const base = await img.toBuffer()

  if (s.drawing) {
    // Ink drawing on yellowed paper → alpha mask. Levels: paper (≥ ~200) transparent, ink opaque.
    const { data, info } = await sharp(base).greyscale().raw().toBuffer({ resolveWithObject: true })
    const rgba = Buffer.alloc(info.width * info.height * 4)
    for (let i = 0; i < info.width * info.height; i++) {
      const v = data[i]
      const a = Math.max(0, Math.min(255, Math.round(((205 - v) / 125) * 255)))
      rgba[i * 4] = 29
      rgba[i * 4 + 1] = 25
      rgba[i * 4 + 2] = 21
      rgba[i * 4 + 3] = a
    }
    const widths = [600, 1200].filter((x) => x <= info.width + 1)
    for (const width of widths) {
      await sharp(rgba, { raw: { width: info.width, height: info.height, channels: 4 } })
        .resize({ width })
        .webp({ quality: 82, alphaQuality: 90 })
        .toFile(`${OUT}/${s.id}-${width}.webp`)
    }
    manifest[s.id] = { w: info.width, h: info.height, widths, drawing: true }
    console.log(`✎ ${s.id} ${info.width}×${info.height}`)
    continue
  }

  const widths = WIDTHS.filter((x) => x < w)
  if (!widths.length || widths[widths.length - 1] < w * 0.9) widths.push(Math.min(w, 2000))
  for (const width of [...new Set(widths)]) {
    await sharp(base)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: width >= 1600 ? 74 : 78, smartSubsample: true })
      .toFile(`${OUT}/${s.id}-${width}.webp`)
  }
  manifest[s.id] = { w, h, widths: [...new Set(widths)] }
  console.log(`✓ ${s.id} ${w}×${h} → ${manifest[s.id].widths.join(', ')}`)
}

await fs.writeFile('src/data/photos.generated.json', JSON.stringify(manifest, null, 1) + '\n')

// Link preview: hero photograph, darkened on the left, wordmark + tagline.
const logo = JSON.parse(await fs.readFile('src/components/brand/logo.json', 'utf8'))
const allD = logo.lines.flat().map((p) => p.d).join('')
const [, , lw, lh] = logo.viewBox.split(' ').map(Number)
const logoW = 520
const logoH = (logoW / lw) * lh
const overlay = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#1d1915" stop-opacity=".92"/><stop offset=".55" stop-color="#1d1915" stop-opacity=".55"/><stop offset="1" stop-color="#1d1915" stop-opacity="0"/></linearGradient></defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <svg x="64" y="214" width="${logoW}" height="${logoH}" viewBox="${logo.viewBox}"><path fill="#f4efe4" d="${allD}"/></svg>
  <rect x="64" y="${214 + logoH + 34}" width="72" height="4" fill="#d2a84a"/>
  <text x="64" y="${214 + logoH + 86}" font-family="Georgia, serif" font-size="34" fill="#f4efe4">Eloaitta · Juutilan valimomuseo · Telkkämäki</text>
</svg>`
await sharp(`${SRC}/kaski-tulta-vasten.jpg`)
  .resize(1200, 630, { fit: 'cover', position: 'centre' })
  .composite([{ input: Buffer.from(overlay) }])
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(`${OUT}/og-kaavinpitajaseura.jpg`)
console.log('✓ og-kaavinpitajaseura.jpg')
