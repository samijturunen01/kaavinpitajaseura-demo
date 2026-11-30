import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Credit, Photo } from '../ui/Photo'
import { formatDate, season2026, traditions } from '../../data/events'
import { track } from '../../lib/analytics'

/** The association's recurring summer at Telkkämäki – all four appear in both the 2018 and 2026 programmes. */
export function Season() {
  return (
    <section className="on-dark relative overflow-hidden bg-sammal text-paper" aria-labelledby="kesa-otsikko">
      <div className="absolute inset-0 opacity-30" aria-hidden="true">
        <Photo name="kaski-polttajat" alt="" sizes="100vw" className="h-full w-full object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-sammal via-sammal/90 to-sammal" aria-hidden="true" />

      <div className="wrap relative py-16 lg:py-24">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="reveal lg:col-span-7">
            <p className="label eyebrow">Kesä Telkkämäellä</p>
            <h2 id="kesa-otsikko" className="display mt-4 text-[clamp(2rem,1.4rem+2.6vw,3.4rem)]">
              Linnunlaulua, pelimanneja ja runoja <em>kaskimaan</em> laidalla.
            </h2>
          </div>
          <p className="lead reveal lg:col-span-5" style={{ ['--d' as string]: '0.1s' }}>
            Pitäjäseuran kesä kulkee vuodesta toiseen samaa rataa: neljä perinnetapahtumaa Telkkämäen perinnetilalla, yhdessä Metsähallituksen ja seurakunnan kanssa. Tapahtumat ovat avoimia kaikille.
          </p>
        </div>

        <ol className="mt-12 grid gap-px overflow-hidden rounded-[22px] border border-paper/15 bg-paper/15 sm:grid-cols-2 lg:grid-cols-4">
          {traditions.map((t, i) => {
            const ev = season2026.find((e) => e.tradition === t.id)
            const d = ev ? formatDate(ev.date) : null
            return (
              <li key={t.id} className="reveal flex flex-col bg-sammal/95 p-6 lg:p-7" style={{ ['--d' as string]: `${i * 0.07}s` }}>
                <span className="label text-[0.68rem] text-ruis">{t.month}</span>
                <h3 className="mt-3 font-display text-[1.45rem] leading-tight">{t.title}</h3>
                <p className="mt-3 text-paper/75">{t.text}</p>
                {d && ev && (
                  <p className="mt-auto pt-6 text-sm text-paper/60">
                    Kesällä 2026: {d.label}
                    {ev.time ? ` klo ${ev.time}` : ''}
                  </p>
                )}
              </li>
            )
          })}
        </ol>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl text-paper/75">Kesän 2027 päivämäärät päivitetään tapahtumasivulle, kun ne on vahvistettu.</p>
          <Link to="/tapahtumat" className="btn btn-ghost btn-sm self-start" onClick={() => track('cta_click', { location: 'season', label: 'tapahtumat' })}>
            Kaikki tapahtumat
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <p className="mt-10 text-xs text-paper/50">
          Taustakuva: <Credit name="kaski-polttajat" />
        </p>
      </div>
    </section>
  )
}
