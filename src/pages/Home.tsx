import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { Link } from 'react-router'
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  GraduationCap,
  Lock,
  ChevronDown,
  Compass,
  Cpu,
  FileText,
  FolderGit2,
  UserRound,
  Wrench,
} from 'lucide-react'
import { Meta } from '@/components/Meta'
import { CodeBanner } from '@/components/CodeBanner'
import { DriftScroller } from '@/components/DriftScroller'
import { ProjectVideo } from '@/components/ProjectVideo'
import { LockedCaseStudyButton, isConfidential } from '@/components/LockedCaseStudy'
import { GithubActivity } from '@/components/GithubActivity'
import { SocialGlyph, ScribbleArrow, VegBadge, VerifiedBadge, FounderBadge } from '@/components/SocialIcons'
import { profile, simpleIcon } from '@/data/profile'
import { experience, projects, site } from '@/data/site'
import { cn } from '@/lib/utils'
import { canHover } from '@/lib/canHover'
import type { Project } from '@/types'

const sectionTitle = 'mt-7 font-serif font-semibold italic text-3xl sm:text-4xl flex items-center gap-2'
const outlineButton =
  'inline-flex h-8 items-center justify-center gap-1.5 rounded-lg border border-border bg-background px-2.5 text-sm font-medium whitespace-nowrap transition-all hover:bg-muted active:translate-y-px dark:border-input dark:bg-input/30 dark:hover:bg-input/50'

function SectionTitle({ icon, children, className }: { icon?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <h2 className={cn(sectionTitle, className)}>
      {icon && <span className="text-neutral-400 [&>svg]:size-6">{icon}</span>}
      {children}
    </h2>
  )
}

export default function Home() {
  return (
    <>
      <Meta
        title={`${profile.displayName} — ${profile.primaryRole}`}
        description={`${site.headline} ${site.title}. Based in ${site.location}.`}
      />
      <section className="mx-auto mt-5 w-full max-w-3xl px-4 md:px-6 lg:px-0">
        <Hero />
        <TechStack />
        <ProjectsSection />
        <ExperienceSection />
        <EducationSection />
        <GithubActivity
          user={profile.githubUsername}
          title={<SectionTitle icon={<SocialGlyph icon="github" />}>Commit Log</SectionTitle>}
        />
        <Tools />
        {profile.linkGroups.map((g) => (
          <LinkGroup key={g.title} {...g} />
        ))}
        <div className="h-16" />
      </section>
    </>
  )
}

/* ─────────────────────────── Hero ─────────────────────────── */

function useImage() {
  const [ok, setOk] = useState(true)
  return { ok, onError: () => setOk(false) }
}

function Avatar() {
  const { ok, onError } = useImage()
  return (
    <div className="relative size-full overflow-hidden rounded-full bg-neutral-100 shadow-xl ring-4 ring-white sm:ring-5 dark:bg-neutral-900 dark:ring-black">
      {ok ? (
        <img src={profile.avatar} alt={profile.displayName} onError={onError} className="size-full rounded-full object-cover" />
      ) : (
        <span className="flex size-full items-center justify-center font-serif text-4xl italic text-neutral-500">
          {profile.initials}
        </span>
      )}
    </div>
  )
}

function StatusBadge() {
  return (
    <div className="sheen relative flex items-center gap-2 rounded-full bg-neutral-100 px-3 py-1 ring ring-neutral-400 dark:bg-neutral-900 dark:ring-neutral-700">
      <span className="live-dot text-emerald-500" />
      <p className="font-semibold">{profile.status}</p>
    </div>
  )
}

/* Looping muted banner video that pauses once scrolled out of view,
   so it is not decoding frames while the rest of the page scrolls. */
function BannerVideo({ src, onError }: { src: string; onError: () => void }) {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const v = ref.current
    if (!v || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {})
      else v.pause()
    })
    io.observe(v)
    return () => io.disconnect()
  }, [])
  return (
    <video
      ref={ref}
      src={src}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      poster={profile.bannerPoster}
      aria-hidden="true"
      onError={onError}
      style={{ objectPosition: profile.bannerPosition }}
      className="absolute inset-0 size-full object-cover"
    />
  )
}

function RotatingRole() {
  const roles = profile.rotatingRoles
  const [i, setI] = useState(0)
  useEffect(() => {
    if (roles.length < 2) return
    const t = setInterval(() => setI((n) => (n + 1) % roles.length), 2600)
    return () => clearInterval(t)
  }, [roles.length])
  return (
    <span className="relative inline-grid min-w-[11ch] text-left align-bottom font-medium text-neutral-900 dark:text-neutral-100">
      <span key={i} className="role-in col-start-1 row-start-1 whitespace-nowrap">
        {roles[i]}
      </span>
    </span>
  )
}

