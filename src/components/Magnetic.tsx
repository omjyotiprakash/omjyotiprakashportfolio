import { useRef, type ReactNode } from 'react'
import { canHover } from '@/lib/canHover'
import { cn } from '@/lib/utils'

/* A gentle magnetic pull: the wrapped control drifts a few pixels toward the
   pointer while it is over it, and eases back on leave. Mouse only, and off with
   reduced motion. It moves the wrapper, so the control's own hover styles and
   transforms are untouched. */
const PULL = 0.22 // fraction of the pointer's offset from the centre
const MAX = 7 // px, so a large target never wanders far

export function Magnetic({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)

  const active = () => canHover() && !window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const move = (e: React.PointerEvent<HTMLSpanElement>) => {
    const el = ref.current
    if (!el || e.pointerType !== 'mouse' || !active()) return
    const r = el.getBoundingClientRect()
    const dx = (e.clientX - (r.left + r.width / 2)) * PULL
    const dy = (e.clientY - (r.top + r.height / 2)) * PULL
    const clamp = (n: number) => Math.max(-MAX, Math.min(MAX, n))
    el.style.transition = 'transform 80ms linear'
    el.style.transform = `translate(${clamp(dx)}px, ${clamp(dy)}px)`
  }

  const reset = () => {
    const el = ref.current
    if (!el) return
    el.style.transition = 'transform 450ms cubic-bezier(0.22, 0.61, 0.28, 1)'
    el.style.transform = ''
  }

  return (
    <span ref={ref} onPointerMove={move} onPointerLeave={reset} className={cn('inline-flex', className)}>
      {children}
    </span>
  )
}
