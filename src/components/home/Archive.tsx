import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Credit, Drawing, Photo } from '../ui/Photo'
import { track } from '../../lib/analytics'

/**
 * "Kaavi ennen" – archive photographs (I. K. Inha 1890, Museovirasto, CC BY 4.0) and Samuli
 * Paulaharju's 1907 drawings. Ties to the association's 2025 exhibition "Kaavia kuvina", for which
 * residents could bring their own photos – and invites visitors to share theirs.
 */
export function Archive() {
  return (
    <section className="paper-grain relative overflow-hidden border-t border-line" aria-labelledby="arkisto-otsikko">
      <div className="wrap grid gap-12 py-16 lg:grid-cols-12 lg:gap-14 lg:py-24">
        <div className="lg:col-span-5 lg:pt-6">
          <div className="reveal">
            <p className="label eyebrow">Kaavi ennen</p>
            <h2 id="arkisto-otsikko" className="display mt-4 text-[clamp(2rem,1.4rem+2.6vw,3.4rem)]">
              Kypäräiseltä katsottuna, <em>vuonna 1890.</em>
            </h2>
            <p className="lead mt-5">
              Valokuvaaja I. K. Inha kuvasi Kaavin vaaramaisemia jo 1800-luvulla. Kesällä 2025 pitäjäseura kokosi kunnan arkiston vanhoista kuvista Kaavia kuvina -näyttelyt kirjastoon ja Eloaittaan – ja kuntalaiset saivat tuoda näytteille omiaan.
            </p>
            <p className="mt-5 text-ink-2">
              Onko sinulla vanhoja kaavilaisia valokuvia, esineitä tai muistitietoa? Eloaitan esinekokoelma on syntynyt kaavilaisten lahjoituksista.
            </p>
            <Link
              to="/yhteystiedot?aihe=lahjoitus#yhteydenotto"
              className="link-arrow mt-7"
              onClick={() => track('cta_click', { location: 'archive', label: 'lahjoitus' })}
            >
              Kerro, mitä sinulla on
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <Drawing name="paulaharju-lato" className="reveal mt-12 hidden w-[78%] opacity-80 lg:block" />
          <p className="mt-2 hidden text-xs text-ink-3 lg:block">
            <Credit name="paulaharju-lato" />
          </p>
        </div>

        <div className="grid grid-cols-12 gap-4 sm:gap-6 lg:col-span-7">
          <figure className="mount reveal col-span-12 self-start sm:col-span-7 sm:rotate-[-1deg]">
            <Photo name="inha-kyparainen" sizes="(min-width: 1024px) 380px, (min-width: 640px) 55vw, 90vw" className="w-full sepia-[.15]" />
            <figcaption className="mt-2 text-xs text-ink-3">
              <Credit name="inha-kyparainen" />
            </figcaption>
          </figure>
          <div className="col-span-12 flex flex-col gap-6 sm:col-span-5 sm:pt-16">
            <figure className="mount reveal sm:rotate-[1.5deg]" style={{ ['--d' as string]: '0.1s' }}>
              <Photo name="inha-nilsiaan" sizes="(min-width: 1024px) 280px, (min-width: 640px) 38vw, 90vw" className="w-full" />
              <figcaption className="mt-2 text-xs text-ink-3">
                <Credit name="inha-nilsiaan" />
              </figcaption>
            </figure>
            <figure className="reveal" style={{ ['--d' as string]: '0.2s' }}>
              <Drawing name="paulaharju-uuni" sizes="(min-width: 1024px) 280px, 60vw" className="w-full max-w-xs opacity-85" />
              <figcaption className="mt-1 text-xs text-ink-3">
                <Credit name="paulaharju-uuni" />
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  )
}
