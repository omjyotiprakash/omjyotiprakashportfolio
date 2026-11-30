import { useEffect, useRef, type ReactNode } from 'react'

const SPEED = 14 // pixels per second

/* An endless strip that never stops drifting, and can be scrolled by hand at the
   same time: swipe, sideways trackpad scroll or mouse drag. The drift moves the
   row with a transform and your hand moves the scroll position, so neither one
   interrupts the other. `children` must render exactly three identical copies of
   the items, so there is always room in both directions. */
export function DriftScroller({ count, children }: { count: number; children: ReactNode }) {
  const view = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = view.current
    const row = track.current
    if (!el || !row) return

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame = 0
    let last = performance.now()
    let drift = 0
    let drag: { x: number; from: number } | null = null
    let ready = false

    const tick = (now: number) => {
      const dt = Math.min(now - last, 50)
      last = now
      const width = (row.children[count] as HTMLElement).offsetLeft - (row.children[0] as HTMLElement).offsetLeft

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
        if (!still) {
          drift += (SPEED * dt) / 1000
          if (drift >= width / 2) drift -= width
          row.style.transform = `translate3d(${-drift}px, 0, 0)`
        }
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)

    const down = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return
      drag = { x: e.clientX, from: el.scrollLeft }
      el.setPointerCapture(e.pointerId)
    }
    const move = (e: PointerEvent) => {
      if (drag) el.scrollLeft = drag.from - (e.clientX - drag.x)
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
    el.addEventListener('pointerup', up)
    el.addEventListener('pointercancel', up)
    el.addEventListener('wheel', wheel, { passive: false })
    return () => {
      cancelAnimationFrame(frame)
      el.removeEventListener('pointerdown', down)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerup', up)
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
