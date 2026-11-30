/**
 * Verified facts about Kaavin Pitäjäseura ry. Sources and open questions: docs/CONTENT_SOURCES.md.
 * Contacts: kaavi.fi association register (Yhdistykset) and museum pages, read 30.11.2026.
 * Membership fee and bank account: the association's own page on kotiseudut.fi (undated – confirm).
 */

const tel = (display: string) => ({ display, href: `tel:+358${display.replace(/\s/g, '').replace(/^0/, '')}` })

export const site = {
  name: 'Kaavin Pitäjäseura ry',
  shortName: 'Kaavin Pitäjäseura',
  founded: 1965,
  type: 'Kotiseutuyhdistys',
  municipality: 'Kaavi',
  region: 'Pohjois-Savo',
  /** The association's own summary (kaavi.fi, Yhdistykset). */
  purpose: 'Kaavin perinnetyö kaikissa muodoissaan.',

  chair: {
    role: 'Puheenjohtaja',
    name: 'Marja-Leena Kantell',
    phone: tel('040 706 0882'),
    email: { display: 'marjaleka@gmail.com', href: 'mailto:marjaleka@gmail.com' },
  },
  secretary: {
    role: 'Sihteeri',
    name: 'Merja Marin',
    phone: tel('040 508 0839'),
  },
  juutilaGuide: {
    role: 'Juutilan valimon esittelyt',
    name: 'Jukka Tirkkonen',
    phone: tel('045 101 3131'),
  },
  eloaittaPhone: { ...tel('040 542 0233'), note: 'kesäisin' },

  membership: {
    feeEur: 10,
    iban: 'FI61 5096 0040 0003 29',
  },
}

export type Contact = { display: string; href: string }
