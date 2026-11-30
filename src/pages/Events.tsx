import { Link } from 'react-router-dom'
import { ArrowRight, MapPin, Users } from 'lucide-react'
import { JoinBand, PageHero } from '../components/ui/Blocks'
import { Credit, Photo } from '../components/ui/Photo'
import { formatDate, pastHighlights, season2026, traditions } from '../data/events'
import { places } from '../data/places'
import { track } from '../lib/analytics'

const months = ['tammi', 'helmi', 'maalis', 'huhti', 'touko', 'kesä', 'heinä', 'elo', 'syys', 'loka', 'marras', 'joulu']

export function Events() {
  const telkkamaki = places.find((p) => p.id === 'telkkamaki')!
  return (
    <>
      <PageHero
        eyebrow="Tapahtumat"
        title={
          <>
            Kesä, joka toistuu <em>vuodesta toiseen.</em>
          </>
        }
        lead="Pitäjäseuran tapahtumat ovat avoimia kaikille. Useimmat pidetään Telkkämäen kaskiperinnetilalla yhdessä Metsähallituksen ja Järvi-Kuopion seurakunnan kanssa."
        keyKind="kaski"
        aside={
          <figure>
            <Photo name="telkkamaki-lampaat" sizes="(min-width: 1024px) 440px, 92vw" className="aspect-[16/9] w-full rounded-[22px] object-cover lg:aspect-[4/3]" priority />
            <figcaption className="mt-2 text-xs text-ink-3">
              <Credit name="telkkamaki-lampaat" />
            </figcaption>
          </figure>
        }
      />

      <section className="wrap py-14 lg:py-20" aria-labelledby="ohjelma-2026">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <p className="label eyebrow">Ohjelma</p>
            <h2 id="ohjelma-2026" className="display mt-4 text-[clamp(1.9rem,1.4rem+1.8vw,2.8rem)]">
              Kesä 2026
            </h2>
            <p className="mt-4 text-ink-2">
              Viime kesän tapahtumat. Kesän 2027 ohjelma lisätään tälle sivulle, kun päivämäärät on vahvistettu – kysy tarvittaessa puheenjohtajalta.
            </p>
            <Link to="/yhteystiedot?aihe=tapahtumat#yhteydenotto" className="link-arrow mt-6">
              Kysy tapahtumista
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <ol className="lg:col-span-8">
            {season2026.map((e) => {
              const d = formatDate(e.date)
              return (
                <li key={e.date} className="reveal grid grid-cols-[4.5rem_1fr] gap-5 border-t border-line py-7 last:border-b sm:grid-cols-[6rem_1fr] sm:gap-8">
                  <div className="text-center">
                    <span className="label block text-[0.66rem] text-ink-3">{d.weekday}</span>
                    <span className="display block text-[2.6rem] leading-none text-puna sm:text-[3.2rem]">{d.day}</span>
                    <span className="label mt-1 block text-[0.66rem] text-ink-3">{months[d.month - 1]}kuu</span>
                  </div>
                  <div>
                    <h3 className="font-display text-[1.45rem] leading-tight">{e.title}</h3>
                    <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink-3">
                      {e.time && <span>klo {e.time}</span>}
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="size-3.5" aria-hidden="true" />
                        {e.place}
                      </span>
                    </p>
                    <p className="mt-3 text-ink-2">{e.body}</p>
                    <p className="mt-3 inline-flex items-center gap-2 text-sm font-semibold">
                      <Users className="size-4 text-puna" aria-hidden="true" />
                      Järjestäjä: {e.organisers}
                    </p>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </section>

      <section className="border-y border-line bg-paper-2" aria-labelledby="perinteet">
        <div className="wrap py-14 lg:py-20">
          <p className="label eyebrow">Vuotuiset perinteet</p>
          <h2 id="perinteet" className="display mt-4 max-w-3xl text-[clamp(1.9rem,1.4rem+1.8vw,2.8rem)]">
            Nämä kuuluvat seuran kesään – ne olivat ohjelmassa jo kesällä 2018.
          </h2>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {traditions.map((t, i) => (
              <li key={t.id} className="reveal rounded-[20px] border border-line bg-paper p-6" style={{ ['--d' as string]: `${i * 0.07}s` }}>
                <span className="label text-[0.68rem] text-puna">{t.month}</span>
                <h3 className="mt-3 font-display text-[1.3rem] leading-tight">{t.title}</h3>
                <p className="mt-3 text-[0.97rem] text-ink-2">{t.text}</p>
              </li>
            ))}
          </ul>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {pastHighlights.map((h) => (
              <div key={h.title} className="reveal flex gap-5 rounded-[20px] border border-dashed border-line p-6">
                <span className="display text-3xl text-vaski">{h.year}</span>
                <span>
                  <strong className="block text-[1.05rem]">{h.title}</strong>
                  <span className="text-ink-2">{h.text}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap grid gap-8 py-14 lg:grid-cols-12 lg:items-center lg:py-20" aria-labelledby="telkkamaki-ohje">
        <div className="lg:col-span-7">
          <h2 id="telkkamaki-ohje" className="display text-[clamp(1.7rem,1.3rem+1.4vw,2.4rem)]">
            Tulossa Telkkämäkeen?
          </h2>
          <p className="mt-4 text-ink-2">
            Perinnetila on osoitteessa {telkkamaki.address.street}, {telkkamaki.address.postal}. Tutustuminen on maksutonta, ja pihapiiriin ja kahdelle luontopolulle (0,9 km ja 1,9 km) voi tulla myös tapahtumien ulkopuolella. Luonnonsuojelualueella avotulenteko ja leiriytyminen on kielletty.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
          <a
            href={telkkamaki.address.maps}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm"
            onClick={() => track('directions_click', { location: 'events', place: 'telkkamaki' })}
          >
            Katso reittiohjeet<span className="sr-only"> (avautuu Google Mapsiin uuteen välilehteen)</span>
          </a>
          <Link to={telkkamaki.path} className="btn btn-ghost btn-sm">
            Lue Telkkämäestä
          </Link>
        </div>
      </section>

      <JoinBand location="events" />
    </>
  )
}
