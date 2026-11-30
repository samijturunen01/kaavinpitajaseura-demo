import { useEffect, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { Phone } from 'lucide-react'
import { Header } from './Header'
import { Footer } from './Footer'
import { ScrollManager } from './ScrollManager'
import { Seo } from './Seo'
import { useReveal } from '../../hooks/useReveal'
import { JOIN_PATH } from '../../data/nav'
import { site } from '../../data/site'
import { track } from '../../lib/analytics'
import { useIsClient } from '../../hooks/useIsClient'

/**
 * Mobile-only action bar: appears after the first screen so it never covers the hero, and is
 * omitted on the membership page itself. It has its own spacer, so it never hides the footer.
 */
function MobileBar({ hidden }: { hidden: boolean }) {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 560)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  if (hidden) return null
  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur transition-transform duration-300 lg:hidden ${show ? 'translate-y-0' : 'translate-y-full'}`}
      aria-hidden={show ? undefined : true}
      inert={!show}
      data-testid="mobile-bar"
    >
      <div className="mx-auto flex max-w-xl gap-3">
        <Link to={JOIN_PATH} className="btn btn-primary btn-sm flex-1" onClick={() => track('join_click', { location: 'mobile_bar' })}>
          Liity jäseneksi · {site.membership.feeEur} €
        </Link>
        <a href={site.chair.phone.href} className="btn btn-ghost btn-sm" aria-label={`Soita puheenjohtajalle ${site.chair.phone.display}`} onClick={() => track('phone_click', { location: 'mobile_bar' })}>
          <Phone className="size-4" aria-hidden="true" />
          Soita
        </a>
      </div>
    </div>
  )
}

export function Layout() {
  useReveal()
  const { pathname } = useLocation()
  const isClient = useIsClient()
  const onJoin = pathname.replace(/\/+$/, '').endsWith(JOIN_PATH)
  return (
    <>
      <a href="#sisalto" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-paper">
        Siirry sisältöön
      </a>
      <ScrollManager />
      <Seo />
      <Header />
      <main id="sisalto" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <Footer />
      {!onJoin && <div className="h-[76px] bg-terva lg:hidden" aria-hidden="true" />}
      {isClient && <MobileBar hidden={onJoin} />}
    </>
  )
}
