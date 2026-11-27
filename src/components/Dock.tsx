import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router'
import { BriefcaseBusiness, FolderGit2, House, Mail, NotebookPen, UserRound } from 'lucide-react'
import { ThemeToggle } from '@/components/ThemeToggle'
import { CommandPalette } from '@/components/CommandPalette'
import { TerminalModal } from '@/components/TerminalModal'
import { cn } from '@/lib/utils'
import { canHover } from '@/lib/canHover'

const items = [
  { to: '/', label: 'Home', icon: House },
  { to: '/projects', label: 'Projects', icon: FolderGit2 },
  { to: '/writing', label: 'Writing', icon: NotebookPen },
  { to: '/experience', label: 'Experience', icon: BriefcaseBusiness },
  { to: '/about', label: 'About', icon: UserRound },
  { to: '/contact', label: 'Contact', icon: Mail },
]

/* Dock buttons: soft inset tile; on hover the ring lights up, the tile springs
   up a touch and the icon turns two-tone (coloured outline + filled body). */
export const dockButton = cn(
  'group flex size-full shrink-0 items-center justify-center rounded-full bg-white text-neutral-500 ring ring-neutral-200',
  'shadow-[inset_1px_1px_4px_rgba(0,0,0,0.1)] transition-[color,box-shadow,transform] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]',
  'hover:text-orange-500 hover:ring-2 hover:ring-orange-400 hover:shadow-[0_8px_18px_-6px_rgba(249,115,22,0.45)]',
  '[&_svg]:transition-[fill] [&_svg]:duration-200 hover:[&_svg]:fill-amber-200',
  'dark:bg-neutral-800 dark:text-neutral-300 dark:ring-white/5 dark:shadow-[inset_1px_1px_4px_rgba(0,0,0,0.5)]',
  'dark:hover:text-indigo-400 dark:hover:ring-indigo-400 dark:hover:shadow-[0_8px_20px_-6px_rgba(129,140,248,0.55)] dark:hover:[&_svg]:fill-yellow-400/85',
)

function Tip({
  label,
  active,
  scale = 1,
  onHover,
  children,
}: {
  label: string
  active?: boolean
  scale?: number
  onHover?: () => void
  children: ReactNode
}) {
  return (
    <div
      onMouseEnter={onHover}
      className="group/tip relative flex shrink-0 items-center justify-center"
      style={{
        width: 40 * scale,
        height: 40 * scale,
        // Rise as it grows, so magnified buttons lift out of the dock.
        transform: `translateY(${-(scale - 1) * 30}px)`,
        transition:
          'width 260ms cubic-bezier(0.34,1.56,0.64,1), height 260ms cubic-bezier(0.34,1.56,0.64,1), transform 260ms cubic-bezier(0.34,1.56,0.64,1)',
      }}
    >
      {children}
      <span
        role="tooltip"
        className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 translate-y-1 scale-95 rounded-xl bg-neutral-900 px-3 py-1.5 text-xs font-medium whitespace-nowrap text-white opacity-0 shadow-lg transition duration-200 group-hover/tip:translate-y-0 group-hover/tip:scale-100 group-hover/tip:opacity-100 dark:bg-white dark:text-neutral-900"
      >
        {label}
        {/* little pointer under the label */}
        <span className="absolute -bottom-1 left-1/2 size-2 -translate-x-1/2 rotate-45 rounded-[1px] bg-inherit" />
      </span>
      {/* dot under the current page */}
      <span
        aria-hidden="true"
        className={cn(
          'absolute -bottom-[7px] left-1/2 size-1 -translate-x-1/2 rounded-full bg-neutral-900 transition-opacity dark:bg-white',
          active ? 'opacity-100' : 'opacity-0',
        )}
      />
    </div>
  )
}

export function Dock() {
  const { pathname } = useLocation()
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [terminalOpen, setTerminalOpen] = useState(false)
  // Dock magnify: hovered button grows most, its neighbours a little.
  const [hoverIdx, setHoverIdx] = useState<number | null>(null)
  const scaleFor = (i: number) => {
    if (hoverIdx === null) return 1
    const d = Math.abs(i - hoverIdx)
    return d === 0 ? 1.4 : d === 1 ? 1.15 : 1
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteOpen((p) => !p)
      } else if (e.key === '`' && !['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName)) {
        e.preventDefault()
        setTerminalOpen((p) => !p)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      <ScrollProgress />
      <nav
        aria-label="Main navigation"
        onMouseLeave={() => setHoverIdx(null)}
        className="fixed bottom-4 left-1/2 z-[999] flex h-14 w-max -translate-x-1/2 scale-[0.85] items-center gap-3 rounded-3xl bg-white/95 p-2 text-neutral-900 shadow-[0_12px_32px_-12px_rgba(0,0,0,0.25)] ring ring-neutral-200 md:bottom-8 md:scale-100 dark:bg-neutral-900/95 dark:text-neutral-100 dark:shadow-[0_12px_40px_-12px_rgba(0,0,0,0.8)] dark:ring-white/10"
      >
        <div className="flex items-center gap-3">
          {items.map(({ to, label, icon: Icon }, i) => {
            const active = to === '/' ? pathname === '/' : pathname.startsWith(to)
            return (
              <Tip key={to} label={label} active={active} scale={scaleFor(i)} onHover={() => canHover() && setHoverIdx(i)}>
                <Link
                  to={to}
                  aria-label={label}
                  aria-current={active ? 'page' : undefined}
                  className={cn(dockButton, active && 'text-neutral-900 ring-neutral-300 dark:text-white dark:ring-white/15')}
                >
                  <Icon className="size-[45%]" strokeWidth={1.75} />
                </Link>
              </Tip>
            )
          })}
        </div>
        <div className="h-full w-[1.5px] shrink-0 bg-linear-to-b from-transparent via-neutral-300 to-transparent dark:via-neutral-600" />
        <Tip label="Theme" scale={scaleFor(items.length)} onHover={() => canHover() && setHoverIdx(items.length)}>
          <ThemeToggle className={cn(dockButton, 'size-full rounded-full border-0 [&>span]:size-[45%] [&_svg]:!size-full')} />
        </Tip>
      </nav>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onOpenTerminal={() => setTerminalOpen(true)}
      />
      <TerminalModal open={terminalOpen} onClose={() => setTerminalOpen(false)} />
    </>
  )
}

function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null)
  useEffect(() => {
    // Measure the page height only when it changes, so scrolling never forces a layout read.
    let max = 0
    const measure = () => {
      max = document.documentElement.scrollHeight - window.innerHeight
      update()
    }
    const update = () => {
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0
      if (bar.current) bar.current.style.transform = `scaleX(${p})`
    }
    const ro = new ResizeObserver(measure)
    ro.observe(document.documentElement)
    measure()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', measure)
    }
  }, [])
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[9999] h-0.5">
      <div
        ref={bar}
        className="h-full origin-left scale-x-0 bg-black shadow-[0_0_8px_rgba(255,255,255,0.65)] dark:bg-white"
      />
    </div>
  )
}

