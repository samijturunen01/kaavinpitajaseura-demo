import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, Phone } from 'lucide-react'
import { JOIN_PATH } from '../../data/nav'
import { site } from '../../data/site'
import { track } from '../../lib/analytics'
import { Key, type KeyKind } from '../brand/Keys'

export function SectionHead({
  eyebrow,
  title,
  children,
  id,
  className = '',
  as: H = 'h2',
}: {
  eyebrow?: string
  title: ReactNode
  children?: ReactNode
  id?: string
  className?: string
  as?: 'h1' | 'h2'
}) {
  return (
    <div className={className}>
      {eyebrow && <p className="label eyebrow">{eyebrow}</p>}
      <H id={id} className="display mt-4 text-[clamp(2rem,1.4rem+2.6vw,3.4rem)]">
        {title}
      </H>
      {children && <div className="lead mt-5 max-w-2xl">{children}</div>}
    </div>
  )
}

/** Opening block for sub-pages: eyebrow, H1, lead and optional side content. */
export function PageHero({
  eyebrow,
  title,
  lead,
  aside,
  keyKind,
}: {
  eyebrow: string
  title: ReactNode
  lead: ReactNode
  aside?: ReactNode
  keyKind?: KeyKind
}) {
  return (
    <section className="relative overflow-hidden border-b border-line paper-grain">
      <div className="wrap grid gap-10 pb-14 pt-12 lg:grid-cols-12 lg:gap-12 lg:pb-20 lg:pt-20">
        <div className={aside ? 'lg:col-span-7' : 'lg:col-span-9'}>
          <p className="label eyebrow">{eyebrow}</p>
          <h1 className="display mt-5 text-[clamp(2.4rem,1.6rem+3.6vw,4.6rem)]">{title}</h1>
          <div className="lead mt-6 max-w-2xl">{lead}</div>
        </div>
        {aside && <div className="lg:col-span-5">{aside}</div>}
      </div>
      {keyKind && !aside && (
        <Key kind={keyKind} className="pointer-events-none absolute -right-10 top-10 hidden w-[340px] text-puna/[0.07] lg:block" />
      )}
    </section>
  )
}

export function FaqList({ items, idPrefix }: { items: { q: string; a: string }[]; idPrefix: string }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((f, i) => (
        <details key={f.q} className="group" id={`${idPrefix}-${i}`}>
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 text-left text-[1.08rem] font-bold [&::-webkit-details-marker]:hidden">
            {f.q}
            <ChevronDown className="size-5 flex-none text-puna transition-transform duration-300 group-open:rotate-180" aria-hidden="true" />
          </summary>
          <p className="max-w-3xl pb-6 text-ink-2">{f.a}</p>
        </details>
      ))}
    </div>
  )
}

/** Closing call to action used on most pages: membership first, a phone call as the alternative. */
export function JoinBand({ location, title, text }: { location: string; title?: ReactNode; text?: ReactNode }) {
  return (
    <section className="planks on-dark relative overflow-hidden text-paper" aria-labelledby={`join-${location}`}>
      <div className="wrap relative grid gap-10 py-16 lg:grid-cols-12 lg:items-center lg:py-24">
        <div className="lg:col-span-8">
          <p className="label eyebrow">Liity jäseneksi · {site.membership.feeEur} € vuodessa</p>
          <h2 id={`join-${location}`} className="display mt-4 text-[clamp(2.1rem,1.4rem+3vw,3.8rem)]">
            {title ?? (
              <>
                Perinne ei aukea yksin. <em>Ole yksi avaimista.</em>
              </>
            )}
          </h2>
          <p className="lead mt-5 max-w-2xl">
            {text ??
              'Jäsenet pitävät Eloaitan ovet auki, Juutilan tarinan kerrottuna ja Telkkämäen kesän soimassa. Liittyminen vie pari minuuttia.'}
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-stretch">
          <Link to={JOIN_PATH} className="btn btn-ruis" onClick={() => track('join_click', { location })}>
            Liity jäseneksi
          </Link>
          <a href={site.chair.phone.href} className="btn btn-ghost" onClick={() => track('phone_click', { location })}>
            <Phone className="size-4" aria-hidden="true" />
            Soita puheenjohtajalle
          </a>
        </div>
      </div>
    </section>
  )
}
