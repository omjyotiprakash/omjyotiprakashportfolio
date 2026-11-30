import { useEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router'
import { ArrowLeft, Lock } from 'lucide-react'
import type { Project } from '@/types'
import { cn } from '@/lib/utils'

/* Confidential projects keep their card but not their case study. */
export const isConfidential = (p: Pick<Project, 'status'>) => p.status.toLowerCase().includes('confidential')

/* Shakes the element hard and buzzes the phone (Android; iPhones ignore it). */
function deny(el: HTMLElement | null) {
  navigator.vibrate?.([90, 40, 90, 40, 160])
  if (!el) return
  el.removeAttribute('data-denied')
  void el.offsetWidth // restart the animation on repeat clicks
  el.setAttribute('data-denied', '')
}

function DeniedPanel({ title, onClose }: { title: string; onClose: () => void }) {
  const ok = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    ok.current?.focus({ preventScroll: true })
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    const timer = window.setTimeout(onClose, 4500)
    document.addEventListener('keydown', onKey)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('keydown', onKey)
    }
  }, [onClose])
  return (
    <div
      role="alertdialog"
      aria-labelledby="denied-title"
      onClick={onClose}
      className="denied-panel absolute inset-0 z-30 grid cursor-pointer place-items-center rounded-[inherit] bg-neutral-950/75 p-6 text-center text-white backdrop-blur-md"
    >
      <div className="flex max-w-xs flex-col items-center" onClick={(e) => e.stopPropagation()}>
        <DeniedLock />
        <p className="mt-5 font-mono text-[11px] tracking-[0.28em] text-red-300 uppercase">Access restricted</p>
        <p id="denied-title" className="mt-2 font-serif text-2xl italic">
          {title} is private
        </p>
        <p className="mt-2 text-sm leading-6 text-white/70">It&apos;s a confidential project, so its case study isn&apos;t public.</p>
        <button
          ref={ok}
          type="button"
          onClick={onClose}
          className="mt-5 cursor-pointer rounded-full bg-white px-5 py-2 text-sm font-semibold text-neutral-900 transition-transform hover:scale-105"
        >
          Got it
        </button>
      </div>
    </div>
  )
}

function DeniedLock({ big = false }: { big?: boolean }) {
  return (
    <div className={cn('relative grid place-items-center', big ? 'size-24' : 'size-16')}>
      <span className="absolute inset-0 animate-ping rounded-full bg-red-500/25" />
      <span className="absolute inset-0 rounded-full bg-red-500/15 shadow-[0_0_44px_rgba(239,68,68,0.6)] ring-1 ring-red-400/50" />
      <Lock className={cn('denied-lock relative text-red-300', big ? 'size-10' : 'size-7')} />
    </div>
  )
}

/* Stands in for the "Case study" link. It must sit inside an element marked
   data-lockable, which shakes and gets the panel laid over it. */
export function LockedCaseStudyButton({ p, className, children }: { p: Project; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLButtonElement>(null)
  const [host, setHost] = useState<HTMLElement | null>(null)
  return (
    <>
      <button
        ref={ref}
        type="button"
        onClick={() => {
          const card = ref.current?.closest<HTMLElement>('[data-lockable]') ?? null
          deny(card)
          setHost(card)
        }}
        className={cn('cursor-pointer', className)}
      >
        {children}
      </button>
      {host && createPortal(<DeniedPanel title={p.title} onClose={() => setHost(null)} />, host)}
    </>
  )
}

/* What /projects/<slug> shows for a confidential project. */
export function LockedProjectPage({ p }: { p: Project }) {
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => deny(box.current), [])
  return (
    <main className="mx-auto flex min-h-[80vh] w-full max-w-xl items-center px-4 py-16">
      <div
        ref={box}
        className="relative w-full overflow-hidden rounded-[28px] border border-red-500/30 bg-neutral-950 p-8 text-center text-white shadow-[0_30px_80px_-30px_rgba(239,68,68,0.55)] sm:p-12"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_0%,rgba(239,68,68,0.22),transparent_70%)]" />
        <div className="relative flex flex-col items-center">
          <DeniedLock big />
          <p className="mt-6 font-mono text-[11px] tracking-[0.28em] text-red-300 uppercase">Access restricted</p>
          <h1 className="mt-3 font-serif text-4xl italic sm:text-5xl">{p.title}</h1>
          <p className="mt-2 text-sm text-white/60">{p.tagline}</p>
          <p className="mt-5 max-w-sm text-sm leading-6 text-white/75">
            This is a confidential project, so its case study isn&apos;t public.
          </p>
          <Link
            to="/projects"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-neutral-900 transition-transform hover:scale-105"
          >
            <ArrowLeft className="size-4" /> See other projects
          </Link>
        </div>
      </div>
    </main>
  )
}
