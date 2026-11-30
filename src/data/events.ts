/**
 * Events organised or co-organised by Kaavin Pitäjäseura.
 * Summer 2026: kaavi.fi Telkkämäki page (updated 21.5.2026) and the perinneaita bulletin (kaavi.fi, 6/2026).
 * Summer 2025: kaavi.fi event page "Kaavia kuvina". 2018: the association's own calendar on kotiseudut.fi.
 * The 2027 programme has not been published yet – nothing here may be presented as a future date.
 */
export type EventPlace = 'telkkamaki' | 'eloaitta' | 'kaavi' | 'muu'

export interface SeasonEvent {
  date: string // ISO
  time?: string
  title: string
  place: string
  placeId: EventPlace
  body: string
  organisers: string
  tradition?: TraditionId
}

export type TraditionId = 'linturetki' | 'puskasoitto' | 'runoilta' | 'maakirkko'

export const season2026: SeasonEvent[] = [
  {
    date: '2026-06-06',
    time: '7.00',
    title: 'Linturetki',
    place: 'Telkkämäen pihapiiri ja ympäristö',
    placeId: 'telkkamaki',
    body: 'Aamuinen retki Telkkämäen pihapiirissä ja ympäristössä. Oppaana Juha Väätäinen. Omat eväät mukaan!',
    organisers: 'Kaavin Pitäjäseura',
    tradition: 'linturetki',
  },
  {
    date: '2026-06-14',
    time: '12.00',
    title: 'Luonnonkukkien päivä ja Puskasoitto',
    place: 'Telkkämäki',
    placeId: 'telkkamaki',
    body: 'Ensin tutustutaan Telkkämäen niittyihin oppaan kanssa yhdessä retkeillen. Sen jälkeen paikalliset pelimannit ja musikantit valtaavat pihakentän estradin. Kahvitarjoilu.',
    organisers: 'Kaavin Pitäjäseura ja Metsähallitus',
    tradition: 'puskasoitto',
  },
  {
    date: '2026-06-16',
    time: '9.00',
    title: 'Rakennetaan yhdessä perinneaitaa',
    place: 'Melttusvirran taistelujen muistomerkki, Luikonlahdentien ja Melttusvirrantien kulma',
    placeId: 'kaavi',
    body: 'Ohjattua perinneaidan tekoa muistomerkin ympärille. Aiempaa kokemusta ei tarvittu, ja mukaan saattoi tulla myös vain katsomaan ja juttelemaan. Ohjauksen tarjosi Kaavin Pitäjäseura.',
    organisers: 'Pohjois-Savon Kestävät kylät -hanke ja Kaavin Pitäjäseura',
  },
  {
    date: '2026-07-03',
    time: '18.00',
    title: 'Runon ja suven ilta',
    place: 'Telkkämäen tupa',
    placeId: 'telkkamaki',
    body: 'Tunnelmallinen ilta Telkkämäen tuvassa Eino Leinon päivän hengessä. Jokainen sai tuoda lempirunonsa. Mukana pappi Marjaana Savolainen.',
    organisers: 'Kaavin Pitäjäseura ja Järvi-Kuopion seurakunta',
    tradition: 'runoilta',
  },
  {
    date: '2026-08-09',
    time: '10.00',
    title: 'Maakirkko',
    place: 'Telkkämäen pihakenttä',
    placeId: 'telkkamaki',
    body: 'Perinteinen kansanlaulukirkko Telkkämäen pihakentällä. Pappina Jarkko Hyvärinen.',
    organisers: 'Kaavin Pitäjäseura ja Järvi-Kuopion seurakunta',
    tradition: 'maakirkko',
  },
]

/** Recurring summer traditions – each appears in both the 2018 and 2026 programmes. */
export const traditions: { id: TraditionId; month: string; title: string; text: string }[] = [
  {
    id: 'linturetki',
    month: 'Touko–kesäkuu',
    title: 'Linturetki Telkkämäessä',
    text: 'Alkukesän aamu kaskimaisemassa oppaan kanssa – kiikarit ja eväät mukaan.',
  },
  {
    id: 'puskasoitto',
    month: 'Kesäkuu',
    title: 'Luonnonkukkien päivä ja Puskasoitto',
    text: 'Niittyretki oppaan johdolla, sitten pelimannit ja musikantit valtaavat pihakentän estradin.',
  },
  {
    id: 'runoilta',
    month: 'Heinäkuu',
    title: 'Runon ja suven ilta',
    text: 'Tunnelmallinen ilta Telkkämäen tuvassa Eino Leinon päivän hengessä. Tuo lempirunosi.',
  },
  {
    id: 'maakirkko',
    month: 'Heinä–elokuu',
    title: 'Kansanlaulukirkko',
    text: 'Perinteinen maakirkko Telkkämäen pihakentällä yhdessä seurakunnan kanssa.',
  },
]

/** Earlier highlights that show the breadth of the association's work. */
export const pastHighlights: { year: string; title: string; text: string }[] = [
  {
    year: '2025',
    title: 'Kaavia kuvina',
    text: 'Kunnan 150-vuotisen historian innoittamana pitäjäseura pystytti valokuvanäyttelyt Kaavin kirjastoon ja Eloaittaan. Kuvat koottiin kunnan arkiston vanhoista valokuvista, ja kuntalaiset saivat tuoda näytteille myös omia kuviaan.',
  },
  {
    year: '2018',
    title: 'Kirkkokävely',
    text: 'Noin 15 kilometrin kävely Säyneisen Venäänahosta Aittomäen hartaushetkeen. Myös kesätori ja yhteislaulu Kaavin torilla kuuluivat seuran kesään.',
  },
]

const weekdays = ['su', 'ma', 'ti', 'ke', 'to', 'pe', 'la']
export function formatDate(iso: string) {
  const d = new Date(`${iso}T12:00:00`)
  return { day: d.getDate(), month: d.getMonth() + 1, weekday: weekdays[d.getDay()], label: `${weekdays[d.getDay()]} ${d.getDate()}.${d.getMonth() + 1}.${d.getFullYear()}` }
}
