/**
 * Conversion event layer – prepared for a future, consented analytics setup
 * (GA4 / GTM / a privacy-friendly alternative). In the demo NOTHING is sent and
 * no cookies are set: events are only logged to the console in development.
 * Never pass personal data (names, phone numbers, emails, addresses, free text) here.
 * Event definitions: docs/CONVERSION_MEASUREMENT.md
 */
export type ConversionEvent =
  | 'cta_click'
  | 'join_click'
  | 'phone_click'
  | 'email_click'
  | 'form_start'
  | 'form_validation_error'
  | 'form_submit_success'
  | 'place_select'
  | 'directions_click'
  | 'map_load'
  | 'iban_copy'

export function track(event: ConversionEvent, params: Record<string, string | number | boolean> = {}) {
  if (import.meta.env.DEV) console.debug('[track]', event, params)
  // Production hook (only after consent): window.dataLayer?.push({ event, ...params })
}
