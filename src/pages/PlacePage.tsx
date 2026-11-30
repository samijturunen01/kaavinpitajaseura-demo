import { Link } from 'react-router-dom'
import { ArrowRight, Clock, MapPin, Navigation, Phone } from 'lucide-react'
import { Key, keyFor } from '../components/brand/Keys'
import { FaqList, JoinBand } from '../components/ui/Blocks'
import { Credit, Drawing, Photo } from '../components/ui/Photo'
import { placeById, places, type PlaceId } from '../data/places'
import { formatDate, season2026 } from '../data/events'
import { photos } from '../data/photos'
import { site } from '../data/site'
import { track } from '../lib/analytics'

export function PlacePage({ id }: { id: PlaceId }) {
  const p = placeById(id)
  const others = places.filter((o) => o.id !== id)
  const events = id === 'telkkamaki' ? season2026.filter((e) => e.placeId === 'telkkamaki') : []
  const phone = id === 'juutila' ? site.juutilaGuide.phone : id === 'eloaitta' ? site.eloaittaPhone : null
  const gallery = p.gallery.filter((g) => g !== p.photo)

  return (
    <>
      <section className="paper-grain border-b border-line" aria-labelledby="kohde-otsikko">
        <div className="wrap grid gap-10 pb-14 pt-10 lg:grid-cols-12 lg:items-end lg:gap-14 lg:pb-20 lg:pt-16">
          <div className="lg:col-span-6">
            <nav aria-label="Murupolku" className="text-sm text-ink-3">
              <Link to="/kohteet" className="underline decoration-line underline-offset-4 hover:text-ink">
                Kohteet
              </Link>
              <span aria-hidden="true"> / </span>
              <span aria-current="page">{p.name}</span>
            </nav>
            <div className="mt-6 flex items-center gap-3 text-puna">
              <Key kind={keyFor[id]} className="w-16" />
              <span className="label text-[0.72rem]">{p.key}</span>
            </div>
            <h1 id="kohde-otsikko" className="display mt-4 text-[clamp(2.4rem,1.6rem+3.4vw,4.4rem)]">
              {p.name}
            </h1>
            <p className="label mt-4 text-[0.72rem] text-ink-3">{p.kicker}</p>
            <p className="lead mt-6">{p.lead}</p>
            <p className="mt-4 font-semibold">{p.role}</p>
          </div>
          <figure className="lg:col-span-6">
            <Photo
              name={p.photo}
              priority
              sizes="(min-width: 1240px) 560px, (min-width: 1024px) 46vw, 92vw"
              className={`w-full rounded-[22px] object-cover ${photos[p.photo].w < 1300 ? 'aspect-[4/3] sepia-[.1]' : 'aspect-[4/3]'}`}
            />
            <figcaption className="mt-3 text-sm text-ink-3">
              <Credit name={p.photo} />
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="wrap grid gap-12 py-14 lg:grid-cols-12 lg:gap-14 lg:py-20">
        <aside className="lg:sticky lg:top-28 lg:order-2 lg:col-span-4 lg:self-start" aria-label="Käyntitiedot">
          <div className="card-line rounded-[22px] p-6 sm:p-7">
            <h2 className="label text-[0.72rem] text-puna">Käyntitiedot</h2>
            <p className="mt-4 flex gap-3">
              <Clock className="mt-1 size-4 flex-none text-puna" aria-hidden="true" />
              <span>
                <strong className="block">{p.visit.status}</strong>
                <span className="text-ink-2">{p.visit.detail}</span>
              </span>
            </p>
            <p className="mt-4 flex gap-3">
              <MapPin className="mt-1 size-4 flex-none text-puna" aria-hidden="true" />
              <span>
                {p.address.street}
                <br />
                {p.address.postal}
              </span>
            </p>
            <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-line pt-5 text-sm">
              {p.facts.slice(0, 3).map((f) => (
                <div key={f.label}>
                  <dt className="text-ink-3">{f.label}</dt>
                  <dd className="font-semibold">{f.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 grid gap-3">
              <a
                href={p.address.maps}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
                onClick={() => track('directions_click', { location: 'place_page', place: id })}
              >
                <Navigation className="size-4" aria-hidden="true" />
                Katso reittiohjeet<span className="sr-only"> (avautuu Google Mapsiin uuteen välilehteen)</span>
              </a>
              {phone && (
                <a href={phone.href} className="btn btn-ghost btn-sm" onClick={() => track('phone_click', { location: 'place_page', place: id })}>
                  <Phone className="size-4" aria-hidden="true" />
                  {phone.display}
                </a>
              )}
              {id === 'juutila' && (
                <Link to="/yhteystiedot?aihe=juutila#yhteydenotto" className="link-arrow justify-center text-sm">
                  Kysy ryhmävierailusta viestillä
                </Link>
              )}
            </div>
          </div>
        </aside>

        <div className="lg:col-span-8">
          {p.sections.map((s, i) => (
            <div key={s.title} className={`reveal ${i ? 'mt-14' : ''}`}>
              <h2 className="display text-[clamp(1.7rem,1.3rem+1.4vw,2.4rem)]">{s.title}</h2>
              <div className="prose-kp mt-5 max-w-2xl text-[1.08rem] text-ink-2">
                {s.body.map((b) => (
                  <p key={b.slice(0, 24)}>{b}</p>
                ))}
              </div>
            </div>
          ))}

          {events.length > 0 && (
            <div className="reveal mt-14">
              <h2 className="display text-[clamp(1.7rem,1.3rem+1.4vw,2.4rem)]">Kesän 2026 ohjelma Telkkämäellä</h2>
              <ul className="mt-6 divide-y divide-line border-y border-line">
                {events.map((e) => {
                  const d = formatDate(e.date)
                  return (
                    <li key={e.date} className="grid gap-2 py-5 sm:grid-cols-[9rem_1fr] sm:gap-6">
                      <span className="label pt-1 text-[0.72rem] text-puna">
                        {d.label}
                        {e.time ? ` · ${e.time}` : ''}
                      </span>
                      <span>
                        <strong className="block text-[1.05rem]">{e.title}</strong>
                        <span className="text-ink-2">{e.body}</span>
                      </span>
                    </li>
                  )
                })}
              </ul>
              <Link to="/tapahtumat" className="link-arrow mt-5">
                Kaikki tapahtumat
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          )}

          {gallery.length > 0 && (
            <div className="mt-14">
              <h2 className="sr-only">Kuvia</h2>
              <ul className="grid grid-cols-2 gap-4 sm:gap-5">
                {gallery.map((g, i) => (
                  <li key={g} className={`reveal ${gallery.length % 2 && i === 0 ? 'col-span-2' : ''}`} style={{ ['--d' as string]: `${(i % 2) * 0.08}s` }}>
                    <figure>
                      {photos[g].drawing ? (
                        <Drawing name={g} className="w-full max-w-md" />
                      ) : (
                        <Photo
                          name={g}
                          sizes={`(min-width: 1024px) ${gallery.length % 2 && i === 0 ? 760 : 370}px, ${gallery.length % 2 && i === 0 ? 92 : 45}vw`}
                          className={`w-full rounded-2xl object-cover ${gallery.length % 2 && i === 0 ? 'aspect-[16/9]' : 'aspect-[4/3]'}`}
                        />
                      )}
                      <figcaption className="mt-2 text-xs text-ink-3">
                        <Credit name={g} />
                      </figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-16">
            <h2 className="display mb-6 text-[clamp(1.7rem,1.3rem+1.4vw,2.4rem)]">Kysyttyä</h2>
            <FaqList items={p.faq} idPrefix={`ukk-${id}`} />
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-paper-2" aria-labelledby="muut-kohteet">
        <div className="wrap py-14 lg:py-16">
          <h2 id="muut-kohteet" className="label eyebrow">
            Muut avaimet
          </h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {others.map((o) => (
              <li key={o.id}>
                <Link to={o.path} className="group flex items-center gap-5 rounded-2xl border border-line bg-paper p-5 hover:border-puna">
                  <Key kind={keyFor[o.id]} className="w-16 flex-none text-puna transition-transform duration-300 group-hover:translate-x-1" />
                  <span>
                    <span className="block font-display text-xl">{o.name}</span>
                    <span className="text-sm text-ink-3">{o.kicker}</span>
                  </span>
                  <ArrowRight className="ml-auto size-5 flex-none text-ink-3 group-hover:text-puna" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <JoinBand location={`place_${id}`} />
    </>
  )
}
