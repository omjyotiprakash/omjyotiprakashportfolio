import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

/* The single Lenis instance, so in-page jumps (HashLink) glide with the same feel. */
let instance: Lenis | null = null
export const getLenis = () => instance

/* Header height to leave above a section when jumping to it. */
const ANCHOR_OFFSET = -70

export function SmoothScroll() {
  const { pathname, hash } = useLocation()
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    // Lenis honours prefers-reduced-motion itself (respectReducedMotion), falling back to native scroll.
    const lenis = new Lenis({
      // lerp (no fixed duration): every wheel tick eases toward its target, so scrolling
      // flows and keeps gliding briefly after you stop, like moving through water.
      // 0.1 still glides but follows the wheel closely enough not to feel delayed.
      lerp: 0.1,
      wheelMultiplier: 1,
      // Touch keeps the phone's native momentum, which already feels right and avoids iOS jank.
      syncTouch: false,
      // Inner scroll areas opt out with data-lenis-prevent instead of allowNestedScroll,
      // which reads computed styles up the DOM on every wheel tick.
      autoRaf: true,
    })

    lenisRef.current = instance = lenis

    // Radix overlays (mobile menu sheet) lock the page with body[data-scroll-locked];
    // pause Lenis while that is set so the page behind does not drift.
    const syncLock = () => (document.body.hasAttribute('data-scroll-locked') ? lenis.stop() : lenis.start())
    const observer = new MutationObserver(syncLock)
    observer.observe(document.body, { attributes: true, attributeFilter: ['data-scroll-locked'] })

    return () => {
      observer.disconnect()
      lenis.destroy()
      lenisRef.current = instance = null
    }
  }, [])

  // On navigation: glide to the hash target if there is one, otherwise start the new page at the top.
  useEffect(() => {
    const lenis = lenisRef.current
    if (!lenis) return

    if (hash) {
      const target = document.querySelector<HTMLElement>(hash)
      if (target) {
        lenis.scrollTo(target, { offset: ANCHOR_OFFSET })
        return
      }
    }

    lenis.scrollTo(0, { immediate: true, force: true })
  }, [pathname, hash])

  return null
}

/* Smoothly scroll to an element, through Lenis when it is running. */
export function scrollToElement(el: HTMLElement) {
  if (instance) instance.scrollTo(el, { offset: ANCHOR_OFFSET })
  else el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
