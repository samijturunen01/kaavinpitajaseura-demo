import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Key, keyFor } from '../components/brand/Keys'
import { places } from '../data/places'
import { JOIN_PATH } from '../data/nav'

export function NotFound() {
  return (
    <section className="paper-grain" aria-labelledby="ei-loydy">
      <div className="wrap grid gap-12 py-20 lg:grid-cols-12 lg:py-28">
        <div className="lg:col-span-7">
          <p className="label eyebrow">Virhe 404</p>
          <h1 id="ei-loydy" className="display mt-5 text-[clamp(2.4rem,1.6rem+3.4vw,4.4rem)]">
            Tähän oveen ei löytynyt <em>avainta.</em>
          </h1>
          <p className="lead mt-6 max-w-xl">Hakemaasi sivua ei ole – se on ehkä siirtynyt tai osoitteessa on kirjoitusvirhe. Näistä ovista pääset eteenpäin:</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/" className="btn btn-primary">
              Etusivulle
            </Link>
            <Link to={JOIN_PATH} className="btn btn-ghost">
              Liity jäseneksi
            </Link>
          </div>
        </div>
        <ul className="grid gap-4 lg:col-span-5">
          {places.map((p) => (
            <li key={p.id}>
              <Link to={p.path} className="group flex items-center gap-5 rounded-2xl border border-line bg-paper p-5 hover:border-puna">
                <Key kind={keyFor[p.id]} className="w-16 flex-none text-puna" />
                <span className="font-display text-xl">{p.name}</span>
                <ArrowRight className="ml-auto size-5 text-ink-3 group-hover:text-puna" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
