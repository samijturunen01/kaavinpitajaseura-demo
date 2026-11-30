# Project status – Kaavin Pitäjäseura ry (Apollo)

_Last updated: 30.11.2026_

## Target

- **Organisation:** Kaavin Pitäjäseura ry – kotiseutuyhdistys, Kaavi (Pohjois-Savo), founded 1965. No Y-tunnus found.
- **Existing website:** https://kotiseudut.fi/kaavinpitajaseura (Suomen Kotiseutuliitto's hosted platform; content loads via `/index.php/?page=895…901`).
- **Package:** Apollo (multi-page), master prompt `C:\VERKKOSIVUT\Prompt.md`.

## Project-specific instructions (user)

- Build the association's **own standalone website**, not a kotiseudut.fi page. If they buy it, they leave kotiseudut.fi. Never brand the demo as part of kotiseudut.fi / Kotiseutuliitto.
- Reuse of the shared Hades Design technical setup (from the JokiClean Oy project) is fine; design and content are original.

## Conversion strategy (summary – see CONVERSION_STRATEGY.md)

Primary goal: **membership application** (10 €/year). Secondary: call/email the chair, group visit requests (Juutila "avoinna tilauksesta"), directions, event interest, object/photo offers.

## Creative direction – "Kolme avainta"

The Eloaitta grain store door needed three keys held by three people. Three keys = three places: Vilja (Eloaitta, grain ear), Vaski (Juutila, bell), Kaski (Telkkämäki, flame). Message: "Kaavin perinne aukeaa yhdessä." Palette: punamulta red `#8e3324`, vaski, rye gold `#d6ad52`, linen paper `#f4efe4`, tar ink, forest `#2c3a2f`. Type: Fraunces (headlines), Hanken Grotesk (text), League Spartan Bold (tracked labels – the wordmark's own typeface).

- **Signature intro (homepage, CSS only):** Eloaitta's red plank door covers the hero photo; three brass keys arrive and turn one by one, the door opens onto the Telkkämäki burn; wordmark letters rise in the header. Plays on every fresh load/refresh of the homepage (`html.intro` set by an inline script), never stored, never on internal navigation, never with reduced motion; H1 and CTAs are visible immediately.
- **Signature interaction:** "Kolme avainta" key selector (ARIA tabs) on the homepage.
- **Wordmark:** recreated from the kotiseudut.fi image in League Spartan Bold, tracking and line spacing measured (scripts/qa/logo-metrics.mjs, logo-compare.mjs).

## Pages

`/` · `/kohteet` · `/kohteet/eloaitta` · `/kohteet/juutilan-valimomuseo` · `/kohteet/telkkamaki` · `/tapahtumat` · `/jaseneksi` · `/yhdistys` · `/yhteystiedot` · `/kuvalahteet` · 404.

## Completed

- Research, sources, conversion strategy, customer-facing audit (Finnish), measurement plan, asset provenance, image replacement list, backend integration plan.
- Full site: all pages, intro, key selector, events, membership form (demo), contact form with ?aihe= topic preselect (demo), click-to-load Google Map (Eloaitta, Kaavintie 7), directions links, mobile action bar, FAQ, timeline, archive section, credits page, branded 404.
- SEO: prerendered HTML per route, unique titles/descriptions, canonical, OG image, JSON-LD (NGO, Museum ×2, TouristAttraction, FAQPage, BreadcrumbList), sitemap, robots.txt; `noindex, nofollow` on every page (demo).
- Image pipeline (Commons + Finna, CC licences, credits on every image).

## Testing status (30.11.2026, local build)

- `tsc -b` ✓ · `eslint .` ✓ · `vite build` + prerender (11 routes) ✓
- Playwright: **77 passed, 3 skipped** (device-specific) – desktop 1440 + Pixel 7: navigation (Etusivu first, active state, top-of-page on nav, back/forward restore, nested direct links/refresh), intro (plays on load/refresh, not on in-app return, reduced motion, no-JS), key selector keyboard, forms (validation, focus, preserved input, demo message, **no network POST**), map click-to-load + Eloaitta address, noindex + footer-only "Konseptidemo", no trackers, 404, images/alt, overflow at 360/390/768/1024, internal links, **axe WCAG 2.2 A/AA: 0 violations on all pages**.
- Lab performance (scripts/qa/perf-lab.mjs, 1.6 Mbps / 150 ms; lab only, not real users): desktop FCP/LCP 1.2–2.0 s, CLS ≤ 0.05. Mobile (4× CPU) is unreliable on this machine: the reference site measured 5.1–5.3 s FCP in the same harness while this site measured 4.9–5.1 s (that reference was recorded at 1.5–1.9 s on an idle machine). Re-measure with PageSpeed Insights.
- Manual: visual review of every page at 1440 and 390 (screenshots in `shots/`, not committed), intro frames, keyboard focus order.

## Known issues / open items

- Customer confirmations in CONTENT_SOURCES.md (contacts and publishing permission, fee/IBAN, Eloaitta hours, Juutila status, 2027 programme, privacy notice).
- Hero photo shows identifiable costumed performers (CC BY-SA, public event) – replace or confirm consent before production (IMAGE_REPLACEMENT_LIST.md).
- JS bundle 117 kB gzip (React + Router) – acceptable; could be trimmed with route-level code splitting if needed.

## Asset permissions

User authorised the association's logo/branding. All photos are openly licensed (CC BY / CC BY-SA / attribution given); see ASSET_PROVENANCE.md. Originals are not committed (fetch script).

## GitHub / deployment

- Repository: https://github.com/samijturunen01/kaavinpitajaseura-demo (public; repo-local git identity samijturunen01)
- Pages: https://samijturunen01.github.io/kaavinpitajaseura-demo/ (Pages source: GitHub Actions; workflow `.github/workflows/deploy.yml` runs lint, build and the full Playwright suite before every deploy)
- Deployed 30.11.2026; CI suite 77 passed / 3 skipped. **Full suite run against the live site (`LIVE_URL=https://samijturunen01.github.io npx playwright test`): 77 passed / 3 skipped**, incl. axe on every page. Live checks: noindex on every page, canonical + unique titles, robots.txt/sitemap 200, nested direct links 200 (with and without trailing slash), unknown URL → branded 404 with HTTP 404.
- Actions warns that `actions/*@v4/v5` target the deprecated Node 20 runtime (forced to Node 24, works); bump when newer majors exist.

## Next recommended action

Present the demo to the association; collect confirmations (CONTENT_SOURCES.md) and their own photos; then the production switch (BACKEND_INTEGRATION.md).
