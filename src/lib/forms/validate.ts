import type { ContactRequest, FieldErrors, JoinRequest } from './types'

export const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
export const PHONE = /^\+?[0-9 ()-]{6,20}$/
export const POSTAL = /^\d{5}$/

/** Client-side validation. A future backend must validate again server-side. */
function contactInfo(d: { phone: string; email: string }, e: FieldErrors) {
  const phone = d.phone.trim()
  const email = d.email.trim()
  if (!phone && !email) e.contact = 'Anna sähköpostiosoite tai puhelinnumero, jotta seura voi olla sinuun yhteydessä.'
  if (email && !EMAIL.test(email)) e.email = 'Tarkista sähköpostiosoite (esim. nimi@esimerkki.fi).'
  if (phone && !PHONE.test(phone)) e.phone = 'Tarkista puhelinnumero (esim. 040 123 4567).'
}

export function validateJoin(d: JoinRequest): FieldErrors {
  const e: FieldErrors = {}
  if (d.name.trim().length < 2) e.name = 'Kirjoita etu- ja sukunimesi.'
  contactInfo(d, e)
  // Yhdistyslaki 11 §: the member register records the member's full name and home municipality.
  if (d.city.trim().length < 2) e.city = 'Kirjoita kotikuntasi – se merkitään seuran jäsenluetteloon.'
  const pc = d.postalCode.trim()
  if (pc && !POSTAL.test(pc)) e.postalCode = 'Postinumerossa on viisi numeroa (esim. 73600).'
  if (d.message.length > 2000) e.message = 'Viesti on liian pitkä (enintään 2 000 merkkiä).'
  return e
}

export function validateContact(d: ContactRequest): FieldErrors {
  const e: FieldErrors = {}
  if (!d.topic) e.topic = 'Valitse, mitä asiasi koskee.'
  if (d.name.trim().length < 2) e.name = 'Kirjoita nimesi.'
  contactInfo(d, e)
  if (d.message.trim().length < 5) e.message = 'Kerro lyhyesti, mitä asiasi koskee.'
  if (d.message.length > 3000) e.message = 'Viesti on liian pitkä (enintään 3 000 merkkiä).'
  return e
}
