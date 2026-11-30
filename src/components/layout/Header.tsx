import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowRight, Menu, Phone, X } from 'lucide-react'
import { Wordmark } from '../brand/Wordmark'
import { JOIN_PATH, mainNav } from '../../data/nav'
import { site } from '../../data/site'
import { navScroll } from './ScrollManager'
import { track } from '../../lib/analytics'

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const btnRef = useRef<HTMLButtonElement>(null)
  const { pathname } = useLocation()

  // Close the mobile menu whenever the route changes.
  const [lastPath, setLastPath] = useState(pathname)
  if (lastPath !== pathname) {
    setLastPath(pathname)
    setOpen(false)
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        btnRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const onJoinPage = pathname.replace(/\/+$/, '').endsWith(JOIN_PATH)

  return (
    <header className="site-header sticky top-0 z-50 border-b border-line/80 bg-paper" data-scrolled={scrolled ? 'true' : 'false'}>
      <div className="wrap flex h-[68px] items-center justify-between gap-4 lg:h-[84px]">
        <Link to="/" className="-ml-1 flex shrink-0 items-center rounded-md p-1 text-ink" aria-label={`${site.name} – etusivulle`} onClick={navScroll}>
          <Wordmark className="h-9 w-auto lg:h-11" title="" animated />
        </Link>

        <nav aria-label="Päävalikko" className="hidden lg:block">
          <ul className="flex items-center">
            {mainNav.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} end={item.to === '/'} className="nav-link" onClick={navScroll}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to={JOIN_PATH}
            className="btn btn-primary btn-sm hidden sm:inline-flex"
            aria-current={onJoinPage ? 'page' : undefined}
            onClick={(e) => {
              navScroll(e)
              track('join_click', { location: 'header' })
            }}
          >
            Liity jäseneksi
          </Link>
          <button
            ref={btnRef}
            type="button"
            className="grid size-11 place-items-center rounded-full border border-ink/25 text-ink lg:hidden"
            aria-expanded={open}
            aria-controls="mobiilivalikko"
            aria-label={open ? 'Sulje valikko' : 'Avaa valikko'}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div
        id="mobiilivalikko"
        className="mobile-menu absolute inset-x-0 top-full max-h-[calc(100dvh-68px)] overflow-y-auto border-b border-line bg-paper shadow-[0_30px_50px_-30px_rgb(29_25_21/0.45)] lg:hidden"
        data-open={open ? 'true' : 'false'}
      >
        <nav aria-label="Mobiilivalikko" className="wrap pb-6 pt-2">
          <ul className="divide-y divide-line">
            {mainNav.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  onClick={(e) => {
                    navScroll(e)
                    setOpen(false)
                  }}
                  className={({ isActive }) =>
                    `flex min-h-14 items-center justify-between font-display text-[1.45rem] ${isActive ? 'text-puna' : 'text-ink'}`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span className="flex items-center gap-3">
                        {isActive && <span className="size-2 rounded-full bg-puna" aria-hidden="true" />}
                        {item.label}
                      </span>
                      <ArrowRight className="size-5 opacity-40" aria-hidden="true" />
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="mt-5 grid gap-3">
            <Link
              to={JOIN_PATH}
              className="btn btn-primary w-full"
              onClick={(e) => {
                navScroll(e)
                setOpen(false)
                track('join_click', { location: 'mobile_menu' })
              }}
            >
              Liity jäseneksi · {site.membership.feeEur} € / vuosi
            </Link>
            <a href={site.chair.phone.href} className="btn btn-ghost w-full" onClick={() => track('phone_click', { location: 'mobile_menu' })}>
              <Phone className="size-4" aria-hidden="true" />
              Soita puheenjohtajalle
            </a>
          </div>
        </nav>
      </div>
    </header>
  )
}
