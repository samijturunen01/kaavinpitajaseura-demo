import { Link } from 'react-router-dom'
import { ArrowRight, Clock, MapPin, Navigation } from 'lucide-react'
import { Key, keyFor } from '../components/brand/Keys'
import { JoinBand, PageHero } from '../components/ui/Blocks'
import { Photo } from '../components/ui/Photo'
import { places } from '../data/places'
import { track } from '../lib/analytics'

export function Places() {
  return (
    <>
      <PageHero
        eyebrow="Kohteet"
        title={
          <>
            Kolme ovea kaavilaiseen <em>perinteeseen.</em>
          </>
        }
        lead="Viljamakasiini kirkonkylässä, vanha valimo Vehkalahdessa ja kaskiperinnetila Telkkämäessä. Täältä löydät jokaisen kohteen tarinan, aukiolot ja reittiohjeet."
        keyKind="vilja"
      />

      <section className="wrap py-14 lg:py-20" aria-label="Kohteiden esittelyt">
        <ol className="grid gap-16 lg:gap-24">
          {places.map((p, i) => (
            <li key={p.id} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
              <div className={`reveal relative lg:col-span-7 ${i % 2 ? 'lg:order-2' : ''}`}>
                <Link to={p.path} className="group block overflow-hidden rounded-[22px]" tabIndex={-1} aria-hidden="true">
                  <Photo
                    name={p.photo}
                    sizes="(min-width: 1240px) 660px, (min-width: 1024px) 56vw, 92vw"
                    className="aspect-[3/2] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    style={{ objectPosition: p.focus }}
                  />
                </Link>
                <span className="label absolute left-4 top-4 rounded-full bg-paper/95 px-3 py-1.5 text-[0.66rem]">
                  {p.year} · {p.yearLabel}
                </span>
              </div>
              <div className={`reveal lg:col-span-5 ${i % 2 ? 'lg:order-1' : ''}`} style={{ ['--d' as string]: '0.1s' }}>
                <div className="flex items-center gap-3 text-puna">
                  <Key kind={keyFor[p.id]} className="w-16" />
                  <span className="label text-[0.7rem]">{p.key}</span>
                </div>
                <h2 className="display mt-4 text-[clamp(1.9rem,1.4rem+1.8vw,2.8rem)]">
                  <Link to={p.path} className="hover:text-puna">
                    {p.name}
                  </Link>
                </h2>
                <p className="mt-4 text-ink-2">{p.lead}</p>
                <ul className="mt-6 space-y-3 text-[0.97rem]">
                  <li className="flex gap-3">
                    <Clock className="mt-1 size-4 flex-none text-puna" aria-hidden="true" />
                    <span>
                      <strong>{p.visit.status}.</strong> {p.visit.detail}
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <MapPin className="mt-1 size-4 flex-none text-puna" aria-hidden="true" />
                    <span>
                      {p.address.street}, {p.address.postal}
                    </span>
                  </li>
                </ul>
                <div className="mt-7 flex flex-wrap items-center gap-4">
                  <Link to={p.path} className="btn btn-primary btn-sm" onClick={() => track('cta_click', { location: 'places', label: p.id })}>
                    Lue kohteesta
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={p.address.maps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 font-semibold text-ink-2 hover:text-ink"
                    onClick={() => track('directions_click', { location: 'places', place: p.id })}
                  >
                    <Navigation className="size-4" aria-hidden="true" />
                    Reittiohjeet<span className="sr-only"> (avautuu Google Mapsiin uuteen välilehteen)</span>
                  </a>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <JoinBand location="places" />
    </>
  )
}
