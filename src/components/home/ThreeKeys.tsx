import { useRef, useState, type KeyboardEvent } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Clock, Navigation } from 'lucide-react'
import { Key, keyFor } from '../brand/Keys'
import { Photo } from '../ui/Photo'
import { places } from '../../data/places'
import { track } from '../../lib/analytics'

/**
 * "Kolme avainta" – the signature interaction. Eloaitta's door had three locks; here each key
 * opens one of the association's places. WAI-ARIA tabs: arrow keys, Home and End move between keys,
 * and the selected key turns a quarter like a key in a lock. Every panel is in the prerendered HTML.
 */
export function ThreeKeys() {
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])

  const select = (i: number, focus = false) => {
    setActive(i)
    track('place_select', { place: places[i].id })
    if (focus) tabs.current[i]?.focus()
  }
  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const n = places.length
    const map: Record<string, number> = { ArrowRight: (active + 1) % n, ArrowDown: (active + 1) % n, ArrowLeft: (active + n - 1) % n, ArrowUp: (active + n - 1) % n, Home: 0, End: n - 1 }
    if (e.key in map) {
      e.preventDefault()
      select(map[e.key], true)
    }
  }

  return (
    <section className="border-y border-line bg-paper-2" aria-labelledby="avaimet-otsikko">
      <div className="wrap py-16 lg:py-24">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="reveal lg:col-span-7">
            <p className="label eyebrow">Kolme avainta</p>
            <h2 id="avaimet-otsikko" className="display mt-4 text-[clamp(2rem,1.4rem+2.6vw,3.4rem)]">
              Eloaitan ovi aukesi vain, kun kolme avaimenhaltijaa tuli <em>yhdessä.</em>
            </h2>
          </div>
          <p className="lead reveal lg:col-span-5" style={{ ['--d' as string]: '0.1s' }}>
            Pitäjän viljamakasiinissa oli kolme lukkoa, eikä kukaan päässyt sisään yksin. Pitäjäseuralla on tänään kolme avainta kaavilaiseen perinteeseen – valitse, minkä oven avaat.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-12 lg:gap-10">
          <div role="tablist" aria-label="Seuran kohteet" aria-orientation="vertical" className="grid gap-3 self-start sm:grid-cols-3 lg:col-span-4 lg:grid-cols-1">
            {places.map((p, i) => {
              const on = i === active
              return (
                <button
                  key={p.id}
                  ref={(el) => {
                    tabs.current[i] = el
                  }}
                  role="tab"
                  id={`avain-${p.id}`}
                  aria-selected={on}
                  aria-controls={`ovi-${p.id}`}
                  tabIndex={on ? 0 : -1}
                  onClick={() => select(i)}
                  onKeyDown={onKey}
                  className={`group flex items-center gap-4 rounded-2xl border p-4 text-left transition-colors duration-300 lg:p-5 ${
                    on ? 'border-puna bg-paper shadow-[0_18px_40px_-28px_rgb(108_36_24/0.6)]' : 'border-line bg-paper/40 hover:border-ink/30 hover:bg-paper/80'
                  }`}
                >
                  <Key kind={keyFor[p.id]} className={`w-16 flex-none ${on ? 'text-puna' : 'text-ink-3'}`} turnClassName="key-turn" />
                  <span className="min-w-0">
                    <span className={`label block text-[0.68rem] ${on ? 'text-puna' : 'text-ink-3'}`}>{p.key}</span>
                    <span className="mt-1 block font-display text-[1.3rem] leading-tight">{p.name}</span>
                  </span>
                </button>
              )
            })}
          </div>

          {places.map((p, i) => (
            <div
              key={p.id}
              role="tabpanel"
              id={`ovi-${p.id}`}
              aria-labelledby={`avain-${p.id}`}
              hidden={i !== active}
              tabIndex={0}
              className="lg:col-span-8"
            >
              <article className="grid overflow-hidden rounded-[22px] border border-line bg-paper md:grid-cols-2">
                <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[440px]">
                  <Photo name={p.photo} sizes="(min-width: 1024px) 400px, (min-width: 768px) 46vw, 92vw" className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: p.focus }} />
                  <span className="label absolute left-4 top-4 rounded-full bg-paper/95 px-3 py-1.5 text-[0.66rem] text-ink">
                    {p.year} · {p.yearLabel}
                  </span>
                </div>
                <div className="flex flex-col p-6 sm:p-8">
                  <p className="label text-[0.68rem] text-puna">{p.kicker}</p>
                  <h3 className="display mt-3 text-[1.9rem]">{p.name}</h3>
                  <p className="mt-4 text-ink-2">{p.lead}</p>
                  <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-4 border-t border-line pt-5 text-sm">
                    {p.facts.map((f) => (
                      <div key={f.label}>
                        <dt className="text-ink-3">{f.label}</dt>
                        <dd className="font-semibold">{f.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-6 flex items-start gap-2 rounded-xl bg-paper-2 px-4 py-3 text-sm">
                    <Clock className="mt-0.5 size-4 flex-none text-puna" aria-hidden="true" />
                    <span>
                      <strong>{p.visit.status}.</strong> {p.visit.detail}
                    </span>
                  </p>
                  <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-6">
                    <Link to={p.path} className="link-arrow" onClick={() => track('cta_click', { location: 'three_keys', label: p.id })}>
                      Tutustu kohteeseen
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                    <a
                      href={p.address.maps}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ink-2 hover:text-ink"
                      onClick={() => track('directions_click', { location: 'three_keys', place: p.id })}
                    >
                      <Navigation className="size-4" aria-hidden="true" />
                      Reittiohjeet<span className="sr-only"> (avautuu Google Mapsiin uuteen välilehteen)</span>
                    </a>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
