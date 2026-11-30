import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import fs from 'node:fs'

// A lower-case drive letter in the shell's cwd (c:\ vs C:\) makes Windows tooling load
// two copies of React. Normalise it before Vite resolves anything.
if (process.platform === 'win32' && /^[a-z]:/.test(process.cwd())) {
  process.chdir(process.cwd()[0].toUpperCase() + process.cwd().slice(1))
}

// GitHub Pages project site lives under /<repo>/. Override with VITE_BASE_PATH
// (e.g. "/" when the site moves to the association's own domain).
const base = process.env.VITE_BASE_PATH || '/kaavinpitajaseura-demo/'

/**
 * Injects the recreated wordmark once per page as an SVG sprite (<defs>): one <path> per letter.
 * <Wordmark> references them with <use>, so the outlines are neither repeated in the HTML nor
 * shipped in the JS bundle, while every letter stays separately animatable for the intro.
 */
function wordmarkSprite(): Plugin {
  return {
    name: 'kp-wordmark-sprite',
    transformIndexHtml(html) {
      const logo = JSON.parse(fs.readFileSync('src/components/brand/logo.json', 'utf8')) as {
        lines: { d: string }[][]
      }
      const paths = logo.lines
        .flatMap((line, li) => line.map((g, gi) => `<path id="kp-l${li}g${gi}" d="${g.d}"/>`))
        .join('')
      const sprite = `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>${paths}</defs></svg>`
      return html.replace('<body>', `<body>\n    ${sprite}`)
    },
  }
}

export default defineConfig({
  root: process.cwd(),
  plugins: [react(), tailwindcss(), wordmarkSprite()],
  base,
  build: {
    target: 'es2022',
  },
})
