import { site } from './site'

/** Membership questions. Only verified facts; open items are listed in docs/CONTENT_SOURCES.md. */
export const membershipFaq: { q: string; a: string }[] = [
  {
    q: 'Paljonko jäsenyys maksaa?',
    a: `Vuosijäsenmaksu on ${site.membership.feeEur} euroa. Maksu suoritetaan seuran tilille ${site.membership.iban}.`,
  },
  {
    q: 'Pitääkö asua Kaavilla?',
    a: 'Seuran liittymisohjeissa ei ole asuinpaikkaan liittyviä ehtoja. Jäseneksi on tervetullut jokainen, jolle kaavilainen perinne on tärkeä – myös entinen kaavilainen tai kesäasukas.',
  },
  {
    q: 'Mihin jäsenmaksu käytetään?',
    a: 'Pitäjäseura ylläpitää kotiseutumuseo Eloaittaa ja Juutilan valimomuseota ja järjestää kesän tapahtumat Telkkämäellä. Jäsenet ja jäsenmaksut ovat yhdistyksen toiminnan perusta.',
  },
  {
    q: 'Voinko osallistua tapahtumiin, vaikka en ole jäsen?',
    a: 'Voit. Seuran tapahtumat ovat avoimia kaikille. Jäsenenä olet kuitenkin mukana mahdollistamassa niitä – ja pääset halutessasi tekemään perinnetyötä itse.',
  },
  {
    q: 'Minulla on vanhoja kaavilaisia esineitä tai valokuvia. Kiinnostaako se seuraa?',
    a: 'Eloaitan esineistö koostuu kaavilaisten seuralle lahjoittamista esineistä, ja Kaavia kuvina -näyttelyyn kuntalaiset saivat tuoda omia valokuviaan. Ota yhteyttä puheenjohtajaan, niin kerrot mitä sinulla on.',
  },
]
