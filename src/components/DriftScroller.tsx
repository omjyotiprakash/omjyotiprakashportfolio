import { useEffect, useRef, type ReactNode } from 'react'

const SPEED = 14 // pixels per second

/* An endless strip that keeps drifting unless `paused`, and can be scrolled by
   hand at the same time: swipe, sideways trackpad scroll or mouse drag. The drift moves the
   row with a transform and your hand moves the scroll position, so neither one
   interrupts the other. `children` must render exactly three identical copies of
   the items, so there is always room in both directions. */
export function DriftScroller({ count, paused = false, children }: { count: number; paused?: boolean; children: ReactNode }) {
  const view = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const held = useRef(paused)

  useEffect(() => {
    held.current = paused
  }, [paused])

  useEffect(() => {
    const el = view.current
    const row = track.current
    if (!el || !row) return

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame = 0
    let last = performance.now()
    let drift = 0
    let drag: { x: number; from: number; moved: boolean } | null = null
    let ready = false
    let running = false
    // the width of one copy, measured only when the size changes
    let width = 0
    const measure = () => {
      width = (row.children[count] as HTMLElement).offsetLeft - (row.children[0] as HTMLElement).offsetLeft
    }
    measure()
    const sizes = new ResizeObserver(measure)
    sizes.observe(row)

    const tick = (now: number) => {
      const dt = Math.min(now - last, 50)
      last = now

      if (width > 0) {
        if (!ready) {
          ready = true
          el.scrollLeft = width
        }
        // jump by exactly one copy, which looks identical
        const shift = el.scrollLeft < width * 0.5 ? width : el.scrollLeft > width * 1.5 ? -width : 0
        if (shift) {
          el.scrollLeft += shift
          if (drag) drag.from += shift
        }
        if (!still && !held.current) {
          drift += (SPEED * dt) / 1000
          if (drift >= width / 2) drift -= width
          row.style.transform = `translate3d(${-drift}px, 0, 0)`
        }
      }
      if (running) frame = requestAnimationFrame(tick)
    }

    // only run while the strip is on screen
    const seen = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !running) {
        running = true
        last = performance.now()
        frame = requestAnimationFrame(tick)
      } else if (!entry.isIntersecting && running) {
        running = false
        cancelAnimationFrame(frame)
      running = false
      seen.disconnect()
      sizes.disconnect()
      }
    })
    seen.observe(el)

    const down = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return
      drag = { x: e.clientX, from: el.scrollLeft, moved: false }
    }
    const move = (e: PointerEvent) => {
      if (!drag) return
      // a few pixels of wobble is still a click; past that it is a drag
      if (!drag.moved) {
        if (Math.abs(e.clientX - drag.x) < 5) return
        drag.moved = true
        el.setPointerCapture(e.pointerId) // so releasing doesn't click an item
      }
      el.scrollLeft = drag.from - (e.clientX - drag.x)
    }
    const up = () => (drag = null)
    // sideways wheel scrolls the strip here, so page smooth-scrolling can't take it
    const wheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return
      e.preventDefault()
      e.stopPropagation()
      el.scrollLeft += e.deltaX
    }

    el.addEventListener('pointerdown', down)
    el.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    el.addEventListener('pointercancel', up)
    el.addEventListener('wheel', wheel, { passive: false })
    return () => {
      cancelAnimationFrame(frame)
      el.removeEventListener('pointerdown', down)
      el.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      el.removeEventListener('pointercancel', up)
      el.removeEventListener('wheel', wheel)
    }
  }, [count])

  return (
    <div
      ref={view}
      onDragStart={(e) => e.preventDefault()}
      className="cursor-grab overflow-x-auto overscroll-x-contain py-8 select-none [scrollbar-width:none] active:cursor-grabbing [&::-webkit-scrollbar]:hidden"
    >
      <div ref={track} className="flex w-max items-center gap-3">
        {children}
      </div>
    </div>
  )
}
