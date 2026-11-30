# Asset provenance

All photographs on the demo are openly licensed third-party images used under their licences with attribution (caption credit on the page where used, plus the full list on /kuvalahteet). They are **not** the association's own photos and are captioned so that no photo is presented as the association's own work or its members. Originals are downloaded by `scripts/fetch-sources.mjs` into `source-assets/photos/` (git-ignored) and processed by `scripts/process-images.mjs` (crop, resize, WebP; drawings: paper removed). Modified CC BY-SA images are shared under the same licence.

The user has authorised the association's own logo and branding for this demo. No images from the current site were used: its four banner photos are generic kotiseudut.fi platform images, not Kaavi photos.

## Brand

| Local file | Source | Description | Usage | Rights |
|---|---|---|---|---|
| `source-assets/brand/original-wordmark-kotiseudut.jpg` | https://kotiseudut.fi/?media=v2hb4xnu | Association's current wordmark (330×190 JPEG) | Reference for the recreation only | Association's own branding – authorised by the user |
| `src/components/brand/logo.json`, `public/brand/kaavin-pitajaseura-wordmark*.svg` | Recreated by `scripts/build-logo.mjs` | Wordmark outlines in League Spartan Bold (SIL OFL 1.1), tracking measured from the original | Header, footer, membership card, OG image | Association's branding; font licence OFL |
| `public/favicon.svg`, `favicon-32.png`, `apple-touch-icon.png` | Created for the demo | "KP" monogram on Eloaitta red | Browser icon | Conceptual – needs approval |
| Key emblems (`src/components/brand/Keys.tsx`) | Created for the demo | Three keys: grain ear, bell, flame | Graphic language | Conceptual – Hades Design |
| `public/images/og-kaavinpitajaseura.jpg` | Composed from kaski-tulta-vasten + wordmark | Link preview 1200×630 | Open Graph | CC BY-SA 4.0 (derivative) |

## Photographs and drawings

