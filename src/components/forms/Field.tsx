import type { ReactNode } from 'react'

export function Field({
  id,
  label,
  optional,
  hint,
  error,
  children,
  className = '',
}: {
  id: string
  label: string
  optional?: boolean
  hint?: ReactNode
  error?: string
  children: ReactNode
  className?: string
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="field-label">
        {label} {optional ? <span className="opt">(valinnainen)</span> : <span className="text-puna" aria-hidden="true">*</span>}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="-mt-1 mb-2 text-sm text-ink-3">
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p id={`${id}-error`} className="field-error">
          {error}
        </p>
      )}
    </div>
  )
}

/** aria-describedby for an input: hint and/or error. */
export const describedBy = (id: string, hint?: boolean, error?: string) =>
  [hint ? `${id}-hint` : '', error ? `${id}-error` : ''].filter(Boolean).join(' ') || undefined

/**
 * Shown after a failed submit; receives focus so screen readers announce it. Each item links to
 * its field. `targets` maps error keys to field ids in display order.
 */
export function ErrorSummary({
  errors,
  targets,
  refEl,
}: {
  errors: Record<string, string | undefined>
  targets: [key: string, fieldId: string][]
  refEl: React.RefObject<HTMLDivElement | null>
}) {
  const items = targets.filter(([k]) => errors[k])
  if (!items.length) return null
  return (
    <div ref={refEl} tabIndex={-1} data-testid="error-summary" className="rounded-xl border-2 border-[#a1221a]/40 bg-[#fbeeea] p-5 outline-none">
      <p className="font-bold">Tarkista {items.length === 1 ? 'yksi kohta' : `${items.length} kohtaa`} ennen lähettämistä:</p>
      <ul className="mt-2 list-disc space-y-1 pl-5">
        {items.map(([k, id]) => (
          <li key={k}>
            <a
              href={`#${id}`}
              className="underline underline-offset-2"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById(id)?.focus()
              }}
            >
              {errors[k]}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