function Hero() {
  const banner = useImage()
  return (
    <section ref={useOffscreenPause()} className="mx-auto w-full max-w-3xl">
      <div className="relative">
        <div className="relative z-0 mx-auto my-5 h-42 w-full overflow-hidden rounded-2xl shadow-xl sm:h-72 md:h-80">
          {profile.banner && banner.ok ? (
            /\.(mp4|webm)$/i.test(profile.banner) ? (
              <BannerVideo src={profile.banner} onError={banner.onError} />
            ) : (
              <img src={profile.banner} alt="" onError={banner.onError} style={{ objectPosition: profile.bannerPosition }} className="absolute inset-0 size-full object-cover" />
            )
          ) : (
            <CodeBanner name={profile.displayName} />
          )}
        </div>

        {/* Mobile: centred avatar + badge */}
        <div className="relative z-20 -mt-18 flex flex-col items-center md:hidden">
          <div className="size-32 shrink-0 sm:size-35">
            <Avatar />
          </div>
          <div className="mx-auto mt-5 w-fit">
            <StatusBadge />
          </div>
        </div>

        {/* Desktop: handwritten call-to-action */}
        <div className="absolute -bottom-5 -left-30 z-30 hidden -rotate-12 flex-col items-center lg:flex">
          <a
            href={`mailto:${site.email}`}
            className="hire-me-shake font-hand text-2xl text-muted-foreground hover:text-accent-foreground"
          >
            let&apos;s build!
          </a>
          <ScribbleArrow className="text-muted-foreground" />
        </div>

        {/* Desktop: overlapping avatar */}
        <div className="absolute -bottom-15 left-10 z-10 hidden size-35 md:block">
          <Avatar />
        </div>

        {/* Desktop: badge under banner, right aligned */}
        <div className="absolute right-0 hidden md:flex">
          <StatusBadge />
        </div>
      </div>

      <div className="mt-5 md:mt-20">
        <div className="flex items-center justify-center gap-3 md:justify-start">
          <h1 className="font-serif text-3xl font-bold italic">{profile.displayName}</h1>
          <span className="flex items-center gap-2">
            <VerifiedBadge />
            <VegBadge />
            <FounderBadge />
          </span>
        </div>
        {/* Two phrases that each stay on one line; on phones they stack neatly. */}
        <p className="my-2 flex flex-wrap items-center justify-center gap-x-2 gap-y-2 text-sm text-neutral-500 md:justify-start md:text-xl">
          <span className="whitespace-nowrap">
            Mostly a
            <span className="relative ml-2 border border-blue-600 px-1 py-0.5 text-foreground">
              <span className="absolute -top-0.5 -left-0.5 size-1 bg-blue-500" />
              <span className="absolute -top-0.5 -right-0.5 size-1 bg-blue-500" />
              <span className="absolute -bottom-0.5 -left-0.5 size-1 bg-blue-500" />
              <span className="absolute -right-0.5 -bottom-0.5 size-1 bg-blue-500" />
              {profile.primaryRole}
            </span>
          </span>
          <span className="whitespace-nowrap">
            sometimes a <RotatingRole />
          </span>
        </p>
        <p className="my-2 text-center text-sm md:text-left md:text-base">{profile.tagline}</p>
        <div className="mx-auto my-3 flex w-fit items-center justify-center gap-2 md:mx-0 md:justify-start">
          {profile.socials.map((s) => (
            <a
              key={s.href}
              href={s.href}
              target={s.href.startsWith('mailto') ? undefined : '_blank'}
              rel="noopener noreferrer"
              aria-label={s.label}
              title={s.label}
              className="flex size-8 items-center justify-center text-neutral-500 transition-colors hover:text-foreground"
            >
              <SocialGlyph icon={s.icon} />
            </a>
          ))}
          <ResumeMenu />
        </div>
      </div>
    </section>
  )
}

/* Résumé button: opens a small menu with one PDF per role. */
function ResumeMenu() {
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === 'Escape' : !box.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', close)
    document.addEventListener('keydown', close)
    return () => {
      document.removeEventListener('mousedown', close)
      document.removeEventListener('keydown', close)
    }
  }, [open])

  if (!profile.resumes.length) return null

  return (
    <div ref={box} className="relative ml-1">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={outlineButton}
      >
        <FileText className="size-4" />
        Résumé
        <ChevronDown className={cn('size-3.5 transition-transform duration-200', open && 'rotate-180')} />
      </button>
      {open && (
        <div
          role="menu"
          className="absolute top-full left-1/2 z-30 mt-2 w-40 -translate-x-1/2 overflow-hidden rounded-lg border border-border bg-background p-1 shadow-lg md:left-0 md:translate-x-0"
        >
          {profile.resumes.map((r) => (
            <a
              key={r.href}
              role="menuitem"
              href={r.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between rounded-md px-2.5 py-1.5 text-sm transition-colors hover:bg-muted"
            >
              {r.label}
              <ArrowUpRight className="size-3.5 text-neutral-500" />
            </a>
          ))}
        </div>
      )}
    </div>
  )
}

/* Marks a section with data-offscreen while it is out of view, which pauses its
   CSS animations (see index.css), so off-screen decoration costs nothing. */
function useOffscreenPause() {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const seen = new IntersectionObserver(([entry]) => el.toggleAttribute('data-offscreen', !entry.isIntersecting), { rootMargin: '100px' })
    seen.observe(el)
    return () => seen.disconnect()
  }, [])
  return ref
}

/* ─────────────────────────── Tech Stack ─────────────────────────── */

