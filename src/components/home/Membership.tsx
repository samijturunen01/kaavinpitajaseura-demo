import { Link } from 'react-router-dom'
import { ArrowRight, Check } from 'lucide-react'
import { Key } from '../brand/Keys'
import { Wordmark } from '../brand/Wordmark'
import { JOIN_PATH } from '../../data/nav'
import { site } from '../../data/site'
import { track } from '../../lib/analytics'

const supports = [
  { title: 'Eloaitan ovet', text: 'Seura omistaa vuoden 1848 viljamakasiinin ja pitää sen kotiseutumuseona – kaavilaisten lahjoittamine esineineen.' },
  { title: 'Juutilan tarina', text: 'Pohjoismaisittain ainutlaatuinen hiekkavalumuseo vanhassa valimossa, jossa vaskea on valettu vuodesta 1881.' },
  { title: 'Telkkämäen kesä', text: 'Linturetki, Puskasoitto, Runon ja suven ilta ja maakirkko – seuran järjestämänä, kaikille avoimina.' },
]

/** Membership pitch: what the €10 keeps open, and how simple joining is. */
export function Membership() {
  return (
    <section className="relative" aria-labelledby="jasenyys-otsikko">
      <div className="wrap grid gap-12 py-16 lg:grid-cols-12 lg:gap-14 lg:py-24">
        <div className="reveal min-w-0 lg:col-span-5">
          {/* A membership card, in the spirit of an old paper member card. */}
          <div className="relative mx-auto max-w-md rotate-[-1.5deg] rounded-[18px] bg-[#fbf8f1] p-7 shadow-[0_40px_60px_-40px_rgb(29_25_21/0.65)] ring-1 ring-line sm:p-9">
            <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
              <Wordmark className="h-7 w-auto text-ink sm:h-9" title="" />
              <span className="label rounded-full border border-puna/40 px-2.5 py-1 text-[0.62rem] text-puna">Jäsenkortti</span>
            </div>
            <div className="my-7 border-t-2 border-dashed border-line" />
            <p className="label text-[0.68rem] text-ink-3">Vuosijäsenmaksu</p>
            <p className="display mt-2 text-[clamp(3.6rem,13vw,4.6rem)] leading-none text-puna">
              {site.membership.feeEur} €<span className="ml-2 font-sans text-xl font-semibold text-ink-2">/ vuosi</span>
            </p>
            <p className="mt-5 text-sm text-ink-2">
              Maksu seuran tilille <span className="whitespace-nowrap font-semibold text-ink">{site.membership.iban}</span>
            </p>
            <div className="mt-7 flex items-center gap-2 text-puna">
              <Key kind="vilja" className="w-14" />
              <Key kind="vaski" className="w-14" />
              <Key kind="kaski" className="w-14" />
            </div>
          </div>
        </div>

        <div className="min-w-0 lg:col-span-7">
          <div className="reveal">
            <p className="label eyebrow">Jäsenyys</p>
            <h2 id="jasenyys-otsikko" className="display mt-4 text-[clamp(2rem,1.4rem+2.6vw,3.4rem)]">
              Kymmenen euroa, joka pitää <em>kolme ovea</em> auki.
            </h2>
            <p className="lead mt-5">
              Pitäjäseura on jäsentensä varassa toimiva kotiseutuyhdistys. Jokainen jäsen on yksi avain lisää – ja tekee perinnetyön mahdolliseksi myös ensi kesänä.
            </p>
          </div>
          <ul className="mt-9 grid gap-5">
            {supports.map((s, i) => (
              <li key={s.title} className="reveal flex gap-4" style={{ ['--d' as string]: `${i * 0.08}s` }}>
                <span className="mt-1 grid size-8 flex-none place-items-center rounded-full bg-puna text-paper">
                  <Check className="size-4" aria-hidden="true" />
                </span>
                <span>
                  <strong className="block text-[1.08rem]">{s.title}</strong>
                  <span className="text-ink-2">{s.text}</span>
                </span>
              </li>
            ))}
          </ul>
          <div className="reveal mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link to={JOIN_PATH} className="btn btn-primary" onClick={() => track('join_click', { location: 'membership' })}>
              Täytä liittymislomake
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <span className="text-sm text-ink-3">Lomakkeen täyttäminen vie pari minuuttia.</span>
          </div>
        </div>
      </div>
    </section>
  )
}
