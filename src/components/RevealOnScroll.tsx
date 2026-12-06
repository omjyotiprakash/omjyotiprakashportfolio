import { useEffect } from 'react'
import { useLocation } from 'react-router'

/* One scroll-reveal for the whole site. Sections (and the top-level blocks of
   pages that have none) below the fold start slightly low and transparent, then
   fade up once, the first time they enter the viewport. Anything already on
   screen is left alone, so nothing flashes on load. Opt out with data-no-reveal.
   Styles live in index.css (.reveal / .is-revealed). */

const SELECTOR = 'main > *, section'
const STAGGER_MS = 70
const MAX_STAGGER = 3

export function RevealOnScroll() {
  const { pathname } = useLocation()

  // Re-runs per route: App keys #main-content on the pathname, so it is a new
  // element after every navigation.
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const root = document.getElementById('main-content')
    if (!root) return

    const io = new IntersectionObserver(
      (entries) => {
        let n = 0
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const el = entry.target as HTMLElement
          // Siblings entering together ripple in instead of landing as one block.
          el.style.transitionDelay = `${Math.min(n++, MAX_STAGGER) * STAGGER_MS}ms`
          el.classList.add('is-revealed')
          io.unobserve(el)
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
    )

    // Per-run bookkeeping: StrictMode and HMR re-run this effect, and state kept on
    // the elements would leave blocks hidden with nothing observing them.
    const seen = new WeakSet<Element>()
    const scan = () => {
      for (const el of root.querySelectorAll<HTMLElement>(SELECTOR)) {
        if (seen.has(el)) continue
        seen.add(el)
        if (
          el.hasAttribute('data-no-reveal') ||
          el.parentElement?.closest('.reveal') || // nested: the outer block carries it
          el.querySelector('.showcase-card') || // scroll-linked cards animate themselves
          el.getBoundingClientRect().top < window.innerHeight // already on screen
        ) continue
        el.classList.add('reveal')
        io.observe(el)
      }
    }

    scan()
    // Pages are lazy-loaded and fill in after the route changes, so keep scanning
    // for new blocks (one pass per frame at most).
    let frame = 0
    const mo = new MutationObserver(() => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(scan)
    })
    mo.observe(root, { childList: true, subtree: true })

    return () => {
      cancelAnimationFrame(frame)
      mo.disconnect()
      io.disconnect()
      // Undo any hidden-but-unrevealed state so a re-run starts clean.
      root.querySelectorAll<HTMLElement>('.reveal').forEach((el) => {
        el.classList.remove('reveal', 'is-revealed')
        el.style.transitionDelay = ''
      })
    }
  }, [pathname])

  return null
}