function BrandIcon({ slug, name, invertInDark, logoColor, className }: { slug: string; name: string; invertInDark?: boolean; logoColor?: string; className?: string }) {
  const [ok, setOk] = useState(true)
  if (!ok)
    return (
      <span className={cn('flex items-center justify-center rounded-full bg-neutral-200 text-[10px] font-semibold text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300', className)}>
        {name.slice(0, 2)}
      </span>
    )
  return (
    <img
      src={logoColor ? `${simpleIcon(slug)}/${logoColor}` : simpleIcon(slug)}
      alt=""
      loading="lazy"
      onError={() => setOk(false)}
      className={cn(className, invertInDark && 'dark:invert')}
    />
  )
}

/* Logos drifting past. Clicking one opens a card about it and holds the strip
   still until the card is closed. */
function TechStack() {
  const count = profile.techStack.length
  const list = [...profile.techStack, ...profile.techStack, ...profile.techStack]
  const wrap = useRef<HTMLDivElement>(null)
  const anchor = useRef<HTMLButtonElement | null>(null)
  /* index in `list`, the logo's centre, the card's centre and its distance from the bottom */
  const [popup, setPopup] = useState<{ i: number; at: number; x: number; bottom: number } | null>(null)
  const open = popup !== null
  const tech = popup && list[popup.i]

  const centre = (el: HTMLElement) => {
    const r = el.getBoundingClientRect()
    return r.left + r.width / 2 - wrap.current!.getBoundingClientRect().left
  }

  const toggle = (i: number, el: HTMLButtonElement) => {
    if (popup?.i === i) return setPopup(null)
    const box = wrap.current!.getBoundingClientRect()
    const at = centre(el)
    const half = 120 // half the card's width
    anchor.current = el
    setPopup({ i, at, x: Math.min(Math.max(at, half), box.width - half), bottom: box.bottom - el.getBoundingClientRect().top + 14 })
  }

  useEffect(() => {
    if (!open) return
    const onPointer = (e: PointerEvent) => {
      if (!(e.target as Element).closest('.stack-pill, [data-stack-card]')) setPopup(null)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPopup(null)
    }
    const onResize = () => setPopup(null)
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  return (
    <section ref={useOffscreenPause()} className="mx-auto w-full max-w-3xl">
      <SectionTitle icon={<Cpu />}>Stack I Trust</SectionTitle>
      <div
        ref={wrap}
        className={cn('relative w-full', open && 'stack-paused')}
        /* scrolling the strip by hand carries the logo away, so close the card */
        onScrollCapture={() => {
          if (popup && anchor.current && Math.abs(centre(anchor.current) - popup.at) > 12) setPopup(null)
        }}
      >
        <DriftScroller count={count} paused={open}>
          {list.map((t, i) => (
            <button
              key={i}
              type="button"
              aria-label={t.name}
              aria-expanded={popup?.i === i}
              aria-hidden={i >= count}
              tabIndex={i >= count ? -1 : 0}
              onClick={(e) => toggle(i, e.currentTarget)}
              className="stack-pill mx-1 flex size-14 shrink-0 cursor-pointer items-center justify-center rounded-2xl"
              /* the delay repeats with each copy, so the wave has no seam */
              style={{ '--brand': t.color, '--delay': `${(i % count) * -0.32}s` } as CSSProperties}
            >
              <BrandIcon slug={t.slug} name={t.name} invertInDark={t.invertInDark} logoColor={'logoColor' in t ? t.logoColor : undefined} className="size-7 shrink-0" />
            </button>
          ))}
        </DriftScroller>
        <div className="pointer-events-none absolute inset-y-0 left-0 z-20 w-16 bg-linear-to-r from-background to-transparent sm:w-24" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-20 w-16 bg-linear-to-l from-background to-transparent sm:w-24" />

        {popup && tech && (
          <div
            key={popup.i}
            role="status"
            data-stack-card
            className="stack-card absolute z-30 w-60 -translate-x-1/2 rounded-2xl border bg-popover p-3.5 text-left"
            style={{ left: popup.x, bottom: popup.bottom, '--brand': tech.color } as CSSProperties}
          >
            <p className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <BrandIcon slug={tech.slug} name={tech.name} invertInDark={tech.invertInDark} logoColor={'logoColor' in tech ? tech.logoColor : undefined} className="size-5 shrink-0" />
              {tech.name}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{tech.note}</p>
            <span
              aria-hidden
              className="stack-card-pointer absolute bottom-[-5.5px] size-2.5 -translate-x-1/2 rotate-45 border-r border-b bg-popover"
              style={{ left: `calc(50% + ${popup.at - popup.x}px)` }}
            />
          </div>
        )}
      </div>
    </section>
  )
}

/* ─────────────────────────── Projects ─────────────────────────── */

/* `onWhite` is a darker logo colour for white tiles, where the brand colour is too pale to see */
const stackSlug: Record<string, { slug: string; invertInDark?: boolean; onWhite?: string }> = {
  React: { slug: 'react', onWhite: '087EA4' },
  'React.js': { slug: 'react', onWhite: '087EA4' },
  'Node.js': { slug: 'nodedotjs' },
  Express: { slug: 'express', invertInDark: true },
  MongoDB: { slug: 'mongodb' },
  JWT: { slug: 'jsonwebtokens', invertInDark: true },
  'Tailwind CSS': { slug: 'tailwindcss', onWhite: '0891B2' },
  TypeScript: { slug: 'typescript' },
  'Next.js': { slug: 'nextdotjs', invertInDark: true },
  'Socket.IO': { slug: 'socketdotio', invertInDark: true },
  PostgreSQL: { slug: 'postgresql' },
  Prisma: { slug: 'prisma', invertInDark: true },
}

function statusOf(p: Project) {
  const s = p.status.toLowerCase()
  if (s.includes('confidential')) return { label: 'Confidential', tone: 'red' as const }
  if (s.includes('concept')) return { label: 'Concept', tone: 'amber' as const }
  if (/\b(building|in development|in progress|wip)\b/.test(s)) return { label: 'Building', tone: 'amber' as const }
  if (/\b(deployed|live)\b/.test(s) || /\bactive\b/.test(s)) return { label: 'Live', tone: 'green' as const }
  return { label: 'Built', tone: 'green' as const }
}

function ProjectCover({ p }: { p: Project }) {
  // Looks for /images/projects/<slug>.webp, then .png, then .jpg.
  const exts = ['webp', 'png', 'jpg']
  const [i, setI] = useState(0)
  if (i < exts.length)
    return (
      <img
        src={`/images/projects/${p.slug}.${exts[i]}`}
        alt={`${p.title} project preview`}
        loading="lazy"
        decoding="async"
        onError={() => setI((n) => n + 1)}
        className="absolute inset-0 size-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
      />
    )
  return (
    <div className="absolute inset-0 flex flex-col justify-between bg-neutral-100 p-5 transition-transform duration-500 group-hover:scale-[1.03] dark:bg-neutral-900">
      <div className="absolute inset-0 bg-[radial-gradient(rgba(0,0,0,0.08)_1px,transparent_1px)] bg-size-[14px_14px] dark:bg-[radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)]" />
      <span className="relative font-mono text-[11px] tracking-widest text-neutral-500 uppercase">
        {p.category} · {p.year}
      </span>
      <span className="relative font-serif text-4xl text-neutral-800 italic dark:text-neutral-200">{p.title}</span>
    </div>
  )
}

function StackPill({ name }: { name: string }) {
  const icon = stackSlug[name]
  return (
    /* Hover never changes layout: the pill lifts (transform only) and its name
       floats above as a tooltip, so the row and the Case study link stay put. */
    <div className="group/pill relative -ml-2 first:ml-0 hover:z-10" title={name}>
      <span className="flex size-10 items-center justify-center rounded-full border bg-muted transition-transform duration-300 ease-out group-hover/pill:-translate-y-1 dark:bg-accent">
        {icon ? (
          <BrandIcon slug={icon.slug} name={name} invertInDark={icon.invertInDark} className="size-5" />
        ) : (
          <span className="text-[10px] font-semibold text-neutral-500">{name.slice(0, 2)}</span>
        )}
      </span>
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 translate-y-1 rounded-md bg-neutral-900 px-2 py-1 text-xs whitespace-nowrap text-white opacity-0 shadow-lg transition-[opacity,transform] duration-200 group-hover/pill:translate-y-0 group-hover/pill:opacity-100 dark:bg-white dark:text-neutral-900"
      >
        {name}
      </span>
    </div>
  )
}


function StatusBadge2({ p }: { p: Project }) {
  const st = statusOf(p)
  if (st.tone === 'red')
    return (
      <div
        title="Private project: details can't be shared"
        className="flex items-center gap-1.5 rounded-md border border-red-500 bg-red-500/15 px-2 py-0.5 text-red-600 dark:text-red-400"
      >
        <Lock className="size-3.5" />
        <p className="text-sm font-medium">{st.label}</p>
      </div>
    )
  return (
    <div
      className={cn(
        'flex items-center gap-2 rounded-md border px-2 py-0.5',
        st.tone === 'green' ? 'border-green-500 bg-green-300/20' : 'border-amber-500 bg-amber-300/20',
      )}
    >
      <span className={cn('size-2 rounded-full', st.tone === 'green' ? 'bg-green-500' : 'bg-amber-500')} />
      <p className="text-sm">{st.label}</p>
    </div>
  )
}

function CoverLinks({ p }: { p: Project }) {
  return (
    <div className="absolute right-3 bottom-3 flex gap-2">
      {p.liveUrl && (
        <a
          href={p.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${p.title} live`}
          className="flex size-10 items-center justify-center rounded-full bg-white text-black transition-transform hover:scale-105"
        >
          <ArrowUpRight className="size-5" />
        </a>
      )}
      {p.githubUrl && (
        <a
          href={p.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${p.title} GitHub repository`}
          className="flex size-10 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white transition-colors hover:bg-black"
        >
          <SocialGlyph icon="github" />
        </a>
      )}
    </div>
  )
}

function Cover({ p, index, className }: { p: Project; index: number; className?: string }) {
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900',
        className,
      )}
    >
      <ProjectCover p={p} />
      <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent opacity-70" />
      <span className="absolute top-3 left-3 rounded-full border border-white/20 bg-black/70 px-2.5 py-0.5 font-mono text-[11px] text-white">
        {String(index).padStart(2, '0')}
      </span>
      <CoverLinks p={p} />
    </div>
  )
}

