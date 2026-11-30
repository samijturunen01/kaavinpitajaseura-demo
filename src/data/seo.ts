import { places } from './places'

export interface RouteMeta {
  path: string
  label: string
  title: string
  description: string
}

/** One entry per prerendered route (scripts/prerender.mjs). */
export const routes: RouteMeta[] = [
  {
    path: '/',
    label: 'Etusivu',
    title: 'Kaavin Pitäjäseura ry – Eloaitta, Juutilan valimomuseo ja Telkkämäki | Kaavi',
    description:
      'Vuonna 1965 perustettu kotiseutuyhdistys vaalii kaavilaista perinnettä: kotiseutumuseo Eloaitta, Juutilan valimomuseo ja kesän tapahtumat Telkkämäellä. Liity jäseneksi – 10 € vuodessa.',
  },
  {
    path: '/kohteet',
    label: 'Kohteet',
    title: 'Kohteet – Eloaitta, Juutilan valimomuseo ja Telkkämäki | Kaavin Pitäjäseura',
    description:
      'Kolme kaavilaisen perinteen kohdetta: 1840-luvun viljamakasiini Eloaitta, Juutilan hiekkavalumuseo ja Telkkämäen kaskiperinnetila. Aukiolot, osoitteet ja reittiohjeet.',
  },
  ...places.map((p) => ({ path: p.path, label: p.name, title: p.seo.title, description: p.seo.description })),
  {
    path: '/tapahtumat',
    label: 'Tapahtumat',
    title: 'Tapahtumat – kesän perinteet Telkkämäellä ja Kaavilla | Kaavin Pitäjäseura',
    description:
      'Linturetki, luonnonkukkien päivä ja Puskasoitto, Runon ja suven ilta sekä maakirkko Telkkämäellä. Katso kesän 2026 ohjelma ja seuran vuotuiset perinteet.',
  },
  {
    path: '/jaseneksi',
    label: 'Jäseneksi',
    title: 'Liity jäseneksi – vuosijäsenmaksu 10 € | Kaavin Pitäjäseura ry',
    description:
      'Liity Kaavin Pitäjäseuraan ja ole mukana vaalimassa Eloaittaa, Juutilan valimomuseota ja Telkkämäen kesätapahtumia. Vuosijäsenmaksu 10 euroa. Liittyminen vie pari minuuttia.',
  },
  {
    path: '/yhdistys',
    label: 'Yhdistys',
    title: 'Yhdistys – kaavilaista perinnetyötä vuodesta 1965 | Kaavin Pitäjäseura ry',
    description:
      'Kaavin Pitäjäseura on vuonna 1965 perustettu kotiseutuyhdistys. Tutustu seuran tehtävään, historiaan lainajyvästöstä Eloaittaan ja seuran yhteyshenkilöihin.',
  },
  {
    path: '/yhteystiedot',
    label: 'Yhteystiedot',
    title: 'Yhteystiedot – puheenjohtaja, museot ja kartta | Kaavin Pitäjäseura ry',
    description:
      'Puheenjohtaja Marja-Leena Kantell, puh. 040 706 0882. Eloaitta, Kaavintie 7, Kaavi. Juutilan valimon esittelyt puh. 045 101 3131. Kysy ryhmävierailuista ja tapahtumista.',
  },
  {
    path: '/kuvalahteet',
    label: 'Kuvalähteet',
    title: 'Kuvalähteet ja lisenssit | Kaavin Pitäjäseura ry',
    description: 'Sivuston valokuvien ja piirrosten tekijät, lähteet ja käyttöoikeudet (Wikimedia Commons, Museovirasto / Finna).',
  },
  {
    path: '/404',
    label: 'Sivua ei löytynyt',
    title: 'Sivua ei löytynyt | Kaavin Pitäjäseura ry',
    description: 'Hakemaasi sivua ei löytynyt. Palaa etusivulle, tutustu kohteisiin tai liity jäseneksi.',
  },
]

export const metaFor = (path: string) => routes.find((r) => r.path === path) ?? routes[routes.length - 1]
