import type { PlaceId } from '../../data/places'

/**
 * The three keys of "Kolme avainta". Eloaitta's grain store door needed three keys held by three
 * people; here each key's bow carries the emblem of one of the association's places:
 *  - Vilja (grain ear) – Eloaitta, the parish grain store
 *  - Vaski (bell)      – Juutila bell foundry
 *  - Kaski (flame)     – Telkkämäki slash-and-burn heritage farm
 */
export type KeyKind = 'vilja' | 'vaski' | 'kaski'

export const keyFor: Record<PlaceId, KeyKind> = { eloaitta: 'vilja', juutila: 'vaski', telkkamaki: 'kaski' }

export function BowMotif({ kind }: { kind: KeyKind }) {
  if (kind === 'vilja')
    return (
      <g>
        <path d="M24 37V11" strokeWidth="2.2" fill="none" />
        {[15, 21, 27].map((y) => (
          <g key={y} stroke="none">
            <ellipse cx="20.2" cy={y} rx="2.3" ry="4.1" transform={`rotate(-32 20.2 ${y})`} />
            <ellipse cx="27.8" cy={y} rx="2.3" ry="4.1" transform={`rotate(32 27.8 ${y})`} />
          </g>
        ))}
        <ellipse cx="24" cy="10" rx="2.1" ry="3.6" stroke="none" />
      </g>
    )
  if (kind === 'vaski')
    return (
      <g>
        <path d="M24 10.5c-1.6 0-2.4 1-2.4 2.3M24 10.5c1.6 0 2.4 1 2.4 2.3" strokeWidth="2" fill="none" />
        <path d="M15.6 32c1.6-1.5 2-3.6 2-7.4 0-5.8 2.8-9.6 6.4-9.6s6.4 3.8 6.4 9.6c0 3.8.4 5.9 2 7.4z" stroke="none" />
        <circle cx="24" cy="35" r="2.1" stroke="none" />
      </g>
    )
  return (
    <path
      stroke="none"
      d="M24 9.5c4.4 5.2 8.2 9.5 7.6 15.8-.4 5-3.6 9.2-7.6 9.2s-7.8-3.3-7.8-8.2c0-3.9 2.2-5.9 3.3-9 1.2 2 1.4 3.9 1.3 5.9 1.7-1.7 3.6-5.8 3.2-13.7z"
    />
  )
}

interface KeyProps {
  kind: KeyKind
  className?: string
  /** Rotate only the key (used in the selector: the key "turns" when its place is opened). */
  turnClassName?: string
}

/** Side view of a whole key: bow with emblem, shaft and bit. viewBox 0 0 120 48. */
export function Key({ kind, className, turnClassName }: KeyProps) {
  return (
    <svg viewBox="0 0 120 48" className={className} aria-hidden="true" focusable="false" fill="currentColor" stroke="currentColor">
      <g className={turnClassName}>
        <circle cx="24" cy="24" r="18" fill="none" strokeWidth="3.6" />
        <BowMotif kind={kind} />
        <rect x="41" y="20.5" width="6" height="7" rx="1.5" stroke="none" />
        <path d="M47 24h65" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M95 24v12h5v-5h5v7h7V24" strokeWidth="3.2" strokeLinejoin="round" fill="none" />
      </g>
    </svg>
  )
}

/** Front view of a key bow as seen in a keyhole (hero intro). viewBox 0 0 48 66. */
export function KeyBow({ kind }: { kind: KeyKind }) {
  return (
    <g fill="currentColor" stroke="currentColor">
      <circle cx="24" cy="24" r="18" fill="none" strokeWidth="3.6" />
      <BowMotif kind={kind} />
      <rect x="20.5" y="41" width="7" height="15" rx="2" stroke="none" />
    </g>
  )
}