function ReadMore({ p }: { p: Project }) {
  if (isConfidential(p))
    return (
      <LockedCaseStudyButton
        p={p}
        className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium whitespace-nowrap text-neutral-500 transition-colors hover:text-red-500"
      >
        <Lock className="size-3.5" /> Case study
      </LockedCaseStudyButton>
    )
  return (
    <Link
      to={`/projects/${p.slug}`}
      className="group/link inline-flex shrink-0 items-center gap-1 text-sm font-medium whitespace-nowrap text-neutral-500 transition-colors hover:text-foreground"
    >
      <span className="relative">
        Case study
        <span className="absolute bottom-0 left-0 h-px w-full origin-right scale-x-0 bg-current transition-transform duration-200 group-hover/link:origin-left group-hover/link:scale-x-100" />
      </span>
      <ArrowRight className="size-4 transition-transform group-hover/link:translate-x-0.5" />
    </Link>
  )
}

/* Big card: screenshot on the left, details on the right (stacked on mobile). */
export function FeaturedProject({ p }: { p: Project }) {
  return (
    <article data-lockable className="group relative grid gap-6 rounded-3xl border border-neutral-200 bg-neutral-50 p-3 md:grid-cols-[1.35fr_1fr] md:items-center md:p-4 dark:border-neutral-800 dark:bg-neutral-900/50">
      <Cover p={p} index={1} className="aspect-16/10" />
      <div className="px-2 pb-3 md:px-0 md:pr-3 md:pb-0">
        <div className="flex items-center gap-3">
          <span className="font-mono text-[11px] tracking-widest text-neutral-500 uppercase">Featured · {p.year}</span>
          <StatusBadge2 p={p} />
        </div>
        <h3 className="mt-3 font-serif text-3xl font-medium tracking-tight italic sm:text-4xl">{p.title}</h3>
        <p className="mt-1 text-xs font-medium tracking-wide text-neutral-500">{p.tagline}</p>
        <p className="mt-3 line-clamp-3 text-sm leading-6 text-neutral-500">{p.summary}</p>
        <div className="mt-5 flex items-center justify-between gap-3">
          <div className="group/stack flex items-center pl-2">
            {p.stack.slice(0, 4).map((s) => (
              <StackPill key={s} name={s} />
            ))}
          </div>
          <ReadMore p={p} />
        </div>
      </div>
    </article>
  )
}

