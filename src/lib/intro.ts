/**
 * Homepage intro bookkeeping ("Kolme avainta").
 *
 * index.html adds the `intro` class to <html> before first paint – only when the document is
 * loaded on the homepage and the visitor has not asked for reduced motion. The intro is pure CSS,
 * so it starts immediately and never waits for JavaScript, and nothing is stored: it plays on every
 * full load / refresh of the homepage. The class is removed when the intro ends or when the visitor
 * navigates inside the site, so returning home through internal links never replays it.
 */
export const INTRO_MS = 2600

export const endIntro = () => {
  if (typeof document !== 'undefined') document.documentElement.classList.remove('intro')
}

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
