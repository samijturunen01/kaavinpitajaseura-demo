import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import { Wordmark } from '../brand/Wordmark'
import { JOIN_PATH, mainNav } from '../../data/nav'
import { places } from '../../data/places'
import { site } from '../../data/site'
import { track } from '../../lib/analytics'
import { navScroll } from './ScrollManager'

export function Footer() {
  return (
    <footer className="on-dark bg-terva text-paper">
      <div className="wrap grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-4">
          <Link to="/" onClick={navScroll} className="inline-block rounded-md text-paper" aria-label={`${site.name} – etusivulle`}>
            <Wordmark className="h-12 w-auto" title="" />
          </Link>
          <p className="mt-6 max-w-sm text-paper/75">
            Kotiseutuyhdistys Kaavilla vuodesta {site.founded}. Ylläpidämme kotiseutumuseo Eloaittaa ja Juutilan valimomuseota ja järjestämme kesän tapahtumat Telkkämäellä.
          </p>
          <Link to={JOIN_PATH} className="btn btn-ruis btn-sm mt-7" onClick={(e) => { navScroll(e); track('join_click', { location: 'footer' }) }}>
            Liity jäseneksi
          </Link>
        </div>

        <div className="lg:col-span-3">
          <h2 className="label text-ruis">Yhteystiedot</h2>
          <ul className="mt-5 space-y-4 text-paper/85">
            <li>
              <span className="block text-sm text-paper/60">{site.chair.role}</span>
              <span className="block font-semibold text-paper">{site.chair.name}</span>
              <a href={site.chair.phone.href} className="mt-1 inline-flex min-h-11 items-center gap-2 hover:text-ruis" onClick={() => track('phone_click', { location: 'footer' })}>
                <Phone className="size-4 text-ruis" aria-hidden="true" />
                {site.chair.phone.display}
              </a>
              <br />
              <a href={site.chair.email.href} className="inline-flex min-h-11 items-center gap-2 break-all hover:text-ruis" onClick={() => track('email_click', { location: 'footer' })}>
                <Mail className="size-4 flex-none text-ruis" aria-hidden="true" />
                {site.chair.email.display}
              </a>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="label text-ruis">Kohteet</h2>
          <ul className="mt-5 space-y-4">
            {places.map((p) => (
              <li key={p.id}>
                <Link to={p.path} className="font-semibold text-paper underline decoration-paper/25 underline-offset-4 hover:decoration-ruis">
                  {p.name}
                </Link>
                <span className="mt-1 flex items-start gap-2 text-sm text-paper/65">
                  <MapPin className="mt-0.5 size-4 flex-none text-ruis/80" aria-hidden="true" />
                  {p.address.street}, {p.address.postal}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Alavalikko" className="lg:col-span-2">
          <h2 className="label text-ruis">Sivusto</h2>
          <ul className="mt-5 space-y-1">
            {mainNav.map((n) => (
              <li key={n.to}>
                <Link to={n.to} onClick={navScroll} className="inline-flex min-h-10 items-center text-paper/85 hover:text-ruis">
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to={JOIN_PATH} onClick={navScroll} className="inline-flex min-h-10 items-center text-paper/85 hover:text-ruis">
                Jäseneksi
              </Link>
            </li>
            <li>
              <Link to="/kuvalahteet" onClick={navScroll} className="inline-flex min-h-10 items-center text-paper/85 hover:text-ruis">
                Kuvalähteet
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      <div className="border-t border-paper/15">
        <div className="wrap flex flex-col gap-3 py-6 text-sm text-paper/70 md:flex-row md:items-center md:justify-between">
          <p>© {site.name}</p>
          <p data-testid="concept-demo">
            <span className="label mr-2 rounded-full border border-ruis/50 px-2.5 py-1 text-[0.65rem] text-ruis">Konseptidemo</span>
            Hades Designin ehdotus seuran omaksi verkkosivustoksi – ei Kaavin Pitäjäseuran virallinen sivusto. Lomakkeet eivät lähetä tietoja.
          </p>
        </div>
      </div>
    </footer>
  )
}
