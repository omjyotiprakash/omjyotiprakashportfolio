import { profile } from '@/data/profile'
import { cn } from '@/lib/utils'

/* Quote card used at the bottom of the Projects and Contact pages.
   Each page has its own quote — edit them in src/data/profile.ts → quotes. */
export function QuoteCard({ page, className }: { page: keyof typeof profile.quotes; className?: string }) {
  const quote = profile.quotes[page]
  return (
    <figure
      className={cn(
        'relative overflow-hidden rounded-2xl border border-neutral-200 px-6 py-10 sm:px-12 sm:py-12 dark:border-neutral-800',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 left-4 font-serif text-[6rem] leading-none text-neutral-200 select-none sm:-top-6 sm:left-10 sm:text-[13rem] dark:text-neutral-800"
      >
        &ldquo;
      </span>
      <blockquote className="relative pt-6 text-center font-serif text-2xl italic sm:pt-0 sm:pl-28 sm:text-left sm:text-3xl">
        &ldquo;{quote.text}&rdquo;
      </blockquote>
      <figcaption className="relative mt-4 text-center font-hand text-2xl text-neutral-500 sm:text-right">
        — {quote.author}
      </figcaption>
    </figure>
  )
}
