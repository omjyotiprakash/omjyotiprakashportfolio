import { cn } from '@/lib/utils'
import { canHover } from '@/lib/canHover'
import { useEffect, useId, useRef, useState, type SVGProps } from 'react'
import { ArrowUpRight, Mail } from 'lucide-react'
import type { SocialIcon } from '@/data/profile'

type P = SVGProps<SVGSVGElement>

const base = (props: P) => ({
  viewBox: '0 0 24 24',
  width: 18,
  height: 18,
  fill: 'currentColor',
  'aria-hidden': true as const,
  ...props,
})

const paths: Record<Exclude<SocialIcon, 'email'>, string> = {
  github:
    'M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57L9 21.07c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.08-.74.09-.73.09-.73 1.2.09 1.83 1.24 1.83 1.24 1.07 1.83 2.8 1.3 3.49 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .31.2.69.82.57A12 12 0 0 0 12 .3',
  linkedin:
    'M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.47-.9 1.63-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z',
  x: 'M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.4l-5.8-7.58-6.63 7.58H.49l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93zm-1.29 19.5h2.04L6.48 3.24H4.3l13.31 17.41z',
  youtube:
    'M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z',
  instagram:
    'M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.72 3.72 0 0 1-1.38-.9 3.72 3.72 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.88 5.88 0 0 0-2.13 1.38A5.88 5.88 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.3.79.72 1.46 1.38 2.13a5.88 5.88 0 0 0 2.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.88 5.88 0 0 0 2.13-1.38 5.88 5.88 0 0 0 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.88 5.88 0 0 0-1.38-2.13A5.88 5.88 0 0 0 19.86.63C19.1.33 18.22.13 16.95.07 15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z',
  medium:
    'M13.54 12a6.8 6.8 0 0 1-6.77 6.82A6.8 6.8 0 0 1 0 12a6.8 6.8 0 0 1 6.77-6.82A6.8 6.8 0 0 1 13.54 12zm7.42 0c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z',
}

export function SocialGlyph({ icon, ...props }: { icon: SocialIcon } & P) {
  if (icon === 'email') return <Mail width={18} height={18} aria-hidden="true" {...(props as object)} />
  return (
    <svg {...base(props)}>
      <path d={paths[icon]} />
    </svg>
  )
}

/* The rosette outline shared by the badges next to the name. */
const rosette =
  'M22.5 12.5c0-1.58-.88-2.95-2.18-3.65.15-.44.23-.92.23-1.4 0-2.45-1.92-4.43-4.3-4.43-.53 0-1.03.1-1.5.27C14.08 1.97 12.73 1 11.25 1S8.42 1.97 7.75 3.3a4.25 4.25 0 0 0-1.5-.27C3.86 3.03 1.95 5 1.95 7.45c0 .48.08.96.23 1.4A4.13 4.13 0 0 0 0 12.5c0 1.5.8 2.8 1.98 3.52-.03.2-.05.4-.05.62 0 2.45 1.92 4.43 4.3 4.43.53 0 1.04-.1 1.5-.28.67 1.33 2.02 2.3 3.52 2.3 1.5 0 2.84-.97 3.5-2.3.48.18.98.28 1.5.28 2.4 0 4.3-1.98 4.3-4.43 0-.22-.01-.42-.04-.62A4.12 4.12 0 0 0 22.5 12.5z'

function VerifiedRosette({ className }: { className: string }) {
  const id = useId()
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7dd3fc" />
          <stop offset="0.5" stopColor="#1d9bf0" />
          <stop offset="1" stopColor="#2563eb" />
        </linearGradient>
      </defs>
      <path fill={`url(#${id})`} d={rosette} transform="translate(.75 -.25)" />
      <path fill="#fff" d="M10.2 16.6 6.6 13l1.4-1.4 2.2 2.2 5.4-5.4 1.4 1.4z" />
    </svg>
  )
}

function VegRosette({ className }: { className: string }) {
  const id = useId()
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#bef264" />
          <stop offset="0.5" stopColor="#4ade80" />
          <stop offset="1" stopColor="#10b981" />
        </linearGradient>
      </defs>
      <path fill={`url(#${id})`} d={rosette} transform="translate(.75 -.25)" />
      <path fill="#fff" d="M17.8 6.4c-6.9-.1-11 2.9-11 7.5 0 1.2.4 2.3 1.1 3.1 1 .6 2 .9 3.1.9 4.7 0 7.3-4.5 6.8-11.5z" />
      <path d="M6.4 18.4c1.8-3.4 4.3-5.7 7.4-7.2" fill="none" stroke="#22c55e" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  )
}

/* The same rosette carrying the QuickNote logo: a Q whose tail is a pen nib. */
function QuickNoteRosette({ className }: { className: string }) {
  const id = useId()
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fdba74" />
          <stop offset="0.5" stopColor="#f97316" />
          <stop offset="1" stopColor="#ea580c" />
        </linearGradient>
      </defs>
      <path fill={`url(#${id})`} d={rosette} transform="translate(.75 -.25)" />
      {/* drawn on the logo's own 800px grid, then scaled into the rosette */}
      <g transform="translate(12 12.2) scale(.028) translate(-388 -388)">
        <circle cx="369.5" cy="369.5" r="178" fill="none" stroke="#fff" strokeWidth="80" />
        <path fill="#fff" d="M560.5 472.5C576 480 589 488 599 498c16 42 31 90 44.5 136L634 644c-46-13-94-29-136-45-10-10-18-24-25-39z" />
        <circle cx="561.5" cy="561.5" r="22" fill="#ee640f" />
        <path d="M561.5 561.5 648 648" stroke="#ee640f" strokeWidth="18" />
      </g>
    </svg>
  )
}

