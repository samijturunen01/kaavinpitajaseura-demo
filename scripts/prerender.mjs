/**
 * Prerenders every route to static HTML with page-specific metadata, so each URL works on
 * GitHub Pages (direct links and refreshes, no SPA redirect hack) and has meaningful HTML
 * for crawlers and link previews. The branded 404 is written to dist/404.html.
 *
 * Indexing stays disabled unless VITE_ALLOW_INDEXING=true (production only, after the
 * association approves). Canonical URLs follow SITE_URL.
 */
import { createServer } from 'vite'
import fs from 'node:fs/promises'
import path from 'node:path'

const base = process.env.VITE_BASE_PATH || '/kaavinpitajaseura-demo/'
const site = (process.env.SITE_URL || 'https://samijturunen01.github.io/kaavinpitajaseura-demo/').replace(/\/?$/, '/')
const allowIndexing = process.env.VITE_ALLOW_INDEXING === 'true'

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const urlFor = (p) => (p === '/' || p === '/404' ? site : `${site}${p.slice(1)}/`)
const ld = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' })

try {
  const { render, routes, site: kp, places, membershipFaq } = await server.ssrLoadModule('/src/entry-server.tsx')
  const template = await fs.readFile('dist/index.html', 'utf8')

  // Verified facts only (kaavi.fi, fi.wikipedia, the association's own pages). No ratings, no reviews.
  const org = {
    '@context': 'https://schema.org',
    '@type': 'NGO',
    '@id': `${site}#seura`,
    name: kp.name,
    alternateName: kp.shortName,
    url: site,
    logo: `${site}brand/kaavin-pitajaseura-wordmark.svg`,
    image: `${site}images/og-kaavinpitajaseura.jpg`,
    foundingDate: String(kp.founded),
    description:
      'Kaavilainen kotiseutuyhdistys: ylläpitää kotiseutumuseo Eloaittaa ja Juutilan valimomuseota ja järjestää tapahtumia Telkkämäen kaskiperinnetilalla.',
    areaServed: { '@type': 'AdministrativeArea', name: 'Kaavi' },
    address: { '@type': 'PostalAddress', addressLocality: 'Kaavi', addressRegion: 'Pohjois-Savo', addressCountry: 'FI' },
    contactPoint: [{ '@type': 'ContactPoint', contactType: 'Puheenjohtaja', telephone: kp.chair.phone.href.replace('tel:', ''), email: kp.chair.email.display }],
  }
  const placeLd = (p) => ({
    '@context': 'https://schema.org',
    '@type': p.id === 'telkkamaki' ? 'TouristAttraction' : 'Museum',
    name: p.name,
    description: p.lead,
    url: urlFor(p.path),
    image: `${site}images/${p.photo}-800.webp`,
    isAccessibleForFree: p.id === 'telkkamaki' ? true : undefined,
    address: {
      '@type': 'PostalAddress',
      streetAddress: p.address.street,
      postalCode: p.address.postal.split(' ')[0],
      addressLocality: p.address.postal.split(' ').slice(1).join(' '),
      addressCountry: 'FI',
    },
    ...(p.id === 'telkkamaki' ? {} : { parentOrganization: { '@id': `${site}#seura` } }),
  })

  const assets = await fs.readdir('dist/assets')
  // Headline and body faces are preloaded so the font swap does not reflow the hero.
  const fontPreloads = [/^fraunces-latin-standard-normal-.*\.woff2$/, /^hanken-grotesk-latin-wght-normal-.*\.woff2$/, /^league-spartan-latin-700-normal-.*\.woff2$/]
    .map((re) => assets.find((f) => re.test(f)))
    .filter(Boolean)
    .map((f) => `<link rel="preload" href="${base}assets/${f}" as="font" type="font/woff2" crossorigin />`)

  const heroPreload = `<link rel="preload" as="image" type="image/webp" imagesrcset="${[480, 800, 1200, 1600, 2000]
    .map((w) => `${base}images/kaski-tulta-vasten-${w}.webp ${w}w`)
    .join(', ')}" imagesizes="(min-width: 1240px) 560px, (min-width: 1024px) 46vw, 92vw" fetchpriority="high" />`

  for (const meta of routes) {
    const route = meta.path
    const body = render(route, base)
    const url = urlFor(route)
    const place = places.find((p) => p.path === route)

    const crumbs =
      route === '/' || route === '/404'
        ? null
        : {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Etusivu', item: site },
              ...(place ? [{ '@type': 'ListItem', position: 2, name: 'Kohteet', item: urlFor('/kohteet') }] : []),
              { '@type': 'ListItem', position: place ? 3 : 2, name: meta.label, item: url },
            ],
          }
    const faqItems = route === '/jaseneksi' ? membershipFaq : place ? place.faq : null
    const faqLd = faqItems
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faqItems.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
        }
      : null

    const head = [
      ...fontPreloads,
      route === '/' ? heroPreload : '',
      `<title>${esc(meta.title)}</title>`,
      `<meta name="description" content="${esc(meta.description)}" />`,
      route === '/404' ? '' : `<link rel="canonical" href="${url}" />`,
      `<meta property="og:type" content="website" />`,
      `<meta property="og:locale" content="fi_FI" />`,
      `<meta property="og:site_name" content="${esc(kp.name)}" />`,
      `<meta property="og:title" content="${esc(meta.title)}" />`,
      `<meta property="og:description" content="${esc(meta.description)}" />`,
      `<meta property="og:url" content="${url}" />`,
      `<meta property="og:image" content="${site}images/og-kaavinpitajaseura.jpg" />`,
      `<meta property="og:image:width" content="1200" />`,
      `<meta property="og:image:height" content="630" />`,
      `<meta property="og:image:alt" content="Kaavin Pitäjäseura ry – Eloaitta, Juutilan valimomuseo ja Telkkämäki." />`,
      `<meta name="twitter:card" content="summary_large_image" />`,
      ['/', '/yhdistys', '/yhteystiedot'].includes(route) ? ld(org) : '',
      route === '/kohteet' ? places.map((p) => ld(placeLd(p))).join('') : '',
      place ? ld(placeLd(place)) : '',
      crumbs ? ld(crumbs) : '',
      faqLd ? ld(faqLd) : '',
    ]
      .filter(Boolean)
      .join('\n    ')

    let html = template
      .replace(/<title>[\s\S]*?<\/title>/, '')
      .replace(/<meta\s+name="description"[\s\S]*?\/>/, '')
      .replace('</head>', `    ${head}\n  </head>`)
      .replace('<div id="root"></div>', `<div id="root">${body}</div>`)

    if (allowIndexing && route !== '/404') {
      html = html.replace('<meta name="robots" content="noindex, nofollow" />', '<meta name="robots" content="index, follow" />')
    }

    const out = route === '/404' ? 'dist/404.html' : path.join('dist', route, 'index.html')
    await fs.mkdir(path.dirname(out), { recursive: true })
    await fs.writeFile(out, html)
  }

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .filter((r) => r.path !== '/404')
  .map((r) => `  <url><loc>${urlFor(r.path)}</loc></url>`)
  .join('\n')}
</urlset>
`
  await fs.writeFile('dist/sitemap.xml', sitemap)
  // The demo allows crawling so bots can SEE the noindex directive (robots.txt blocking would hide it).
  await fs.writeFile(
    'dist/robots.txt',
    allowIndexing
      ? `User-agent: *\nAllow: /\n\nSitemap: ${site}sitemap.xml\n`
      : 'User-agent: *\nAllow: /\n\n# Hades Design concept demo – not the official website of Kaavin Pitäjäseura ry.\n# Every page carries <meta name="robots" content="noindex, nofollow">.\n',
  )
  await fs.writeFile('dist/.nojekyll', '')
  console.log(`Prerendered ${routes.length} routes (incl. 404.html). Indexing ${allowIndexing ? 'ENABLED' : 'disabled (noindex)'}.`)
} finally {
  await server.close()
}
