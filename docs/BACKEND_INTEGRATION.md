# Production integration – forms (prepared, NOT active)

The demo never sends or stores anything: `src/lib/forms/submit.ts` uses the demo adapter and the visitor sees **"Demoversio – viestiä ei lähetetty."** (plus a note that the demo did not send or save the data).

## Architecture

- UI: `src/components/forms/JoinForm.tsx` (membership application) and `ContactForm.tsx` (enquiries / group visits). Both: error summary with focus, `aria-invalid` + described-by errors, preserved input, honeypot field `website`.
- Validation: `src/lib/forms/validate.ts` (client-side only – the backend must validate again).
- Delivery: `src/lib/forms/submit.ts` → `getFormAdapter()` chooses the adapter from env vars. Payload has `kind: 'jasenhakemus' | 'yhteydenotto'`.

## Switching to Google Apps Script (after the association approves)

1. Create an Apps Script web app owned by the association's Google account that:
   - accepts `POST` with `Content-Type: text/plain` JSON:
     - membership: `{ kind, name, email, phone, street, postalCode, city, interests[], message, recaptchaToken }`
     - contact: `{ kind, topic, name, email, phone, date, groupSize, message, recaptchaToken }`
   - **verifies the reCAPTCHA token server-side** (`https://www.google.com/recaptcha/api/siteverify` with the SECRET key in Apps Script properties – never in this repo);
   - re-validates fields, rejects a filled honeypot, rate-limits if needed;
   - emails the request to the address the association chooses (e.g. the secretary for applications, the chair for enquiries; Juutila topics to the Juutila contact) and optionally appends a row to a members' Sheet with access limited to the board;
   - returns `{ "ok": true }`.
2. Build env vars (GitHub Actions variables or `.env.production`):
   ```
   VITE_FORM_MODE=apps-script
   VITE_FORM_ENDPOINT=https://script.google.com/macros/s/<deployment-id>/exec
   VITE_RECAPTCHA_SITE_KEY=<public site key>
   ```
3. Load the reCAPTCHA v3 script only on `/jaseneksi` and `/yhteystiedot`, and only if the privacy notice allows it.
4. Confirm the success messages in `submit.ts`; do not promise a response time unless the association confirms one.

## Privacy (to prepare with the association – not invented here)

- The membership register is required by the Associations Act (yhdistyslaki 11 §: full name and home municipality). The form already marks home municipality as required for this reason.
- Write a privacy notice (tietosuojaseloste) for the member register and the contact form: controller (Kaavin Pitäjäseura ry), purpose, data, retention, who can access. Link it next to both submit buttons.
- The demo text "Tietoja käytetään vain jäsenyyden hoitamiseen." must match the final notice.

## Other production switches

- `VITE_BASE_PATH=/`, `SITE_URL=https://<seuran-verkkotunnus>/`, `VITE_ALLOW_INDEXING=true` (removes `noindex`, adds the sitemap to robots.txt).
- Remove the footer "Konseptidemo" notice (`src/components/layout/Footer.tsx`).
- Domain choice, DNS and hosting are the association's decisions. Nothing has been changed on kotiseudut.fi or any other existing service; moving away from kotiseudut.fi is up to the association.