export function ProjectCard({ p, index }: { p: Project; index: number }) {
  return (
    <article data-lockable className="group relative w-full rounded-2xl">
      <Cover p={p} index={index} className="aspect-16/10" />
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="mt-6 font-serif text-2xl font-medium tracking-tight italic sm:text-3xl">{p.title}</h3>
          <p className="mt-1 text-xs font-medium tracking-wide text-neutral-500">{p.tagline}</p>
        </div>
        <div className="mt-7 shrink-0">
          <StatusBadge2 p={p} />
        </div>
      </div>
      <p className="mt-3 line-clamp-2 text-sm leading-6 text-neutral-500">{p.summary}</p>
      <div className="mt-5 flex items-center justify-between gap-3">
        <div className="group/stack flex items-center pl-2">
          {p.stack.slice(0, 4).map((s) => (
            <StackPill key={s} name={s} />
          ))}
        </div>
        <ReadMore p={p} />
      </div>
    </article>
  )
}

/* Order on the home page: first one is the big featured card. */
export const projectOrder = ['quicknote', 'amdox-erp', 'bookmymeals']

/* One card of the home page showcase: tinted in the project's accent, with its
   screenshot tilted off the edge. Cards stick as you scroll, each sliding over
   the one before, shrinking and dimming a little as it is covered. */
