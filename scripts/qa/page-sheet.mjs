// QA helper: places full-page screenshots side by side, scaled to a common column width.
import sharp from 'sharp'
const [out, colW = '380', ...files] = process.argv.slice(2)
const W = Number(colW)
const imgs = await Promise.all(files.map(async (f) => sharp(f).resize({ width: W }).toBuffer({ resolveWithObject: true })))
const H = Math.max(...imgs.map((i) => i.info.height))
await sharp({ create: { width: (W + 12) * imgs.length, height: H, channels: 3, background: '#777' } })
  .composite(imgs.map((i, k) => ({ input: i.data, left: k * (W + 12), top: 0 })))
  .png()
  .toFile(out)
console.log(out, H)
