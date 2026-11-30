import { Link } from 'react-router-dom'
import { ArrowRight, Mail, Phone } from 'lucide-react'
import { Key, type KeyKind } from '../components/brand/Keys'
import { JoinBand, PageHero } from '../components/ui/Blocks'
import { Credit, Photo } from '../components/ui/Photo'
import { timeline } from '../data/timeline'
import { site } from '../data/site'
import { track } from '../lib/analytics'

const keyOf = (k?: string): KeyKind | null => (k === 'vilja' || k === 'vaski' || k === 'kaski' ? k : null)

export function About() {
  return (
    <>
      <PageHero
        eyebrow="Yhdistys"
        title={
          <>
            Kaavin perinnetyötä <em>vuodesta {site.founded}.</em>
          </>
        }
        lead={
          <>
            Kaavin Pitäjäseura ry on vuonna {site.founded} perustettu kotiseutuyhdistys, joka vaalii kaavilaisia perinteitä monin tavoin. Seura ylläpitää paikallismuseo Eloaittaa ja Juutilan valimomuseota Vehkalahdessa ja on aktiivisesti mukana Metsähallituksen omistaman Telkkämäen kaskiperinnetilan toiminnassa.
          </>
        }
        aside={
          <figure>
            <Photo name="kellotapuli" priority sizes="(min-width: 1024px) 420px, 92vw" className="aspect-[4/5] w-full rounded-[22px] object-cover" />
            <figcaption className="mt-2 text-xs text-ink-3">
              <Credit name="kellotapuli" /> Tapuli on siirretty nykyiselle paikalleen vuonna 1815.
            </figcaption>
          </figure>
        }
      />

      <section className="wrap grid gap-10 py-14 lg:grid-cols-12 lg:gap-14 lg:py-20" aria-labelledby="tehtava">
        <div className="lg:col-span-5">
          <p className="label eyebrow">Tehtävä</p>
          <h2 id="tehtava" className="display mt-4 text-[clamp(1.9rem,1.4rem+1.8vw,2.8rem)]">
            ”Kaavin perinnetyö kaikissa muodoissaan.”
          </h2>
          <p className="mt-4 text-sm text-ink-3">Seuran oma kuvaus toiminnastaan Kaavin kunnan yhdistysluettelossa.</p>
        </div>
        <div className="prose-kp text-[1.08rem] text-ink-2 lg:col-span-7">
          <p>
            Käytännössä se tarkoittaa museoita, joiden ovet aukeavat kesäisin ja sopimuksesta, tarinoita, jotka kerrotaan eteenpäin, ja tapahtumia, joissa perinne tehdään taas todeksi: linturetkiä ja Puskasoittoa Telkkämäellä, runoiltoja tuvassa ja kansanlaulukirkkoa pihakentällä.
          </p>
          <p>
            Seura opastaa myös perinnetaidoissa. Kesäkuussa 2026 se ohjasi perinneaidan rakentamista Melttusvirran taistelujen muistomerkin ympärille yhdessä Pohjois-Savon Kestävät kylät -hankkeen kanssa. Kunnan 150-vuotisjuhlavuonna 2025 seura kokosi kunnan arkiston vanhoista valokuvista Kaavia kuvina -näyttelyt kirjastoon ja Eloaittaan.
          </p>
        </div>
      </section>

      <section className="on-dark bg-terva text-paper" aria-labelledby="aikajana">
        <div className="wrap py-16 lg:py-24">
          <p className="label eyebrow">Aikajana</p>
          <h2 id="aikajana" className="display mt-4 max-w-3xl text-[clamp(2rem,1.4rem+2.6vw,3.4rem)]">
            Lainajyvästöstä kotiseutumuseoksi – <em>yli 230 vuotta</em> pitäjän yhteistä historiaa.
          </h2>
          <ol className="relative mt-12 border-l border-paper/20 pl-8 sm:pl-10 lg:ml-[9rem] lg:pl-12">
            {timeline.map((t, i) => {
              const k = keyOf(t.key)
              return (
                <li key={t.year + t.title} className="reveal relative pb-10 last:pb-0" style={{ ['--d' as string]: `${(i % 3) * 0.06}s` }}>
                  <span
                    className={`absolute -left-[calc(2rem+6px)] top-2 size-3 rounded-full sm:-left-[calc(2.5rem+6px)] lg:-left-[calc(3rem+6px)] ${t.key === 'seura' ? 'bg-ruis ring-4 ring-ruis/25' : 'bg-paper/60'}`}
                    aria-hidden="true"
                  />
                  <span className="display block text-[1.7rem] text-ruis lg:absolute lg:-left-[12.5rem] lg:top-0 lg:w-[8.5rem] lg:text-right">{t.year}</span>
                  <div className="flex items-start gap-4">
                    <div>
                      <h3 className="font-display text-[1.35rem] leading-tight">{t.title}</h3>
                      <p className="mt-1 max-w-2xl text-paper/75">{t.text}</p>
                    </div>
                    {k && <Key kind={k} className="ml-auto hidden w-14 flex-none text-paper/25 sm:block" />}
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </section>

      <section className="wrap py-14 lg:py-20" aria-labelledby="yhteyshenkilot">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="label eyebrow">Yhteyshenkilöt</p>
            <h2 id="yhteyshenkilot" className="display mt-4 text-[clamp(1.9rem,1.4rem+1.8vw,2.8rem)]">
              Kenen puoleen kääntyä
            </h2>
          </div>
          <ul className="grid gap-5 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
            {[site.chair, site.secretary, site.juutilaGuide].map((c: { role: string; name: string; phone: { display: string; href: string }; email?: { display: string; href: string } }) => (
              <li key={c.name} className="rounded-[20px] border border-line bg-[#fbf8f1] p-6">
                <p className="label text-[0.68rem] text-puna">{c.role}</p>
                <p className="mt-2 font-display text-xl">{c.name}</p>
                <a href={c.phone.href} className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold hover:text-puna" onClick={() => track('phone_click', { location: 'about', role: c.role })}>
                  <Phone className="size-4 text-puna" aria-hidden="true" />
                  {c.phone.display}
                </a>
                {c.email && (
                  <a href={c.email.href} className="flex min-h-11 items-center gap-2 text-sm text-ink-2 [overflow-wrap:anywhere] hover:text-puna" onClick={() => track('email_click', { location: 'about' })}>
                    <Mail className="size-4 flex-none text-puna" aria-hidden="true" />
                    {c.email.display}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
        <Link to="/yhteystiedot" className="link-arrow mt-10">
          Kaikki yhteystiedot ja kartta
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </section>

      <JoinBand location="about" />
    </>
  )
}
