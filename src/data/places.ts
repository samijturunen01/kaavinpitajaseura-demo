import type { PhotoName } from './photos'

/**
 * The association's three heritage sites ("kolme avainta"). Facts: kaavi.fi museum pages
 * (Eloaitta 16.7.2025, Juutila 6.8.2026, Telkkämäki 21.5.2026), fi.wikipedia, pohjois-savonmuisti.fi.
 * Telkkämäki is owned by Metsähallitus – the association organises events there, it does not run the farm.
 */
export type PlaceId = 'eloaitta' | 'juutila' | 'telkkamaki'

export interface Fact {
  label: string
  value: string
}

export interface Place {
  id: PlaceId
  path: string
  name: string
  short: string
  /** Name of the key in the "Kolme avainta" concept. */
  key: string
  keyWord: string
  year: string
  yearLabel: string
  kicker: string
  lead: string
  role: string
  photo: PhotoName
  /** object-position for cropped uses of the main photo */
  focus: string
  facts: Fact[]
  visit: { status: string; detail: string }
  address: { street: string; postal: string; maps: string }
  sections: { title: string; body: string[] }[]
  gallery: PhotoName[]
  faq: { q: string; a: string }[]
  seo: { title: string; description: string }
}

const maps = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`

export const places: Place[] = [
  {
    id: 'eloaitta',
    path: '/kohteet/eloaitta',
    name: 'Kotiseutumuseo Eloaitta',
    short: 'Eloaitta',
    key: 'Viljan avain',
    keyWord: 'Vilja',
    year: '1848',
    yearLabel: 'viljamakasiini valmistui',
    kicker: 'Kotiseutumuseo Kaavin kirkonkylässä',
    lead:
      'Eloaitta on 1840-luvulla valmistunut pitäjän viljamakasiini, jossa pääsee tutustumaan entisajan kaavilaisten elämään. Museon esineistö on kaavilaisten pitäjäseuralle lahjoittamaa.',
    role: 'Pitäjäseura omistaa rakennuksen ja ylläpitää museota.',
    photo: 'eloaitta',
    focus: '74% 50%',
    facts: [
      { label: 'Rakennettu', value: '1845–1848' },
      { label: 'Museona', value: 'vuodesta 1979' },
      { label: 'Seuran omistuksessa', value: 'vuodesta 2011' },
      { label: 'Osoite', value: 'Kaavintie 7, Kaavi' },
    ],
    visit: {
      status: 'Avoinna kesäisin',
      detail: 'Aukioloajat ilmoitetaan kesäkausittain. Kesäisin museoon voi soittaa numeroon 040 542 0233.',
    },
    address: { street: 'Kaavintie 7', postal: '73600 Kaavi', maps: maps('Eloaitta, Kaavintie 7, 73600 Kaavi') },
    sections: [
      {
        title: 'Pitäjän yhteinen vilja-aitta',
        body: [
          'Kaavin ensimmäinen lainajyvästö perustettiin kuninkaallisella asetuksella 11.9.1794. Nykyinen makasiinirakennus rakennettiin vuosina 1845–1848 täydentämään ahtaaksi käynyttä yhteistä viljavarastoa. Rakennustyö annettiin vähiten pyytäneelle – rovasti J. A. Ottelinille 167 tynnyrin viljasta.',
          'Lainajyvästö oli katovuosina elinehto: sieltä saatiin niin siemen- kuin syömäviljaa. Vuodesta 1859 makasiinissa oli kaksi osastoa, siemen- ja hätäapujyvästö.',
        ],
      },
      {
        title: 'Ovi, jota kukaan ei avannut yksin',
        body: [
          'Makasiinin oven avaamiseen tarvittiin kolme avainta. Kaksi oli johtokunnan hallussa ja yksi makasiinin hoitajalla, joten ovelle piti tulla kaikkien kolmen avaimenhaltijan yhdessä.',
          'Viimeinen päätös viljan hankinnasta tehtiin 23.11.1940, jolloin seuraavan kevään kylvöihin päätettiin hankkia 2 000 kiloa kauransiemeniä. Sen jälkeen makasiini oli pitkään osuuskaupan varastona.',
        ],
      },
      {
        title: 'Varastosta kotiseutumuseoksi',
        body: [
          'Ajatus makasiinin kunnostamisesta syntyi 1976. Vuonna 1979 Kaavin Pitäjäseura vuokrasi rakennuksen, makasiini siivottiin ja kunnostettiin, ja niin syntyi Eloaitta. Vuonna 2011 rakennus siirtyi Kaavin Maatalousseuralta pitäjäseuran omistukseen.',
          'Kaavin kunta on mukana museon toiminnassa palkkaamalla kesäksi nuoria museo-oppaiksi. Makasiinin tilat sopivat myös seuran kokouksiin ja kulttuuritilaisuuksiin – kesällä 2025 Eloaitassa oli esillä Kaavia kuvina -valokuvanäyttely kunnan arkiston vanhoista kuvista.',
        ],
      },
    ],
    gallery: ['eloaitta', 'paulaharju-lato'],
    faq: [
      {
        q: 'Milloin Eloaitta on auki?',
        a: 'Eloaitta on avoinna kesäisin. Tarkat aukioloajat ilmoitetaan kesäkausittain; kesäisin museoon voi soittaa numeroon 040 542 0233.',
      },
      {
        q: 'Mistä museon esineet ovat peräisin?',
        a: 'Museon esineistö koostuu yksityisten ihmisten pitäjäseuralle lahjoittamista esineistä.',
      },
      {
        q: 'Missä Eloaitta sijaitsee?',
        a: 'Kaavin kirkonkylän keskustassa osoitteessa Kaavintie 7. Museon edustalla on Kivenraivaajien muistomerkki (1983), ja takana muistomerkki Kaavin ensimmäisistä kirkoista.',
      },
    ],
    seo: {
      title: 'Kotiseutumuseo Eloaitta – 1840-luvun viljamakasiini, Kaavi | Kaavin Pitäjäseura',
      description:
        'Eloaitta on Kaavin kotiseutumuseo vuoden 1848 viljamakasiinissa, Kaavintie 7. Avoinna kesäisin. Museota ylläpitää Kaavin Pitäjäseura.',
    },
  },
  {
    id: 'juutila',
    path: '/kohteet/juutilan-valimomuseo',
    name: 'Juutilan valimomuseo',
    short: 'Juutilan valimomuseo',
    key: 'Vasken avain',
    keyWord: 'Vaski',
    year: '1881',
    yearLabel: 'valimotyö alkoi Juutilassa',
    kicker: 'Hiekkavalumuseo Kaavin Vehkalahdessa',
    lead:
      'Pohjoismaisittain ainutlaatuinen hiekkavalumuseo toimii Juutilan vanhan valimon tiloissa. Juutilan tilalla on valettu vaskea perinteisin menetelmin vuodesta 1881.',
    role: 'Lisätiedot ja museoon tutustuminen pitäjäseuran kautta.',
    photo: 'juutila-verstas',
    focus: '45% 50%',
    facts: [
      { label: 'Valimotyö alkoi', value: '1881' },
      { label: 'Museo avattiin', value: 'kesäkuussa 2004' },
      { label: 'Menetelmä', value: 'hiekkavalu' },
      { label: 'Osoite', value: 'Juutilantie 224, Vehkalahti' },
    ],
    visit: {
      status: 'Avoinna tilauksesta',
      detail: 'Sovi tutustuminen etukäteen: valimon esittelyt Jukka Tirkkonen, puh. 045 101 3131.',
    },
    address: { street: 'Juutilantie 224', postal: '73500 Juankoski', maps: maps('Juutilan valimo, Juutilantie 224, 73500 Juankoski') },
    sections: [
      {
        title: 'Kulkusesta kirkonkelloon',
        body: [
          'Valimotoiminnan katsotaan alkaneen Juutilassa vuonna 1881, kun valaja Heikki Juutilainen onnistui monen yrityksen jälkeen valamaan onton kulkusen. Valikoimaksi muodostui ajalleen tyypillinen kokoelma kelloja, kulkusia ja tiukuja – ja tuotekehittelyn ansiosta niin tunnistettavia tyylipiirteitä, että Juutilan esineet voidaan erottaa omaksi ryhmäkseen.',
          '1960-luvulla tuotantoon tulivat kirkonkellot, joista tuli 1980- ja 1990-luvuilla valimon tärkein tuoteryhmä.',
        ],
      },
      {
        title: 'Hiekkavalu – muotti luonnonhiekasta',
        body: [
          'Juutilassa käytetään niin sanottua hiekkavalumenetelmää: valumuotit valmistetaan luonnonhiekasta malliesineiden avulla. Museo esittelee tätä perinteistä työtapaa vanhassa verstaassa, jossa sitä on tehty.',
          'Nykyiset valimon tilat valmistuivat vuonna 1983, ja vanha verstas kunnostettiin museoksi. Juutilan vanhan valimon avajaiset pidettiin kesäkuussa 2004.',
        ],
      },
    ],
    gallery: ['juutila-verstas', 'juutila-siirto'],
    faq: [
      {
        q: 'Voiko Juutilan valimomuseoon tulla ilman ennakkovarausta?',
        a: 'Museo on avoinna tilauksesta, joten tutustuminen kannattaa sopia etukäteen. Valimon esittelyistä vastaa Jukka Tirkkonen, puh. 045 101 3131.',
      },
      {
        q: 'Onko valimomuseo sama asia kuin Juutilan valimo?',
        a: 'Museo toimii Juutilan vanhan valimon tiloissa. Nykyiset valimon tilat valmistuivat vuonna 1983, ja vanha verstas kunnostettiin museoksi.',
      },
    ],
    seo: {
      title: 'Juutilan valimomuseo – hiekkavalumuseo Kaavin Vehkalahdessa | Kaavin Pitäjäseura',
      description:
        'Pohjoismaisittain ainutlaatuinen hiekkavalumuseo Juutilan vanhassa valimossa. Vaskenvalua vuodesta 1881. Avoinna tilauksesta – esittelyt puh. 045 101 3131.',
    },
  },
  {
    id: 'telkkamaki',
    path: '/kohteet/telkkamaki',
    name: 'Telkkämäen kaskiperinnetila',
    short: 'Telkkämäki',
    key: 'Kasken avain',
    keyWord: 'Kaski',
    year: '1900',
    yearLabel: 'Telkkämäki itsenäistyi tilaksi',
    kicker: 'Kaskiperinnetila ja luonnonsuojelualue',
    lead:
      'Telkkämäessä savolainen kaskikulttuurimaisema on yhä elävä: maata viljellään perinteisin työmenetelmin ja kaski poltetaan joka kesä. Pitäjäseura järjestää tilalla kesän tapahtumia yhdessä Metsähallituksen ja seurakunnan kanssa.',
    role: 'Tilan omistaa Metsähallitus. Pitäjäseura on aktiivisesti mukana sen toiminnassa.',
    photo: 'telkkamaki-tupa',
    focus: '40% 50%',
    facts: [
      { label: 'Torppa', value: 'jo ennen isojakoa 1700-luvulla' },
      { label: 'Luontopolut', value: '0,9 km ja 1,9 km' },
      { label: 'Pääsy', value: 'maksuton' },
      { label: 'Osoite', value: 'Kaiturintie 419, Kaavi' },
    ],
    visit: {
      status: 'Pihapiiri ja polut avoinna aina',
      detail: 'Perinnetilaan tutustuminen on maksutonta. Talon ovet ovat auki tapahtumien aikaan ja silloin, kun henkilökuntaa on paikalla luonnonhoitotöissä.',
    },
    address: { street: 'Kaiturintie 419', postal: '73600 Kaavi', maps: maps('Telkkämäen luonnonsuojelualue, Kaiturintie 419, 73600 Kaavi') },
    sections: [
      {
        title: 'Kaskimaisema, joka muistaa vuosisadan vaihteen',
        body: [
          'Telkkämäellä on ollut torppa ja muutaman aarin peltotilkku jo ennen isojakoa 1700-luvun puolivälissä. Telkkämäki-niminen palsta erotettiin virallisesti Mustolanmäestä 1870-luvulla, ja vuonna 1900 tila itsenäistyi.',
          'Kaskiviljelyn aikakausi näkyy yhä maisemassa: lehtimetsissä, kiviraunioissa ja nauriskuopissa. Rakennukset ja pihapiiri on entisöity 1900-luvun alun perinnemaiseman nähtävyyskohteeksi.',
        ],
      },
      {
        title: 'Kaksi polkua kaskimailla',
        body: [
          'Pihapiirin lisäksi Telkkämäen luontoon voi tutustua kahdella luontopolulla, jotka kulkevat muinaisissa ja nykyisissä kaskimaisemissa: 0,9 kilometrin Laidunkierto ja 1,9 kilometrin Rietulan kierto.',
          'Luonnonsuojelualueella metsästys, leiriytyminen ja avotulenteko on kielletty. Sieniä ja marjoja saa poimia vapaasti.',
        ],
      },
      {
        title: 'Pitäjäseuran kesä Telkkämäellä',
        body: [
          'Pitäjäseura järjestää Telkkämäellä kesän perinteiset tapahtumat: linturetken alkukesän aamuna, valtakunnallisen luonnonkukkien päivän ja Puskasoiton, Runon ja suven illan sekä kansanlaulukirkon pihakentällä.',
        ],
      },
    ],
    gallery: ['kaski-polttajat', 'telkkamaki-savusauna', 'telkkamaki-lampaat', 'kaskialue', 'tuohivirsut', 'telkkamaki-talvi'],
    faq: [
      {
        q: 'Maksaako Telkkämäkeen tutustuminen?',
        a: 'Ei maksa. Perinnetilaan tutustuminen on maksutonta, ja pihapiiriin ja luontopoluille voi tutustua omin päin muinakin aikoina.',
      },
      {
        q: 'Onko tilalla opas paikalla?',
        a: 'Kesällä 2026 Telkkämäellä ei ollut asiakaspäivystystä. Talon ovet ovat avoinna tapahtumien yhteydessä ja silloin, kun henkilökuntaa on paikalla esimerkiksi luonnonhoitotöissä.',
      },
      {
        q: 'Kuka Telkkämäen omistaa?',
        a: 'Telkkämäen luonnonsuojelualue ja kaskiperinnetila on Metsähallituksen omistama. Kaavin Pitäjäseura on aktiivisesti mukana tilan toiminnassa ja järjestää siellä kesän tapahtumia.',
      },
    ],
    seo: {
      title: 'Telkkämäen kaskiperinnetila, Kaavi – tapahtumat ja luontopolut | Kaavin Pitäjäseura',
      description:
        'Savolaista kaskikulttuuria Kaavin Telkkämäessä: kaski poltetaan joka kesä, kaksi luontopolkua, maksuton pääsy. Pitäjäseura järjestää tilalla kesän tapahtumat.',
    },
  },
]

export const placeById = (id: PlaceId) => places.find((p) => p.id === id)!
