import { useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { CheckCircle2, Copy, Info, Loader2 } from 'lucide-react'
import { describedBy, ErrorSummary, Field } from './Field'
import { emptyJoin, interests, type FieldErrors, type Interest, type JoinRequest } from '../../lib/forms/types'
import { validateJoin } from '../../lib/forms/validate'
import { getFormAdapter, isDemoMode } from '../../lib/forms/submit'
import { site } from '../../data/site'
import { track } from '../../lib/analytics'

const targets: [string, string][] = [
  ['name', 'j-name'],
  ['contact', 'j-email'],
  ['email', 'j-email'],
  ['phone', 'j-phone'],
  ['city', 'j-city'],
  ['postalCode', 'j-postal'],
  ['message', 'j-message'],
]

/** Membership application. Demo mode: nothing is sent or stored (see lib/forms/submit.ts). */
export function JoinForm() {
  const [data, setData] = useState<JoinRequest>(emptyJoin)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [submitted, setSubmitted] = useState(false)
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [result, setResult] = useState('')
  const [copied, setCopied] = useState(false)
  const started = useRef(false)
  const summaryRef = useRef<HTMLDivElement>(null)
  const doneRef = useRef<HTMLDivElement>(null)

  const set = (key: keyof JoinRequest) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (!started.current) {
      started.current = true
      track('form_start', { form: 'jasenhakemus' })
    }
    const next = { ...data, [key]: e.target.value }
    setData(next)
    if (submitted) setErrors(validateJoin(next))
  }
  const toggle = (id: Interest) => setData((d) => ({ ...d, interests: d.interests.includes(id) ? d.interests.filter((x) => x !== id) : [...d.interests, id] }))

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    const errs = validateJoin(data)
    setErrors(errs)
    if (Object.keys(errs).length) {
      track('form_validation_error', { form: 'jasenhakemus', count: Object.keys(errs).length })
      requestAnimationFrame(() => summaryRef.current?.focus())
      return
    }
    if (data.website) return // honeypot
    setState('sending')
    try {
      const res = await getFormAdapter().submit(data)
      setResult(res.message)
      setState('done')
      track('form_submit_success', { form: 'jasenhakemus', demo: res.demo })
      requestAnimationFrame(() => doneRef.current?.focus())
    } catch {
      setState('error')
    }
  }

  const copyIban = async () => {
    try {
      await navigator.clipboard.writeText(site.membership.iban.replace(/\s/g, ''))
      setCopied(true)
      track('iban_copy')
      window.setTimeout(() => setCopied(false), 2500)
    } catch {
      /* clipboard not available – the number is visible anyway */
    }
  }

  const payment = (
    <div className="rounded-xl bg-paper-2 p-5">
      <p className="font-bold">Jäsenmaksu {site.membership.feeEur} € / vuosi</p>
      <p className="mt-1 text-ink-2">Maksa vuosijäsenmaksu seuran tilille ja kirjoita maksun viestiksi nimesi.</p>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <span className="rounded-lg bg-paper px-3 py-2 font-mono text-[1.02rem] tracking-wide">{site.membership.iban}</span>
        <button type="button" onClick={copyIban} className="btn btn-ghost btn-sm">
          <Copy className="size-4" aria-hidden="true" />
          {copied ? 'Kopioitu' : 'Kopioi tilinumero'}
        </button>
        <span className="sr-only" aria-live="polite">
          {copied ? 'Tilinumero kopioitu leikepöydälle.' : ''}
        </span>
      </div>
    </div>
  )

  if (state === 'done') {
    return (
      <div ref={doneRef} tabIndex={-1} role="status" className="rounded-[22px] border border-line bg-paper p-6 outline-none sm:p-8">
        <CheckCircle2 className="size-10 text-puna" aria-hidden="true" />
        <p className="display mt-4 text-[1.9rem]">{result}</p>
        {isDemoMode() && (
          <p className="mt-3 text-ink-2">
            Tämä on sivuston konseptidemo: lomake ei lähettänyt eikä tallentanut tietojasi. Valmiilla sivustolla hakemus menisi suoraan seuralle.
          </p>
        )}
        <div className="mt-6">{payment}</div>
        <button
          type="button"
          className="btn btn-ghost btn-sm mt-6"
          onClick={() => {
            setData(emptyJoin())
            setSubmitted(false)
            setErrors({})
            setState('idle')
          }}
        >
          Täytä uusi hakemus
        </button>
      </div>
    )
  }

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-6" aria-label="Liittymislomake">
      {submitted && <ErrorSummary errors={errors} targets={targets} refEl={summaryRef} />}

      <fieldset className="grid gap-5">
        <legend className="label mb-4 text-[0.72rem] text-puna">1 · Sinun tietosi</legend>
        <Field id="j-name" label="Etu- ja sukunimi" error={errors.name}>
          <input
            id="j-name"
            className="input"
            autoComplete="name"
            value={data.name}
            onChange={set('name')}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={describedBy('j-name', false, errors.name)}
            required
          />
        </Field>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field id="j-email" label="Sähköposti" optional hint="Anna sähköposti tai puhelinnumero." error={errors.email ?? errors.contact}>
            <input
              id="j-email"
              type="email"
              inputMode="email"
              className="input"
              autoComplete="email"
              value={data.email}
              onChange={set('email')}
              aria-invalid={errors.email || errors.contact ? true : undefined}
              aria-describedby={describedBy('j-email', true, errors.email ?? errors.contact)}
            />
          </Field>
          <Field id="j-phone" label="Puhelinnumero" optional hint="Esim. 040 123 4567" error={errors.phone}>
            <input
              id="j-phone"
              type="tel"
              inputMode="tel"
              className="input"
              autoComplete="tel"
              value={data.phone}
              onChange={set('phone')}
              aria-invalid={errors.phone ? true : undefined}
              aria-describedby={describedBy('j-phone', true, errors.phone)}
            />
          </Field>
        </div>
      </fieldset>

      <fieldset className="grid gap-5">
        <legend className="label mb-4 text-[0.72rem] text-puna">2 · Kotikunta ja osoite</legend>
        <Field id="j-city" label="Kotikunta" hint="Yhdistyslain mukaan jäsenluetteloon merkitään jäsenen nimi ja kotikunta." error={errors.city}>
          <input
            id="j-city"
            className="input"
            autoComplete="address-level2"
            value={data.city}
            onChange={set('city')}
            aria-invalid={errors.city ? true : undefined}
            aria-describedby={describedBy('j-city', true, errors.city)}
            required
          />
        </Field>
        <div className="grid gap-5 sm:grid-cols-[1fr_10rem]">
          <Field id="j-street" label="Katuosoite" optional>
            <input id="j-street" className="input" autoComplete="street-address" value={data.street} onChange={set('street')} />
          </Field>
          <Field id="j-postal" label="Postinumero" optional error={errors.postalCode}>
            <input
              id="j-postal"
              className="input"
              inputMode="numeric"
              autoComplete="postal-code"
              maxLength={5}
              value={data.postalCode}
              onChange={set('postalCode')}
              aria-invalid={errors.postalCode ? true : undefined}
              aria-describedby={describedBy('j-postal', false, errors.postalCode)}
            />
          </Field>
        </div>
      </fieldset>

      <fieldset>
        <legend className="label mb-2 text-[0.72rem] text-puna">3 · Mikä sinua kiinnostaa? <span className="normal-case tracking-normal text-ink-3">(valinnainen)</span></legend>
        <p className="mb-4 text-sm text-ink-3">Auttaa seuraa tietämään, keitä mikin toiminta kiinnostaa. Valinnat eivät sido sinua mihinkään.</p>
        <div className="grid gap-3 sm:grid-cols-2">
          {interests.map((it) => (
            <label key={it.id} className="check">
              <input type="checkbox" checked={data.interests.includes(it.id)} onChange={() => toggle(it.id)} />
              <span>{it.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <Field id="j-message" label="Terveisiä seuralle" optional error={errors.message}>
        <textarea
          id="j-message"
          className="input"
          rows={4}
          value={data.message}
          onChange={set('message')}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={describedBy('j-message', false, errors.message)}
        />
      </Field>

      {/* Honeypot for bots – hidden from people and assistive technology. */}
      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="j-website">Verkkosivu</label>
        <input id="j-website" tabIndex={-1} autoComplete="off" value={data.website} onChange={set('website')} />
      </div>

      {payment}

      {state === 'error' && (
        <p role="alert" className="field-error">
          Lähetys ei onnistunut. Yritä hetken päästä uudelleen tai soita puheenjohtajalle {site.chair.phone.display}.
        </p>
      )}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <button type="submit" className="btn btn-primary" disabled={state === 'sending'}>
          {state === 'sending' ? <Loader2 className="size-5 animate-spin" aria-hidden="true" /> : null}
          {state === 'sending' ? 'Lähetetään…' : 'Lähetä jäsenhakemus'}
        </button>
        <p className="flex items-start gap-2 text-sm text-ink-3">
          <Info className="mt-0.5 size-4 flex-none" aria-hidden="true" />
          Tietoja käytetään vain jäsenyyden hoitamiseen.
        </p>
      </div>
      <span className="sr-only" aria-live="polite">
        {state === 'sending' ? 'Lähetetään hakemusta.' : ''}
      </span>
    </form>
  )
}
