import { memo, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { ArrowUpRight, Star } from 'lucide-react'
import { cn } from '@/lib/utils'

/* GitHub section: title + "a year of commits from <user>" on the left,
   Open GitHub + status on the right, then an animated heatmap
   (amber rings = days a new public repo was created) with a hover card. */

type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 }
type Repo = { name: string; stars: number }
type RawRepo = { name: string; created_at: string; stargazers_count: number; fork: boolean }

const levelClass = [
  'bg-neutral-200/80 dark:bg-white/[0.06]',
  'bg-indigo-200 dark:bg-indigo-950',
  'bg-indigo-400 dark:bg-indigo-800',
  'bg-indigo-500 dark:bg-indigo-500',
  'bg-indigo-700 dark:bg-indigo-300',
]

// Number colour inside each square, picked for contrast against that level's fill.
const levelText = [
  'text-transparent',
  'text-indigo-900 dark:text-indigo-300',
  'text-white dark:text-indigo-100',
  'text-white dark:text-white',
  'text-white dark:text-indigo-950',
]

const localDate = (d: Date) => {
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`
}
const asDate = (ymd: string) => new Date(`${ymd}T00:00:00`)
const prettyDate = (ymd: string) =>
  asDate(ymd).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })
const plural = (n: number, w: string) => `${n.toLocaleString()} ${w}${n === 1 ? '' : 's'}`

function useInView<T extends Element>() {
  const ref = useRef<T>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || seen) return
    if (!('IntersectionObserver' in window)) return setSeen(true)
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { threshold: 0.2 })
    io.observe(el)
    return () => io.disconnect()
  }, [seen])
  return { ref, seen }
}

type Tip = { x: number; y: number; align: 'left' | 'center' | 'right'; day: Day; repos: Repo[] }

type GridProps = {
  weeks: (Day | null)[][]
  months: Record<number, string>
  reposByDay: Record<string, Repo[]>
  seen: boolean
  onShow: (e: React.MouseEvent<HTMLElement>, day: Day) => void
}

// Memoised so hovering (tooltip state) never re-renders the ~365 cells.
const HeatGrid = memo(function HeatGrid({ weeks, months, reposByDay, seen, onShow }: GridProps) {
  return (
            <div className={cn('overflow-x-auto pb-1 [scrollbar-width:none] transition-[opacity,transform] duration-700 ease-out', seen ? 'opacity-100' : 'translate-y-3 opacity-0')}>
              {/* Fluid grid: the week columns share the full card width, so each square is as
                  large as possible and the number inside scales with it (cqw = container width). */}
              <div className="@container">
                <div
                  className="grid gap-px sm:gap-[2px]"
                  style={{ gridTemplateColumns: `auto repeat(${weeks.length}, minmax(0, 1fr))` }}
                >
                  {/* month labels — row 1 */}
                  <span style={{ gridColumn: 1, gridRow: 1 }} className="h-3 sm:h-4" />
                  {weeks.map((_, col) =>
                    months[col] && col < weeks.length - 2 ? (
                      <span key={`m${col}`} style={{ gridColumn: col + 2, gridRow: 1 }} className="relative h-3 sm:h-4">
                        <span className="absolute top-0 left-0 text-[8px] whitespace-nowrap text-neutral-400 sm:text-[10px]">
                          {months[col]}
                        </span>
                      </span>
                    ) : null,
                  )}

                  {/* weekday labels — column 1 */}
                  {['Mon', 'Wed', 'Fri'].map((label, i) => (
                    <span
                      key={label}
                      style={{ gridColumn: 1, gridRow: i * 2 + 3 }}
                      className="flex items-center pr-1.5 text-[9px] leading-none text-neutral-400 max-sm:hidden"
                    >
                      {label}
                    </span>
                  ))}

                  {/* day squares with the count inside */}
                  {weeks.flatMap((w, col) =>
                    w.map((d, row) => {
                      if (!d) return null
                      const isRepo = Boolean(reposByDay[d.date])
                      return (
                        <span
                          key={d.date}
                          onMouseEnter={(e) => onShow(e, d)}
                          aria-label={`${d.count} contributions on ${prettyDate(d.date)}`}
                          style={{
                            gridColumn: col + 2,
                            gridRow: row + 2,
                          }}
                          className={cn(
                            'relative flex aspect-square w-full self-start items-center justify-center rounded-[2px] max-sm:rounded-[1px] font-semibold tabular-nums leading-none transition-transform duration-150 select-none hover:z-10 hover:scale-[1.8]',
                            d.count >= 100
                              ? 'text-[length:clamp(4px,0.78cqw,7px)]'
                              : 'text-[length:clamp(5px,1.08cqw,9px)]',
                                                        isRepo
                              ? 'bg-red-500 text-white dark:bg-red-500'
                              : [levelClass[d.level], levelText[d.level]],
                          )}
                        >
                          {d.count > 0 && <span className="max-sm:hidden">{d.count}</span>}
                        </span>
                      )
                    }),
                  )}
                </div>
              </div>
            </div>
  )
})

export function GithubActivity({ user, title }: { user: string; title: ReactNode }) {
  const [days, setDays] = useState<Day[] | null>(null)
  const [total, setTotal] = useState<number | null>(null)
  const [repoList, setRepoList] = useState<RawRepo[]>([])
  const [failed, setFailed] = useState(false)
  const [tip, setTip] = useState<Tip | null>(null)
  const wrap = useRef<HTMLDivElement>(null)
  const view = useInView<HTMLDivElement>()

  useEffect(() => {
    let alive = true
    const json = (url: string) =>
      fetch(url, { headers: { Accept: 'application/json' } }).then((r) => (r.ok ? r.json() : Promise.reject(r.status)))

    json(`https://github-contributions-api.jogruber.de/v4/${user}?y=last`)
      .then((d: { total: Record<string, number>; contributions: Day[] }) => {
        if (!alive) return
        const today = localDate(new Date())
        const list = d.contributions.filter((c) => c.date <= today)
        setDays(list)
        setTotal(d.total.lastYear ?? list.reduce((s, c) => s + c.count, 0))
      })
      .catch(() => alive && setFailed(true))
    // Optional: "new repo" rings. The graph still works if GitHub rate-limits this.
    json(`https://api.github.com/users/${user}/repos?per_page=100&sort=created`)
      .then((l: RawRepo[]) => alive && Array.isArray(l) && setRepoList(l.filter((r) => !r.fork)))
      .catch(() => {})
    return () => {
      alive = false
    }
  }, [user])

  const reposByDay = useMemo(() => {
    const m: Record<string, Repo[]> = {}
    for (const r of repoList) (m[localDate(new Date(r.created_at))] ??= []).push({ name: r.name, stars: r.stargazers_count })
    return m
  }, [repoList])

  const { weeks, months } = useMemo(() => {
    const weeks: (Day | null)[][] = []
    const months: Record<number, string> = {}
    if (!days?.length) return { weeks, months }
    const pad = asDate(days[0].date).getDay()
    const cells: (Day | null)[] = [...Array(pad).fill(null), ...days]
    for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7))
    let last = -1
    weeks.forEach((w, col) => {
      const first = w.find(Boolean)
      if (!first) return
      const m = asDate(first.date).getMonth()
      if (m !== last) {
        if (!(col === 0 && w.filter(Boolean).length < 4))
          months[col] = asDate(first.date).toLocaleDateString('en-GB', { month: 'short' })
        last = m
      }
    })
    // Drop a month label when the next one starts within 3 columns, so labels never overlap.
    const cols = Object.keys(months).map(Number).sort((a, b) => a - b)
    cols.forEach((c, i) => {
      if (i < cols.length - 1 && cols[i + 1] - c < 3) delete months[c]
    })
    return { weeks, months }
  }, [days])

  const show = useCallback((e: React.MouseEvent<HTMLElement>, day: Day) => {
    const box = wrap.current?.getBoundingClientRect()
    const cell = e.currentTarget.getBoundingClientRect()
    if (!box) return
    const x = cell.left - box.left + cell.width / 2
    // Keep the hover card inside the card: open leftwards near the right edge, rightwards near the left edge.
    const align = x > box.width - 150 ? 'right' : x < 150 ? 'left' : 'center'
    setTip({ x, y: cell.top - box.top, align, day, repos: reposByDay[day.date] ?? [] })
  }, [reposByDay])

  // Status line (stands in for the "Offline in Cursor / Yesterday worked" line).
  const status = (() => {
    if (!days?.length) return null
    const today = days[days.length - 1]
    const yesterday = days[days.length - 2]
    let lastActive: string | null = null
    for (let j = days.length - 1; j >= 0; j--)
      if (days[j].count > 0) {
        lastActive = days[j].date
        break
      }
    const gap = lastActive
      ? Math.round((asDate(today.date).getTime() - asDate(lastActive).getTime()) / 86400000)
      : null
    return {
      live: gap === 0,
      label: gap === 0 ? 'Active today' : gap === 1 ? 'Active yesterday' : gap === null ? 'Quiet lately' : `Active ${gap} days ago`,
      today: today.count,
      yesterday: yesterday?.count ?? 0,
    }
  })()

  return (
    <section className="mx-auto w-full max-w-3xl">
      <div className="mt-5">{title}</div>

      {/* gradient border shell */}
      <div
        ref={view.ref}
        className="group/card relative mt-6 rounded-3xl bg-gradient-to-br from-indigo-500/40 via-neutral-200 to-amber-400/30 p-px transition-transform duration-500 hover:-translate-y-0.5 dark:via-neutral-800"
      >
        <div className="relative overflow-hidden rounded-[calc(1.5rem-1px)] bg-white p-5 sm:p-6 dark:bg-neutral-950">
          {/* ambient glow + dot texture */}
          <div className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-[radial-gradient(closest-side,rgb(99_102_241/0.15),transparent)] dark:bg-[radial-gradient(closest-side,rgb(99_102_241/0.2),transparent)]" />
          <div className="pointer-events-none absolute -bottom-28 -left-20 size-64 rounded-full bg-[radial-gradient(closest-side,rgb(251_191_36/0.1),transparent)]" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(0,0,0,0.05)_1px,transparent_1px)] bg-[size:16px_16px] [mask-image:linear-gradient(to_bottom,black,transparent_70%)] dark:bg-[radial-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)]" />

          <div className="relative">
            {/* header row: intro line, GitHub link and live status */}
            <div className="flex items-start justify-between gap-4">
              <p className="text-base sm:text-lg">
                A year of commits from <b>{user}</b>
              </p>
              <a
                href={`https://github.com/${user}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex shrink-0 items-center gap-1 text-sm font-semibold sm:text-lg"
              >
                <span className="relative">
                  Open GitHub
                  <span className="absolute bottom-0 left-0 h-0.5 w-full origin-right scale-x-0 bg-current transition-transform duration-200 group-hover:origin-left group-hover:scale-x-100" />
                </span>
                <ArrowUpRight className="size-4" />
              </a>
            </div>
            <div className="mt-2 text-right text-xs sm:text-sm">
              {failed ? (
                <p className="text-neutral-500">Activity unavailable</p>
              ) : !status ? (
                <p className="text-neutral-500">Loading activity…</p>
              ) : (
                <>
                  <p className="flex items-center justify-end gap-2 font-semibold">
                    {status.live ? (
                      <span className="live-dot text-emerald-500" />
                    ) : (
                      <span className="size-2 rounded-full bg-neutral-400" />
                    )}
                    {status.label} on GitHub
                  </p>
                  <p className="mt-0.5 text-neutral-500">
                    Yesterday committed <b className="text-foreground">{plural(status.yesterday, 'contribution')}</b>
                  </p>
                </>
              )}
            </div>

            <div className="mt-6">
        {!days && !failed && <div className="h-32 sm:h-44 animate-pulse rounded-xl bg-neutral-200/70 dark:bg-neutral-900" />}

        {days && (
          <div ref={wrap} className="relative" onMouseLeave={() => setTip(null)}>
            <HeatGrid weeks={weeks} months={months} reposByDay={reposByDay} seen={view.seen} onShow={show} />

            <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-xs text-neutral-500">
              {total !== null && (
                <span>
                  <b className="text-foreground">{total.toLocaleString()}</b> contributions in the last year
                </span>
              )}
              <span className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <span className="flex items-center gap-1">
                Less
                {levelClass.map((c, i) => (
                  <span key={i} className={cn('size-[10px] rounded-[2px]', c)} />
                ))}
                More
              </span>
              <span className="flex items-center gap-1.5">
                <span className="size-[10px] rounded-[2px] bg-red-500" />
                New repo
              </span>
              </span>
            </div>

            {tip && (
              <div
                role="tooltip"
                className="pointer-events-none absolute z-30 rounded-lg bg-neutral-900 px-3 py-2 text-xs whitespace-nowrap text-white shadow-xl dark:bg-white dark:text-neutral-900"
                style={{
                  left: tip.x,
                  top: tip.y - 6,
                  transform:
                    tip.align === 'right'
                      ? 'translate(calc(-100% + 14px), -100%)'
                      : tip.align === 'left'
                        ? 'translate(-14px, -100%)'
                        : 'translate(-50%, -100%)',
                }}
              >
                <p>
                  <b>{plural(tip.day.count, 'contribution')}</b>
                  <span className="opacity-60"> · {prettyDate(tip.day.date)}</span>
                </p>
                {tip.repos.map((r) => (
                  <p key={r.name} className="mt-1 flex items-center gap-1.5">
                    <span className="size-1.5 rounded-[1px] bg-red-500" />
                    Created <b>{r.name}</b>
                    <span className="flex items-center gap-0.5 opacity-60">
                      <Star className="size-3" /> {r.stars}
                    </span>
                  </p>
                ))}
              </div>
            )}
          </div>
        )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
