import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Key, KeyBow, keyFor } from '../brand/Keys'
import { Credit, Photo } from '../ui/Photo'
import { places } from '../../data/places'
import { JOIN_PATH } from '../../data/nav'
import { site } from '../../data/site'
import { endIntro, INTRO_MS } from '../../lib/intro'
import { track } from '../../lib/analytics'

/** Iron lock plate with a keyhole and a brass key bow that arrives and turns (intro only). */
function Lock({ i }: { i: number }) {
  const kind = keyFor[places[i].id]
  return (
    <div className="relative h-[92px] w-[68px] lg:h-[114px] lg:w-[84px]" style={{ ['--i' as string]: i }}>
      <svg viewBox="0 0 56 76" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <rect x="6" y="2" width="44" height="72" rx="8" fill="#231d18" />
        <rect x="8.5" y="4.5" width="39" height="67" rx="6" fill="none" stroke="rgb(255 255 255 / 0.08)" />
        <circle cx="28" cy="38" r="21" fill="none" strokeWidth="2" className="door-hole" stroke="transparent" />
        <path d="M28 31.5a4.6 4.6 0 0 1 2.6 8.4l1.6 8.6h-8.4l1.6-8.6a4.6 4.6 0 0 1 2.6-8.4z" fill="#0d0a08" />
      </svg>
      <svg viewBox="0 0 48 48" className="absolute left-[14.3%] top-[21%] h-[52%] w-[71.4%] overflow-visible text-ruis" aria-hidden="true">
        <g className="door-key" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
          <g className="door-key-turn" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
            <KeyBow kind={kind} />
          </g>
        </g>
      </svg>
    </div>
  )
}

export function Hero() {
  useEffect(() => {
    if (!document.documentElement.classList.contains('intro')) return
    const t = window.setTimeout(endIntro, INTRO_MS)
    return () => window.clearTimeout(t)
  }, [])

  return (
    <section className="paper-grain relative overflow-hidden" aria-labelledby="hero-title">
      <div className="wrap grid items-center gap-12 pb-16 pt-10 lg:grid-cols-12 lg:gap-14 lg:pb-24 lg:pt-16">
        <div className="lg:col-span-6">
          <p className="label eyebrow">Kotiseutuyhdistys · Kaavi · vuodesta {site.founded}</p>
          <h1 id="hero-title" className="display mt-5 text-[clamp(2.75rem,1.6rem+5vw,5.9rem)] leading-[0.98]">
            Kaavin perinne aukeaa <em>yhdessä.</em>
          </h1>
          <p className="lead mt-6 max-w-xl">
            Kaavin Pitäjäseura ylläpitää kotiseutumuseo Eloaittaa ja Juutilan valimomuseota ja järjestää kesän tapahtumat Telkkämäen kaskiperinnetilalla. Jäsenenä pidät ne avoinna – {site.membership.feeEur} euroa vuodessa.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to={JOIN_PATH} className="btn btn-primary" onClick={() => track('join_click', { location: 'hero' })}>
              <Key kind="vilja" className="btn-key -my-2 w-10" />
              Liity jäseneksi
            </Link>
            <Link to="/kohteet" className="btn btn-ghost" onClick={() => track('cta_click', { location: 'hero', label: 'kohteet' })}>
              Tutustu kohteisiin
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <ul className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3" aria-label="Seuran kohteet">
            {places.map((p) => (
              <li key={p.id} className="bg-paper">
                <Link to={p.path} className="group flex h-full min-h-[4.5rem] items-center gap-3 px-4 py-3 hover:bg-paper-2 sm:flex-col sm:items-start sm:gap-1.5">
                  <Key kind={keyFor[p.id]} className="w-16 flex-none text-puna transition-transform duration-300 group-hover:translate-x-1" />
                  <span>
                    <span className="label block text-[0.66rem] text-ink-3">
                      {p.keyWord} · {p.year}
                    </span>
                    <span className="block font-semibold leading-snug">{p.short}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <figure className="relative lg:col-span-6">
          <div className="relative aspect-[5/4] overflow-hidden bg-terva shadow-[0_40px_70px_-40px_rgb(29_25_21/0.7)] ring-[10px] ring-[#faf6ee] sm:aspect-[4/3] lg:aspect-[4/5]">
            <div className="door-photo absolute inset-0 overflow-hidden">
              <Photo
                name="kaski-tulta-vasten"
                priority
                sizes="(min-width: 1240px) 560px, (min-width: 1024px) 46vw, 92vw"
                className="h-full w-full object-cover object-[62%_50%]"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-terva/70 to-transparent" aria-hidden="true" />
              <p className="label absolute bottom-4 left-4 text-[0.66rem] text-paper">Telkkämäki · kaskenpoltto</p>
            </div>

            <div className="door pointer-events-none absolute inset-0" aria-hidden="true">
              <div className="door-leaf planks absolute inset-y-0 left-0 z-10 w-1/2 border-r border-black/30">
                <span className="absolute inset-x-0 top-[12%] h-3 bg-[#231d18]/85" />
                <span className="absolute inset-x-0 bottom-[12%] h-3 bg-[#231d18]/85" />
                <div className="absolute -right-[34px] top-1/2 flex -translate-y-1/2 flex-col gap-4 lg:-right-[42px] lg:gap-5">
                  {places.map((p, i) => (
                    <Lock key={p.id} i={i} />
                  ))}
                </div>
              </div>
              <div className="door-leaf right planks absolute inset-y-0 right-0 w-1/2 border-l border-white/10">
                <span className="absolute inset-x-0 top-[12%] h-3 bg-[#231d18]/85" />
                <span className="absolute inset-x-0 bottom-[12%] h-3 bg-[#231d18]/85" />
              </div>
            </div>
          </div>
          <figcaption className="mt-5 text-sm text-ink-3">
            <Credit name="kaski-tulta-vasten" /> Telkkämäellä poltetaan kaski joka kesä perinteisin menetelmin.
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
