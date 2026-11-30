import { Meta } from '@/components/Meta'
import { Showcase, orderedProjects } from '@/pages/Home'
import { QuoteCard } from '@/components/QuoteCard'

export default function Projects() {
  const ordered = orderedProjects()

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

        {/* The same stacking cards as the home page. */}
        <Showcase items={ordered} className="mt-10" />

        <QuoteCard page="projects" className="mt-24" />
      </main>
    </>
  )
}
