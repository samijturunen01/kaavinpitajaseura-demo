import { useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CheckCircle2, Loader2 } from 'lucide-react'
import { describedBy, ErrorSummary, Field } from './Field'
import { emptyContact, topics, type ContactRequest, type FieldErrors, type Topic } from '../../lib/forms/types'
import { validateContact } from '../../lib/forms/validate'
import { getFormAdapter, isDemoMode } from '../../lib/forms/submit'
import { site } from '../../data/site'
import { track } from '../../lib/analytics'
import { useIsClient } from '../../hooks/useIsClient'

const targets: [string, string][] = [
  ['topic', 'c-topic'],
  ['name', 'c-name'],
  ['contact', 'c-email'],
  ['email', 'c-email'],
  ['phone', 'c-phone'],
  ['message', 'c-message'],
]

const isTopic = (v: string | null): v is Topic => !!v && topics.some((t) => t.id === v)
const visitTopics: Topic[] = ['juutila', 'eloaitta']

/** General enquiry / group visit request. Topic can be preselected with ?aihe=<topic>. */
export function ContactForm() {
  const [params] = useSearchParams()
  const [data, setData] = useState<ContactRequest>(() => emptyContact())
  const [errors, setErrors] = useState<FieldErrors>({})
  const [submitted, setSubmitted] = useState(false)
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [result, setResult] = useState('')
  const started = useRef(false)
  const summaryRef = useRef<HTMLDivElement>(null)
  const doneRef = useRef<HTMLDivElement>(null)

  // Preselect the topic from the link that brought the visitor here (?aihe=…). Derived after
  // hydration so the prerendered HTML and the first client render match.
  const isClient = useIsClient()
  const aihe = params.get('aihe')
  const preset: Topic | '' = isClient && isTopic(aihe) ? aihe : ''
  const current: ContactRequest = { ...data, topic: data.topic || preset }

  const set = (key: keyof ContactRequest) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    if (!started.current) {
      started.current = true
      track('form_start', { form: 'yhteydenotto' })
    }
    const next = { ...current, [key]: e.target.value }
    setData(next)
    if (submitted) setErrors(validateContact(next))
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    const errs = validateContact(current)
    setErrors(errs)
    if (Object.keys(errs).length) {
      track('form_validation_error', { form: 'yhteydenotto', count: Object.keys(errs).length })
      requestAnimationFrame(() => summaryRef.current?.focus())
      return
    }
    if (current.website) return
    setState('sending')
    try {
      const res = await getFormAdapter().submit(current)
      setResult(res.message)
      setState('done')
      track('form_submit_success', { form: 'yhteydenotto', topic: current.topic, demo: res.demo })
      requestAnimationFrame(() => doneRef.current?.focus())
    } catch {
      setState('error')
    }
  }

  if (state === 'done') {
    return (
      <div ref={doneRef} tabIndex={-1} role="status" className="rounded-[22px] border border-line bg-paper p-6 outline-none sm:p-8">
        <CheckCircle2 className="size-10 text-puna" aria-hidden="true" />
        <p className="display mt-4 text-[1.9rem]">{result}</p>
        {isDemoMode() && <p className="mt-3 text-ink-2">Tämä on sivuston konseptidemo: lomake ei lähettänyt eikä tallentanut tietojasi.</p>}
        <p className="mt-3 text-ink-2">
          Kiireellisissä asioissa soita puheenjohtajalle:{' '}
          <a href={site.chair.phone.href} className="font-semibold text-puna underline underline-offset-4">
            {site.chair.phone.display}
          </a>
        </p>
        <button
          type="button"
          className="btn btn-ghost btn-sm mt-6"
          onClick={() => {
            setData(emptyContact())
            setSubmitted(false)
            setErrors({})
            setState('idle')
          }}
        >
          Lähetä uusi viesti
        </button>
      </div>
    )
  }

  const isVisit = visitTopics.includes(current.topic as Topic)

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-5" aria-label="Yhteydenottolomake">
      {submitted && <ErrorSummary errors={errors} targets={targets} refEl={summaryRef} />}

      <Field id="c-topic" label="Mitä asiasi koskee?" error={errors.topic}>
        <select
          id="c-topic"
          className="input"
          value={current.topic}
          onChange={set('topic')}
          aria-invalid={errors.topic ? true : undefined}
          aria-describedby={describedBy('c-topic', false, errors.topic)}
          required
        >
          <option value="">Valitse aihe</option>
          {topics.map((t) => (
            <option key={t.id} value={t.id}>
              {t.label}
            </option>
          ))}
        </select>
      </Field>

      {isVisit && (
        <div className="grid gap-5 rounded-xl bg-paper-2 p-4 sm:grid-cols-2 sm:p-5">
          <Field id="c-date" label="Toivottu ajankohta" optional>
            <input id="c-date" className="input" placeholder="Esim. heinäkuun alku" value={data.date} onChange={set('date')} />
          </Field>
          <Field id="c-size" label="Ryhmän koko" optional>
            <input id="c-size" className="input" inputMode="numeric" placeholder="Esim. 12 henkeä" value={data.groupSize} onChange={set('groupSize')} />
          </Field>
        </div>
      )}

      <Field id="c-name" label="Nimi" error={errors.name}>
        <input
          id="c-name"
          className="input"
          autoComplete="name"
          value={data.name}
          onChange={set('name')}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={describedBy('c-name', false, errors.name)}
          required
        />
      </Field>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="c-email" label="Sähköposti" optional hint="Anna sähköposti tai puhelinnumero." error={errors.email ?? errors.contact}>
          <input
            id="c-email"
            type="email"
            inputMode="email"
            className="input"
            autoComplete="email"
            value={data.email}
            onChange={set('email')}
            aria-invalid={errors.email || errors.contact ? true : undefined}
            aria-describedby={describedBy('c-email', true, errors.email ?? errors.contact)}
          />
        </Field>
        <Field id="c-phone" label="Puhelinnumero" optional hint="Esim. 040 123 4567" error={errors.phone}>
          <input
            id="c-phone"
            type="tel"
            inputMode="tel"
            className="input"
            autoComplete="tel"
            value={data.phone}
            onChange={set('phone')}
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={describedBy('c-phone', true, errors.phone)}
          />
        </Field>
      </div>
      <Field id="c-message" label="Viesti" error={errors.message}>
        <textarea
          id="c-message"
          className="input"
          rows={5}
          value={data.message}
          onChange={set('message')}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={describedBy('c-message', false, errors.message)}
          required
        />
      </Field>

      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="c-website">Verkkosivu</label>
        <input id="c-website" tabIndex={-1} autoComplete="off" value={data.website} onChange={set('website')} />
      </div>

      {state === 'error' && (
        <p role="alert" className="field-error">
          Lähetys ei onnistunut. Yritä hetken päästä uudelleen tai soita {site.chair.phone.display}.
        </p>
      )}
      <div>
        <button type="submit" className="btn btn-primary" disabled={state === 'sending'}>
          {state === 'sending' ? <Loader2 className="size-5 animate-spin" aria-hidden="true" /> : null}
          {state === 'sending' ? 'Lähetetään…' : 'Lähetä viesti'}
        </button>
      </div>
    </form>
  )
}
