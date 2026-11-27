import { Link } from 'react-router'
import { ArrowUpRight } from 'lucide-react'
import { profile } from '@/data/profile'
import { SocialGlyph } from '@/components/SocialIcons'

const explore = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/writing', label: 'Writing' },
  { to: '/experience', label: 'Experience' },
  { to: '/engineering', label: 'Engineering' },
  { to: '/lab', label: 'Lab' },
  { to: '/now', label: 'Now' },
  { to: '/uses', label: 'Uses' },
  { to: '/studio', label: 'Studio' },
  { to: '/contact', label: 'Contact' },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-neutral-200 bg-neutral-50 pb-24 dark:border-neutral-800 dark:bg-neutral-900">
      <section className="mx-auto w-full max-w-3xl px-5 pt-16 pb-8 sm:pt-24">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div>
            <p className="mb-5 font-mono text-xs tracking-[0.2em] text-neutral-500 uppercase">Got an idea worth building?</p>
            <Link
              to="/contact"
              className="group inline-flex shrink-0 items-start gap-2 text-5xl leading-none tracking-tight sm:text-7xl"
            >
              Say hello
              <ArrowUpRight className="size-8 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 sm:size-12" strokeWidth={1.5} />
            </Link>
          </div>
          <p className="max-w-3xs text-sm leading-6 text-neutral-500">
            Full-stack developer from Odisha, turning messy real-world problems into calm, reliable software.
          </p>
        </div>

        <div className="my-12 h-px bg-neutral-200 sm:my-16 dark:bg-neutral-800" />

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <p className="mb-4 font-mono text-xs tracking-widest text-neutral-500 uppercase">Pages</p>
            <nav className="flex flex-wrap gap-x-5 gap-y-3">
              {explore.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="text-sm text-neutral-500 transition-colors hover:text-black dark:hover:text-white"
                >
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>
          <div className="sm:justify-self-end">
            <p className="mb-4 font-mono text-xs tracking-widest text-neutral-500 uppercase">Find me on</p>
            <div className="grid grid-cols-5 items-center gap-4">
              {profile.socials.map((s) => (
                <a
                  key={s.href}
                  href={s.href}
                  target={s.href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  title={s.label}
                  className="w-fit rounded-md border border-neutral-300 bg-white p-1 text-neutral-500 transition-colors hover:text-black dark:border-neutral-700/60 dark:bg-black/50 dark:hover:text-white"
                >
                  <SocialGlyph icon={s.icon} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-neutral-200 pt-6 text-sm text-neutral-600 sm:flex-row sm:items-center sm:justify-between dark:border-neutral-800">
          <span>© {new Date().getFullYear()} {profile.displayName}. All rights reserved.</span>
          <span>Hand-built in Odisha with React &amp; Tailwind.</span>
        </div>
      </section>
    </footer>
  )
}
