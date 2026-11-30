import logo from './logo.json'

interface Props {
  className?: string
  /** Accessible name. Pass '' when the surrounding link already names it. */
  title?: string
  /** Letter-by-letter entrance during the homepage intro (only runs under html.intro). */
  animated?: boolean
}

/**
 * The association's existing wordmark, recreated as vectors (League Spartan Bold, measured
 * against the original – see scripts/build-logo.mjs). Letter outlines live once per page in an
 * SVG sprite (vite.config.ts); each letter is a <use>, so the intro can stagger them.
 */
export function Wordmark({ className, title = 'Kaavin Pitäjäseura ry', animated }: Props) {
  let g = 0
  return (
    <svg
      viewBox={logo.viewBox}
      className={`wordmark ${animated ? 'wordmark-intro' : ''} ${className ?? ''}`}
      role={title ? 'img' : undefined}
      aria-label={title || undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {logo.lines.map((line, li) =>
        line.map((_, gi) => <use key={`${li}-${gi}`} href={`#kp-l${li}g${gi}`} style={{ ['--g' as string]: g++ }} />),
      )}
    </svg>
  )
}