| Local file(s) | Source | Description | Usage | Licence / rights |
|---|---|---|---|---|
| `public/images/kaski-tulta-vasten-{480,800,1200,1600,2000}.webp` | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Against_the_fire.jpg) | Kaskenpolttoa Telkkämäen perinnetilalla (2019), JP Korpi-Vartiainen | Home hero (door reveal), OG image | CC BY-SA 4.0 – attribution on page + /kuvalahteet |
| `public/images/kaski-polttajat-{480,800,1200,1600,2000}.webp` | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Also_women_participated_in_the_slash_and_burn_agriculture_activities.jpg) | Kaskenpolttajat Telkkämäellä (2019), JP Korpi-Vartiainen | Home "Kesä Telkkämäellä" background, Telkkämäki gallery | CC BY-SA 4.0 – attribution on page + /kuvalahteet |
| `public/images/tuohivirsut-{480,800,1200,1600,1969}.webp` | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Shoes_used_in_Telkk%C3%A4m%C3%A4ki_for_slash_and_burn_the_forest_for_cultivation.jpg) | Tuohivirsut kaskenpoltossa (2019), JP Korpi-Vartiainen | Telkkämäki gallery | CC BY-SA 4.0 – attribution on page + /kuvalahteet |
| `public/images/eloaitta-{480,800,1200,1600,2000}.webp` | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Eloaitta_-_Kaavin_kotiseutumuseo_-_Kaavintie_7_-_Kaavin_kk_-_Kaavi.jpg) | Kotiseutumuseo Eloaitta, Kaavintie 7 (2019), Paju | Eloaitta main photo, key selector, places page | CC BY-SA 3.0 – attribution on page + /kuvalahteet |
| `public/images/telkkamaki-tupa-{480,800,1200,1600,2000}.webp` | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Telkk%C3%A4m%C3%A4ki.JPG) | Telkkämäen päärakennus (2013), Autom12 | Telkkämäki main photo, key selector, places page | CC BY-SA 4.0 – attribution on page + /kuvalahteet |
| `public/images/telkkamaki-talvi-{480,800,1200,1600,2000}.webp` | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Telkk%C3%A4m%C3%A4en_p%C3%A4%C3%A4rakennus_talvella,_Telkk%C3%A4m%C3%A4ki_Farm_in_winter.JPG) | Telkkämäen päärakennus talvella (2015), Autom12 | Telkkämäki gallery | CC BY-SA 4.0 – attribution on page + /kuvalahteet |
| `public/images/telkkamaki-savusauna-{480,800,1200,1600,2000}.webp` | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Finnish_smoke_sauna.jpg) | Savusauna Telkkämäen pihapiirissä (2019), JP Korpi-Vartiainen | Telkkämäki gallery | CC BY-SA 4.0 – attribution on page + /kuvalahteet |
| `public/images/telkkamaki-lampaat-{480,800,1200,1600,2000}.webp` | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Telkk%C3%A4m%C3%A4en_lampaita.JPG) | Suomenlampaita Telkkämäen laitumella (2013), Autom12 | Events page hero, Telkkämäki gallery | CC BY-SA 4.0 – attribution on page + /kuvalahteet |
| `public/images/kaskialue-{480,800,1200,1600,2000}.webp` | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Kaskialue_Kaavin_Telkk%C3%A4m%C3%A4ess%C3%A4_(2013).JPG) | Poltettu kaskialue Telkkämäessä (2013), Autom12 | Telkkämäki gallery | CC BY-SA 4.0 – attribution on page + /kuvalahteet |
| `public/images/kellotapuli-{480,800,1200,1600,2000}.webp` | [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Kaavin_kirkon_tapuli_-_1772_(siir._nykypaikalleen_1815)_-_Kaavintie_24_-_Kaavi.jpg) | Kaavin kirkon kellotapuli vuodelta 1772 (2019), Paju | About page hero | CC BY-SA 3.0 – attribution on page + /kuvalahteet |
| `public/images/inha-kyparainen-{480,800}.webp` | [Finna / Museovirasto](https://www.finna.fi/Record/museovirasto.FCE3281EF55F5B53CDD8E27472DBB78F) | Näkymä Kaavin Kypäräiseltä (1890), I. K. Inha / Museovirasto | Home "Kaavi ennen" | CC BY 4.0 – attribution on page + /kuvalahteet |
| `public/images/inha-nilsiaan-{480,800,1176}.webp` | [Finna / Museovirasto](https://www.finna.fi/Record/museovirasto.7EE090904DCC0F120B3E8F32AD815CD8) | Näkymä Kypäräiseltä Nilsiään päin (1890), I. K. Inha / Museovirasto | Home "Kaavi ennen" | CC BY 4.0 – attribution on page + /kuvalahteet |
| `public/images/juutila-verstas-{480,800,1164}.webp` | [Finna / Museovirasto](https://www.finna.fi/Record/museovirasto.6A50802DFEE8103C62FA666C666D057A) | Juutilan valimon verstas (1920), Kimy-Kustannus / Museovirasto | Juutila main photo (history), key selector, places page | CC BY 4.0 – attribution on page + /kuvalahteet |
| `public/images/juutila-siirto-{480,800,1200}.webp` | [Finna / Museovirasto](https://www.finna.fi/Record/museovirasto.39229292B91A5A7AA9E6332FA151234A) | Juutilan kellovalimon siirto (2000), Karim Peltonen / Museovirasto | Juutila gallery | CC BY 4.0 – attribution on page + /kuvalahteet |
| `public/images/paulaharju-lato-{600,1200}.webp` | [Finna / Museovirasto](https://www.finna.fi/Record/museovirasto.13FB7547443262E626EBF608FB98CBF8) | Lato Kaavin Säyneisistä (1907), Samuli Paulaharju / Museovirasto | Home archive, Eloaitta page (decorative drawing) | CC BY 4.0 – attribution on page + /kuvalahteet |
| `public/images/paulaharju-uuni-{600,1200}.webp` | [Finna / Museovirasto](https://www.finna.fi/Record/museovirasto.7408A63969059A36F035A8282C844091) | Makkosen savupirtin uuni, Kaavin Hirvisaari (1907), Samuli Paulaharju / Museovirasto | Home archive, Join page (decorative drawing) | CC BY 4.0 – attribution on page + /kuvalahteet |

## Fonts

Fraunces (SIL OFL), Hanken Grotesk (SIL OFL), League Spartan (SIL OFL) – self-hosted via Fontsource, no Google Fonts requests.

## Notes on people in photos

- Museovirasto's terms: images of identifiable people may not be used in marketing or advertising without consent. The 1920 Juutila workshop photo is used only as a historical illustration of the museum's history (people long deceased); the man-sowing photo was dropped for this reason.
- The Telkkämäki slash-and-burn photos (JP Korpi-Vartiainen, 2019) show costumed performers at a public Metsähallitus event. They are captioned as such. Before production, replace the hero with the association's own photo or confirm the photographer's/participants' consent – see IMAGE_REPLACEMENT_LIST.md.
