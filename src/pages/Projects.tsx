import { Meta } from '@/components/Meta'
import { FeaturedProject, ProjectCard, projectOrder } from '@/pages/Home'
import { projects } from '@/data/site'
import { QuoteCard } from '@/components/QuoteCard'
import type { Project } from '@/types'

export default function Projects() {
  // Same order as the home page, then anything not listed there.
  const ordered = [
    ...projectOrder.map((slug) => projects.find((p) => p.slug === slug)).filter((p): p is Project => Boolean(p)),
    ...projects.filter((p) => !projectOrder.includes(p.slug)),
  ]

  return (
    <>
      <Meta
        title="Projects — Om Jyoti Prakash"
        description="Products built end-to-end by Om Jyoti Prakash: QuickNote (social platform for movie, TV and book fans), AMDox ERP (finance, HR and supply chain) and BookMyMeals (tiffin subscription marketplace)."
      />

      <main className="mx-auto w-full max-w-3xl px-4 pt-14 pb-28 md:px-6 md:pt-20 lg:px-0">
        <header className="border-b border-neutral-200 pb-10 dark:border-neutral-800">
          <h1 className="font-serif text-6xl leading-none italic sm:text-7xl">Work</h1>
          <p className="mt-4 text-lg text-neutral-500">Real products for real people, designed, built and deployed end to end.</p>
        </header>

        {/* Same layout as the home page: one featured card, the rest two per row. */}
        {ordered[0] && (
          <div className="mt-10">
            <FeaturedProject p={ordered[0]} />
          </div>
        )}
        <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-6">
          {ordered.slice(1).map((p, i) => (
            <ProjectCard key={p.slug} p={p} index={i + 2} />
          ))}
        </div>

        <QuoteCard page="projects" className="mt-24" />
      </main>
    </>
  )
}
