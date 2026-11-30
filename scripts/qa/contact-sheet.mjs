import sharp from 'sharp'
const [out, ...files] = process.argv.slice(2)
const W = 360, H = 260, cols = 4
const rows = Math.ceil(files.length / cols)
const tiles = await Promise.all(files.map(async (f, i) => ({
  input: await sharp(f).resize(W - 8, H - 28, { fit: 'contain', background: '#fff' }).toBuffer(),
  left: (i % cols) * W + 4, top: Math.floor(i / cols) * H + 4,
})))
const labels = files.map((f, i) => `<text x="${(i % cols) * W + 6}" y="${Math.floor(i / cols) * H + H - 8}" font-size="13" font-family="Arial">${i}: ${f.split(/[\/]/).pop().slice(0, 44)}</text>`).join('')
const svg = Buffer.from(`<svg width="${cols * W}" height="${rows * H}" xmlns="http://www.w3.org/2000/svg">${labels}</svg>`)
await sharp({ create: { width: cols * W, height: rows * H, channels: 3, background: '#eee' } }).composite([...tiles, { input: svg, left: 0, top: 0 }]).jpeg({ quality: 80 }).toFile(out)
