# Kaavin Pitäjäseura ry – website concept (Hades Design, Apollo)

Speculative website concept for **Kaavin Pitäjäseura ry**, the local heritage association of Kaavi (Pohjois-Savo), founded 1965. It maintains the Eloaitta local museum and the Juutila foundry museum and runs the summer events at the Telkkämäki slash-and-burn heritage farm. The concept is the association's **own standalone website** – a replacement for its current page on kotiseudut.fi. **Not the official website.** Every page is `noindex`; forms send nothing; no analytics or cookies.

- Live demo: https://samijturunen01.github.io/kaavinpitajaseura-demo/
- Stack: React 19 · Vite · TypeScript · Tailwind CSS 4 · React Router 7 · Lucide · CSS motion (no animation library) · prerendered static HTML for GitHub Pages
- Concept: **"Kolme avainta"** – the 1840s Eloaitta grain store could only be opened with three keys held by three people.

## Commands
```bash
npm ci
npm run dev        # http://127.0.0.1:5173/kaavinpitajaseura-demo/
npm run build      # typecheck + Vite build + prerender every route (dist/)
npm run preview    # serve dist/ like GitHub Pages on :4351
npm run lint
npm test           # Playwright (desktop + mobile) + axe, against the built site on :4361
node scripts/fetch-sources.mjs   # download the openly licensed source photos (not committed)
npm run images     # regenerate public/images from source-assets/
npm run logo       # rebuild the wordmark SVGs / favicon
```

## Structure
`src/data/` verified content (site facts, places, events, timeline, FAQ, SEO, photo sources) · `src/components/` UI (brand, layout, home, forms, ui) · `src/pages/` routes · `src/lib/forms/` validation + delivery adapters · `scripts/` prerender, image pipeline, logo build, QA helpers (`scripts/qa/`) · `docs/` research, strategy, sources, status.

## Production switch
See `.env.example` and `docs/BACKEND_INTEGRATION.md`: set `VITE_BASE_PATH=/`, `SITE_URL`, `VITE_ALLOW_INDEXING=true`, form endpoint + reCAPTCHA site key, write the privacy notice, and remove the footer "Konseptidemo" notice. Open questions for the association: `docs/CONTENT_SOURCES.md`.
