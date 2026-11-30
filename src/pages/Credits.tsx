import { PageHero } from '../components/ui/Blocks'
import { Photo } from '../components/ui/Photo'
import { photos, photoSources, type PhotoName } from '../data/photos'

export function Credits() {
  return (
    <>
      <PageHero
        eyebrow="Kuvalähteet"
        title="Kuvat ja käyttöoikeudet"
        lead="Sivuston valokuvat ja piirrokset ovat avoimesti lisensoituja kuvia Wikimedia Commonsista ja Museoviraston kokoelmista (Finna). Kuvia on rajattu ja pienennetty verkkokäyttöön. CC BY-SA -lisensoidut muokatut kuvat jaetaan samalla lisenssillä."
      />
      <section className="wrap py-14 lg:py-20" aria-label="Kuvaluettelo">
        <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {photoSources.map((s) => {
            const name = s.id as PhotoName
            return (
              <li key={s.id}>
                <Photo
                  name={name}
                  alt=""
                  sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 92vw"
                  className={`aspect-[4/3] w-full rounded-xl ${photos[name].drawing ? 'object-contain' : 'object-cover'} bg-paper-2`}
                />
                <p className="mt-3 font-semibold">{s.title}</p>
                <p className="text-sm text-ink-2">
                  {s.author}
                  {s.year ? `, ${s.year}` : ''} ·{' '}
                  <a href={s.licenseUrl} target="_blank" rel="noopener noreferrer license" className="underline underline-offset-2">
                    {s.license}
                  </a>
                </p>
                <a href={s.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-puna underline underline-offset-2">
                  Alkuperäinen kuva<span className="sr-only">: {s.title} (avautuu uuteen välilehteen)</span>
                </a>
              </li>
            )
          })}
        </ul>
        <p className="mt-14 max-w-3xl text-sm text-ink-3">
          Sanamerkki ”Kaavin Pitäjäseura ry.” on piirretty uudelleen vektorimuotoon seuran nykyisen tunnuksen pohjalta. Avainkuviot ja muu graafinen ilme ovat Hades Designin konseptiehdotusta.
        </p>
      </section>
    </>
  )
}