/* Class names are written out in full so Tailwind can find them. */
const badgeTones = {
  blue: {
    glow: 'drop-shadow-[0_0_6px_rgba(56,189,248,0.75)]',
    card: 'border-sky-500/30 shadow-[0_14px_36px_-12px_rgba(29,155,240,0.55)] dark:border-sky-400/30',
    title: 'from-sky-600 to-blue-600 dark:from-sky-300 dark:to-blue-400',
    pointer: 'border-sky-500/30 dark:border-sky-400/30',
  },
  orange: {
    glow: 'drop-shadow-[0_0_6px_rgba(251,146,60,0.8)]',
    card: 'border-orange-500/30 shadow-[0_14px_36px_-12px_rgba(249,115,22,0.55)] dark:border-orange-400/30',
    title: 'from-orange-600 to-red-600 dark:from-orange-300 dark:to-orange-500',
    pointer: 'border-orange-500/30 dark:border-orange-400/30',
  },
  green: {
    glow: 'drop-shadow-[0_0_6px_rgba(74,222,128,0.75)]',
    card: 'border-emerald-500/30 shadow-[0_14px_36px_-12px_rgba(16,185,129,0.55)] dark:border-emerald-400/30',
    title: 'from-lime-600 to-emerald-600 dark:from-lime-300 dark:to-emerald-400',
    pointer: 'border-emerald-500/30 dark:border-emerald-400/30',
  },
}

/* A glowing badge with a card above it. With a mouse the card opens on hover; on
   touch screens a tap opens it, and a second tap or a tap elsewhere closes it.
   The card hangs from the right edge on phones so it can't run off the screen.
   With `href`, the card itself is a link to that site. */
function Badge({
  Icon,
  tone,
  title,
  note,
  href,
}: {
  Icon: (p: { className: string }) => React.JSX.Element
  tone: keyof typeof badgeTones
  title: string
  note: string
  href?: string
}) {
  const t = badgeTones[tone]
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!open) return
    const onPointer = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const card = (
    <span className={cn('relative flex items-center gap-2.5 rounded-2xl border bg-white py-2 pr-4 pl-2 whitespace-nowrap dark:bg-neutral-900', t.card)}>
      <Icon className="size-8" />
      <span className="flex flex-col text-left font-sans not-italic">
        <span className={cn('bg-linear-to-r bg-clip-text text-sm leading-tight font-semibold text-transparent', t.title)}>{title}</span>
        <span className="flex items-center gap-1 text-[11px] leading-tight font-normal text-neutral-500 dark:text-neutral-400">
          {note}
          {href && <ArrowUpRight className="size-3" />}
        </span>
      </span>
      {/* pointer */}
      <span className={cn('absolute right-4.5 bottom-[-5.5px] size-2.5 rotate-45 border-r border-b bg-white sm:right-1/2 sm:translate-x-1/2 dark:bg-neutral-900', t.pointer)} />
    </span>
  )
  const cardBox =
    'invisible absolute -right-3 bottom-full z-20 mb-3.5 origin-bottom translate-y-2 scale-90 opacity-0 transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover/badge:visible group-hover/badge:translate-y-0 group-hover/badge:scale-100 group-hover/badge:opacity-100 group-focus-within/badge:visible group-focus-within/badge:translate-y-0 group-focus-within/badge:scale-100 group-focus-within/badge:opacity-100 group-data-[open=true]/badge:visible group-data-[open=true]/badge:translate-y-0 group-data-[open=true]/badge:scale-100 group-data-[open=true]/badge:opacity-100 sm:right-1/2 sm:translate-x-1/2'

  return (
    <span ref={ref} data-open={open} className="group/badge relative inline-flex">
      <button
        type="button"
        aria-label={`${title}: ${note}`}
        onClick={() => {
          if (!canHover()) setOpen((o) => !o)
        }}
        className="inline-flex cursor-pointer rounded-full"
      >
      <Icon
        className={cn(
          'size-5.5 overflow-visible transition-transform duration-300 ease-out group-hover/badge:scale-125 group-hover/badge:-rotate-12 group-focus-visible/badge:scale-125 group-focus-visible/badge:-rotate-12 group-data-[open=true]/badge:scale-125 group-data-[open=true]/badge:-rotate-12',
          t.glow,
        )}
      />
      </button>
      {href ? (
        /* the strip below the card bridges the gap, so the mouse can reach it */
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit ${note}`}
          className={cn(cardBox, 'cursor-pointer after:absolute after:inset-x-0 after:top-full after:h-4')}
        >
          {card}
        </a>
      ) : (
        <span aria-hidden="true" className={cn(cardBox, 'pointer-events-none')}>
          {card}
        </span>
      )}
    </span>
  )
}

/* Blue "verified" rosette that sits next to the name. */
export function VerifiedBadge() {
  return <Badge Icon={VerifiedRosette} tone="blue" title="Verified" note="Yes, it's really me" />
}

export function VegBadge() {
  return <Badge Icon={VegRosette} tone="green" title="Pure Vegetarian" note="Plant-powered, always" />
}

export function FounderBadge() {
  return <Badge Icon={QuickNoteRosette} tone="orange" title="Founder of QuickNote" note="quicknote.co.in" href="https://quicknote.co.in" />
}

/* Hand-drawn curved arrow under "HIRE ME". */
export function ScribbleArrow(props: P) {
  return (
    <svg viewBox="0 0 80 60" width="64" height="48" fill="none" aria-hidden="true" {...props}>
      <path
        d="M8 6c10 22 28 38 58 42"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M58 40l9 8-11 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
