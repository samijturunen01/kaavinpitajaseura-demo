# Conversion measurement – plan for production

Nothing is tracked in the demo: no analytics, no cookies, no pixels. `src/lib/analytics.ts` defines the events; in development they are only logged to the console. Activate only after the association approves an analytics tool and a consent solution, and never send personal data (names, emails, phone numbers, free text).

## Metrics

| Level | Metric | Source |
|---|---|---|
| **Primary** | Membership applications submitted | `form_submit_success` (form = jasenhakemus) |
| Confirmed outcome | New paid members | Association's own records (fee payments) – not analytics |
| Secondary | Phone / email clicks to the chair | `phone_click`, `email_click` |
| Secondary | Group visit and other enquiries | `form_submit_success` (form = yhteydenotto, topic) |
| Engagement | Directions clicks per place | `directions_click` (place) |
| Engagement | Place selector use | `place_select` |
| Micro | Join CTA clicks by location | `join_click` (location: header, hero, membership, mobile_bar, …) |
| Micro | Form starts / validation errors | `form_start`, `form_validation_error` |

Form starts and CTA clicks are micro-conversions; only submitted applications (and, outside analytics, paid fees) count as conversions.

## Event definitions

| Event | Parameters | Fired when |
|---|---|---|
| `join_click` | location | Any "Liity jäseneksi" link |
| `cta_click` | location, label | Other CTAs (places, events, archive) |
| `phone_click` / `email_click` | location | tel:/mailto: links |
| `form_start` | form | First edit in a form |
| `form_validation_error` | form, count | Submit blocked by validation |
| `form_submit_success` | form, topic?, demo | Successful submission (demo = true in the demo) |
| `place_select` | place | Key selected in "Kolme avainta" |
| `directions_click` | location, place | Google Maps directions links |
| `map_load` | – | Visitor loads the embedded map |
| `iban_copy` | – | IBAN copied on the membership form |

## Implementation requirements

- Privacy-friendly analytics (e.g. Plausible/Matomo without cookies) or GA4 via GTM with Consent Mode and a consent banner.
- Wire `track()` to the chosen tool; keep the "no personal data" rule.
- Update the privacy notice (tietosuojaseloste) and, if cookies are used, cookie consent.

## Baseline

There is no baseline: the current site has an empty Google Analytics placeholder. Record membership numbers per year before launch (from the association's member register) and compare year over year.

## Optimisation ideas after launch

Hero headline variants · join CTA wording ("Liity jäseneksi" vs "Ole yksi avaimista") · membership form completion rate · mobile bar usage · events page in May–August · share of Juutila requests via the form vs. phone.