function ShowcaseCard({ p, index, total }: { p: Project; index: number; total: number }) {
  const confidential = isConfidential(p)
  return (
    <article
      data-lockable
      className="showcase-card group sticky overflow-clip rounded-[28px] text-white"
      style={{ '--accent': p.accent ?? '#737373', top: `calc(1.5rem + ${index} * 1.1rem)` } as CSSProperties}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)] bg-size-[18px_18px] mask-[linear-gradient(to_bottom,black,transparent_75%)]" />
      <div className="relative grid md:min-h-[28rem] md:grid-cols-[1fr_1.1fr]">
        <div className="relative z-10 flex flex-col p-6 sm:p-8">
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-xs tracking-widest text-white/55">
              <span className="text-(--accent)">{String(index + 1).padStart(2, '0')}</span> / {String(total).padStart(2, '0')}
              <span className="ml-2 uppercase">· {p.year}</span>
            </span>
            <ShowcaseStatus p={p} />
          </div>
          <h3 className="mt-5 font-serif text-4xl tracking-tight italic sm:text-5xl">{p.title}</h3>
          <p className="mt-2 max-w-sm text-sm leading-6 text-white/65">{p.tagline}</p>
          {p.proof && (
            <ul className="mt-5 flex flex-wrap gap-2">
              {p.proof.map((fact) => (
                <li key={fact} className="flex items-center gap-1.5 rounded-full border border-white/12 bg-white/6 px-3 py-1 text-xs text-white/85">
                  <span className="size-1.5 rounded-full bg-(--accent) shadow-[0_0_8px_var(--accent)]" />
                  {fact}
                </li>
              ))}
            </ul>
          )}
          <div className="mt-6 flex items-center gap-1.5 md:mt-auto md:pt-6">
            {p.stack.slice(0, 5).map((s) => {
              const icon = stackSlug[s]
              return (
                <span key={s} title={s} className="flex size-8 items-center justify-center rounded-[4px] bg-white shadow-[0_4px_12px_-4px_rgb(0_0_0/0.6)] ring-1 ring-white/25 transition-transform duration-200 hover:-translate-y-0.5">
                  {icon ? (
                    <BrandIcon slug={icon.slug} name={s} logoColor={icon.onWhite} className="size-[18px]" />
                  ) : (
                    <span className="text-[10px] font-semibold text-neutral-600">{s.slice(0, 2)}</span>
                  )}
                  <span className="sr-only">{s}</span>
                </span>
              )
            })}
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            {p.liveUrl && (
              <a
                href={p.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-1.5 rounded-full bg-white px-4 text-sm font-semibold text-neutral-900 transition-transform hover:scale-105"
              >
                Visit live <ArrowUpRight className="size-4" />
              </a>
            )}
            {p.githubUrl && (
              <a
                href={p.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${p.title} on GitHub`}
                className="flex size-10 items-center justify-center rounded-full border border-white/15 bg-white/8 transition-colors hover:bg-white/15"
              >
                <SocialGlyph icon="github" />
              </a>
            )}
            {confidential ? (
              <LockedCaseStudyButton
                p={p}
                className="inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-sm font-medium text-white/80 transition-colors hover:text-red-300"
              >
                <Lock className="size-4" /> Case study
              </LockedCaseStudyButton>
            ) : (
              <Link
                to={`/projects/${p.slug}`}
                className="group/link inline-flex h-10 items-center gap-1.5 rounded-full px-3 text-sm font-medium text-white/80 transition-colors hover:text-white"
              >
                Case study <ArrowRight className="size-4 transition-transform group-hover/link:translate-x-1" />
              </Link>
            )}
          </div>
        </div>

        {p.video ? (
          /* a clip is shown whole, so nothing in it is cut off */
          <div className="relative flex items-center px-6 pb-8 md:py-10 md:pr-8 md:pl-0">
            <div className="showcase-shot relative aspect-video w-full overflow-hidden rounded-xl">
              <ProjectVideo src={p.video} title={p.title} className="absolute inset-0" />
            </div>
          </div>
        ) : (
          <div className="relative h-56 sm:h-72 md:h-auto">
            <div className="showcase-shot absolute top-0 -right-8 -bottom-10 left-6 overflow-hidden rounded-xl md:top-10 md:left-0">
              <ProjectCover p={p} />
            </div>
          </div>
        )}
      </div>
      <div aria-hidden className="showcase-dim pointer-events-none absolute inset-0 bg-black" />
    </article>
  )
}

function ShowcaseStatus({ p }: { p: Project }) {
  const st = statusOf(p)
  if (st.tone === 'red')
    return (
      <span className="flex items-center gap-1.5 rounded-full border border-red-400/40 bg-red-500/15 px-2.5 py-0.5 text-xs font-medium text-red-300">
        <Lock className="size-3" /> {st.label}
      </span>
    )
  return (
    <span className="flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-2.5 py-0.5 text-xs font-medium text-emerald-300">
      <span className="live-dot text-emerald-400" /> {st.label}
    </span>
  )
}

function ProjectsSection() {
  const shown = projectOrder
    .map((slug) => projects.find((p) => p.slug === slug))
    .filter((p): p is Project => Boolean(p))
  const list = useRef<HTMLDivElement>(null)

  /* How far each card is covered by the next one, for the shrink and dim.
     Positions are measured only when sizes change; while scrolling, each frame
     is arithmetic plus a transform and an opacity, both handled by the GPU. */
  useEffect(() => {
    const el = list.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const cards = [...el.children] as HTMLElement[]
    const dims = cards.map((c) => c.querySelector<HTMLElement>('.showcase-dim'))
    let tops: number[] = []
    let heights: number[] = []
    let stick: number[] = []
    let shown = cards.map(() => -1)
    let frame = 0

    const measure = () => {
      const gap = parseFloat(getComputedStyle(el).rowGap) || 0
      let y = el.getBoundingClientRect().top + window.scrollY
      heights = cards.map((c) => c.offsetHeight)
      tops = heights.map((h) => {
        const top = y
        y += h + gap
        return top
      })
      stick = cards.map((c) => parseFloat(getComputedStyle(c).top) || 0)
      shown = cards.map(() => -1)
      update()
    }
    const update = () => {
      frame = 0
      const sy = window.scrollY
      for (let i = 0; i < cards.length - 1; i++) {
        const cur = Math.max(tops[i] - sy, stick[i])
        const next = Math.max(tops[i + 1] - sy, stick[i + 1])
        const p = Math.round(Math.min(1, Math.max(0, 1 - (next - cur) / heights[i])) * 200) / 200
        if (p === shown[i]) continue
        shown[i] = p
        cards[i].style.transform = `scale(${1 - p * 0.06})`
        if (dims[i]) dims[i]!.style.opacity = String(p * 0.55)
      }
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    measure()
    const sizes = new ResizeObserver(measure)
    sizes.observe(el)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      sizes.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  if (!shown.length) return null
  return (
    <section className="mx-auto w-full max-w-3xl">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <SectionTitle icon={<FolderGit2 />} className="mt-2">
          Selected Work
        </SectionTitle>
        <p className="text-sm text-neutral-500">Shipped, used, still improving</p>
      </div>
      <div ref={list} className="mt-8 flex flex-col gap-8">
        {shown.map((p, i) => (
          <ShowcaseCard key={p.slug} p={p} index={i} total={shown.length} />
        ))}
      </div>
      <div className="mt-7 flex justify-center">
        <Link to="/projects" className={cn(outlineButton, 'my-5')}>
          Browse every project
        </Link>
      </div>
    </section>
  )
}

/* ─────────────────────────── Experience ─────────────────────────── */

function ExperienceSection() {
  return (
    <Timeline
      title="Where I&apos;ve Worked"
      icon={<Briefcase />}
      items={experience.filter((e) => e.type === 'internship' || e.type === 'project')}
    />
  )
}

function EducationSection() {
  return (
    <Timeline
      title="Where I Learned"
      icon={<GraduationCap />}
      items={experience.filter((e) => e.type === 'education' || e.type === 'course')}
    />
  )
}

const chip =
  'rounded-md border border-neutral-300 bg-neutral-100 px-2 py-0.5 text-xs text-neutral-600 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-400'

function Timeline({ title, icon, items }: { title: string; icon: ReactNode; items: typeof experience }) {
  const [open, setOpen] = useState<string | null>(null)
  if (!items.length) return null
  return (
    <section className="mx-auto mt-6 w-full max-w-3xl">
      <SectionTitle icon={icon} className="-ml-1.5">
        {title}
      </SectionTitle>
      <div className="relative mt-8">
        <div className="absolute -top-5 bottom-0 left-1.25 w-px bg-neutral-200 dark:bg-neutral-800" />
        <div className="flex flex-col gap-8">
          {items.map((e) => {
            const id = e.role + e.organization
            const isOpen = open === id
            // Only collapse details when there are responsibilities to reveal.
            const expandable = e.responsibilities.length > 0
            return (
              <article key={id} className="group relative py-2">
                <span className="absolute top-3.5 left-0 z-10 size-2.75 rounded-full bg-neutral-500 ring-4 ring-background transition-colors group-hover:bg-foreground" />
                <div className="pl-8">
                  <div className="flex flex-col justify-between gap-2 sm:flex-row">
                    <div className="flex items-start gap-3">
                      {e.logo && (
                        <img
                          src={e.logo}
                          alt={`${e.organization} logo`}
                          loading="lazy"
                          onError={(ev) => ((ev.currentTarget as HTMLImageElement).style.display = 'none')}
                          className="size-11 shrink-0 rounded-[3px] bg-white object-contain p-0.5 shadow-sm ring-1 ring-neutral-200 dark:ring-neutral-700"
                        />
                      )}
                      <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-sans text-base font-bold tracking-normal text-neutral-800 dark:text-neutral-200">
                          {e.role}
                        </h3>
                        {expandable && (
                          <button
                            type="button"
                            aria-expanded={isOpen}
                            aria-label={`Toggle ${e.role} details`}
                            onClick={() => setOpen(isOpen ? null : id)}
                            className="rounded-md p-1 text-neutral-400 transition hover:bg-neutral-800 hover:text-white"
                          >
                            <ChevronDown className={cn('size-4 transition-transform', isOpen && 'rotate-180')} />
                          </button>
                        )}
                      </div>
                      <p className="mt-1 text-sm font-medium text-neutral-600 dark:text-neutral-400">
                        {[e.organization, e.location].filter(Boolean).join(' · ')}
                      </p>
                    </div>
                    </div>
                    {e.period && <p className="shrink-0 text-sm text-neutral-500 sm:text-right">{e.period}</p>}
                  </div>
                  {e.summary && (
                    <p className="mt-3 text-sm leading-6 text-neutral-500 dark:text-neutral-400">{e.summary}</p>
                  )}
                  {!expandable && e.technologies.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {e.technologies.map((t) => (
                        <span key={t} className={chip}>
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                  {expandable && (
                    <div
                      className={cn(
                        'grid transition-[grid-template-rows,opacity] duration-300',
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                      )}
                    >
                      <div className="overflow-hidden">
                        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-6 text-neutral-500 dark:text-neutral-400">
                          {e.responsibilities.map((r) => (
                            <li key={r}>{r}</li>
                          ))}
                        </ul>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {e.technologies.map((t) => (
                            <span key={t} className={chip}>
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────── Tools ─────────────────────────── */

/* App-icon tiles, lit in their own colour; each logo takes its turn to perform. Only the
   chosen icon grows and shows its name: hover with a mouse, tap on a phone. */
function Tools() {
  const [hover, setHover] = useState<number | null>(null)
  const scaleFor = (i: number) => (hover === i ? 1.35 : 1)
  const grid = useRef<HTMLDivElement>(null)
  /* how far to slide the name label so it stays on screen near the edges */
  const [nudge, setNudge] = useState(0)

  useLayoutEffect(() => {
    const button = hover === null ? null : (grid.current?.children[hover] as HTMLElement | undefined)
    const label = button?.firstElementChild as HTMLElement | null | undefined
    if (!button || !label) return setNudge(0)
    const box = button.getBoundingClientRect() // its centre doesn't move as it grows
    const width = label.offsetWidth
    const left = box.left + box.width / 2 - width / 2
    const pad = 8
    setNudge(Math.max(0, pad - left) + Math.min(0, window.innerWidth - pad - (left + width)))
  }, [hover])

  /* a tap anywhere else puts the chosen icon back */
  useEffect(() => {
    if (hover === null) return
    const onPointer = (e: PointerEvent) => {
      if (!(e.target as Element).closest('[data-tool]')) setHover(null)
    }
    document.addEventListener('pointerdown', onPointer)
    return () => document.removeEventListener('pointerdown', onPointer)
  }, [hover])

  return (
    <section ref={useOffscreenPause()} className="mx-auto my-10 mb-20 w-full max-w-3xl">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <h2 className="mt-7 font-serif text-3xl font-semibold italic sm:text-4xl">Daily Drivers</h2>
        <p className="mt-2 text-base text-neutral-500">The apps behind the work</p>
      </div>
      <div
        ref={grid}
        className="mx-auto mt-12 flex max-w-116 flex-wrap items-end justify-center gap-x-4 gap-y-6 sm:gap-x-5"
        onMouseLeave={() => setHover(null)}
      >
        {profile.tools.map((t, i) => {
          const s = scaleFor(i)
          return (
            <button
              key={t.name}
              type="button"
              data-tool
              aria-label={t.name}
              onMouseEnter={() => canHover() && setHover(i)}
              /* touch and keyboard (detail 0) toggle; a mouse already hovers */
              onClick={(e) => {
                if (!canHover() || e.detail === 0) setHover(hover === i ? null : i)
              }}
              onBlur={() => setHover(null)}
              className="relative flex cursor-pointer flex-col items-center"
              style={{
                transform: `translateY(${(1 - s) * 22}px) scale(${s})`,
                transformOrigin: 'bottom center',
                transition: 'transform 220ms cubic-bezier(0.34, 1.56, 0.64, 1)',
                zIndex: hover === i ? 10 : 0,
              }}
            >
              <span
                className={cn(
                  'pointer-events-none absolute -top-9 rounded-full bg-white px-3 py-1 text-xs font-medium whitespace-nowrap text-neutral-900 shadow-lg ring-1 ring-neutral-200 transition-all duration-150 dark:ring-0',
                  hover === i ? 'translate-y-0 opacity-100' : 'translate-y-1 opacity-0',
                )}
                /* the icon is scaled by s, so the slide is divided by it to land exactly */
                style={{ transform: `scale(${1 / s})`, marginLeft: hover === i ? nudge / s : 0 }}
              >
                {t.name}
              </span>
              <span
                data-active={hover === i}
                className="tool-tile flex size-12 items-center justify-center rounded-[13px]"
                style={
                  {
                    background: t.bg,
                    '--brand': t.glow,
                    '--delay': `${i * -0.23}s`,
                    '--move': `tool-${t.move}`,
                    // negative, so the ripple is already running left to right on load
                    '--turn': `${i * 0.34 - 4.8}s`,
                  } as CSSProperties
                }
              >
                {/* glossy top highlight */}
                <span className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-linear-to-b from-white/25 to-transparent" />
                <img
                  src={t.src ?? `https://cdn.simpleicons.org/${t.slug}/${t.fg?.replace('#', '')}`}
                  alt=""
                  loading="lazy"
                  className="relative size-[56%] object-contain"
                />
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}

/* ─────────────────────────── Link groups ─────────────────────────── */

function LinkGroup({ title, links }: (typeof profile.linkGroups)[number]) {
  return (
    <section className="mx-auto w-full max-w-3xl">
      <SectionTitle icon={title === 'Beyond the Code' ? <UserRound /> : title === 'Behind the Code' ? <Wrench /> : <Compass />}>
        {title}
      </SectionTitle>
      <div className="my-5 flex flex-col gap-3">
        {links.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            className="group flex items-center justify-between rounded-xl bg-neutral-100 p-3 px-5 ring ring-neutral-300 transition-colors hover:ring-neutral-400 dark:bg-neutral-900 dark:ring-neutral-700 dark:hover:ring-neutral-500"
          >
            <div>
              <h4 className="font-sans text-base font-semibold tracking-normal">{l.title}</h4>
              <p className="text-xs text-neutral-500">{l.description}</p>
            </div>
            <ArrowRight className="size-5 text-neutral-500 transition-transform group-hover:translate-x-1 group-hover:text-foreground" />
          </Link>
        ))}
      </div>
    </section>
  )
}

