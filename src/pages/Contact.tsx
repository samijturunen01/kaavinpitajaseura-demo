import { Link } from 'react-router-dom'
import { Clock, Mail, MapPin, Navigation, Phone } from 'lucide-react'
import { Key, keyFor } from '../components/brand/Keys'
import { ContactForm } from '../components/forms/ContactForm'
import { MapEmbed } from '../components/forms/MapEmbed'
import { places } from '../data/places'
import { site } from '../data/site'
import { JOIN_PATH } from '../data/nav'
import { track } from '../lib/analytics'

export function Contact() {
  return (
    <>
      <section className="paper-grain border-b border-line" aria-labelledby="yhteys-otsikko">
        <div className="wrap grid gap-10 pb-14 pt-10 lg:grid-cols-12 lg:gap-14 lg:pb-20 lg:pt-16">
          <div className="lg:col-span-6">
            <p className="label eyebrow">Yhteystiedot</p>
            <h1 id="yhteys-otsikko" className="display mt-5 text-[clamp(2.4rem,1.6rem+3.4vw,4.4rem)]">
              Soita, kirjoita tai <em>tule käymään.</em>
            </h1>
            <p className="lead mt-6">
              Jäsenyys, museovierailut, Juutilan esittelyt, tapahtumat tai vanhat kaavilaiset esineet ja valokuvat – kerro asiasi, niin se ohjautuu oikealle ihmiselle.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            <div className="rounded-[20px] bg-puna p-6 text-paper sm:col-span-2">
              <p className="label text-[0.68rem] text-ruis-soft">{site.chair.role}</p>
              <p className="mt-2 font-display text-2xl">{site.chair.name}</p>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1">
                <a href={site.chair.phone.href} className="inline-flex min-h-11 items-center gap-2 text-lg font-bold underline-offset-4 hover:underline" onClick={() => track('phone_click', { location: 'contact_chair' })}>
                  <Phone className="size-5" aria-hidden="true" />
                  {site.chair.phone.display}
                </a>
                <a href={site.chair.email.href} className="inline-flex min-h-11 items-center gap-2 break-all underline-offset-4 hover:underline" onClick={() => track('email_click', { location: 'contact_chair' })}>
                  <Mail className="size-5 flex-none" aria-hidden="true" />
                  {site.chair.email.display}
                </a>
              </div>
            </div>
            <div className="rounded-[20px] border border-line bg-[#fbf8f1] p-6">
              <p className="label text-[0.68rem] text-puna">{site.secretary.role}</p>
              <p className="mt-2 font-display text-xl">{site.secretary.name}</p>
              <a href={site.secretary.phone.href} className="mt-2 inline-flex min-h-11 items-center gap-2 font-semibold hover:text-puna" onClick={() => track('phone_click', { location: 'contact_secretary' })}>
                <Phone className="size-4 text-puna" aria-hidden="true" />
                {site.secretary.phone.display}
              </a>
            </div>
            <div className="rounded-[20px] border border-line bg-[#fbf8f1] p-6">
              <p className="label text-[0.68rem] text-puna">{site.juutilaGuide.role}</p>
              <p className="mt-2 font-display text-xl">{site.juutilaGuide.name}</p>
              <a href={site.juutilaGuide.phone.href} className="mt-2 inline-flex min-h-11 items-center gap-2 font-semibold hover:text-puna" onClick={() => track('phone_click', { location: 'contact_juutila' })}>
                <Phone className="size-4 text-puna" aria-hidden="true" />
                {site.juutilaGuide.phone.display}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap grid gap-12 py-14 lg:grid-cols-12 lg:gap-14 lg:py-20">
        <div className="lg:col-span-7" id="yhteydenotto">
          <h2 className="display text-[clamp(1.9rem,1.4rem+1.8vw,2.8rem)]">Lähetä viesti</h2>
          <p className="mt-3 text-ink-2">
            Haluatko liittyä jäseneksi? Käytä mieluummin{' '}
            <Link to={JOIN_PATH} className="font-semibold text-puna underline underline-offset-4">
              liittymislomaketta
            </Link>
            .
          </p>
          <div className="mt-8 rounded-[26px] border border-line bg-[#fbf8f1] p-5 sm:p-8">
            <ContactForm />
          </div>
        </div>

        <div className="lg:col-span-5">
          <h2 className="display text-[clamp(1.9rem,1.4rem+1.8vw,2.8rem)]">Kohteet</h2>
          <ul className="mt-6 grid gap-4">
            {places.map((p) => (
              <li key={p.id} className="rounded-[20px] border border-line p-5">
                <div className="flex items-start gap-4">
                  <Key kind={keyFor[p.id]} className="mt-1 w-14 flex-none text-puna" />
                  <div className="min-w-0">
                    <Link to={p.path} className="font-display text-xl hover:text-puna">
                      {p.name}
                    </Link>
                    <p className="mt-2 flex items-start gap-2 text-[0.95rem] text-ink-2">
                      <MapPin className="mt-1 size-4 flex-none text-puna" aria-hidden="true" />
                      {p.address.street}, {p.address.postal}
                    </p>
                    <p className="mt-1 flex items-start gap-2 text-[0.95rem] text-ink-2">
                      <Clock className="mt-1 size-4 flex-none text-puna" aria-hidden="true" />
                      {p.visit.status}
                    </p>
                    <a
                      href={p.address.maps}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-puna"
                      onClick={() => track('directions_click', { location: 'contact', place: p.id })}
                    >
                      <Navigation className="size-4" aria-hidden="true" />
                      Katso reittiohjeet<span className="sr-only"> (avautuu Google Mapsiin uuteen välilehteen)</span>
                    </a>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          {site.eloaittaPhone && (
            <p className="mt-5 text-sm text-ink-3">
              Eloaitan puhelin {site.eloaittaPhone.note}:{' '}
              <a href={site.eloaittaPhone.href} className="font-semibold text-ink underline underline-offset-4" onClick={() => track('phone_click', { location: 'contact_eloaitta' })}>
                {site.eloaittaPhone.display}
              </a>
            </p>
          )}
        </div>
      </section>

      <section className="wrap pb-16 lg:pb-24" aria-labelledby="kartta">
        <h2 id="kartta" className="display mb-6 text-[clamp(1.7rem,1.3rem+1.4vw,2.4rem)]">
          Eloaitta kartalla
        </h2>
        <MapEmbed />
      </section>
    </>
  )
}
