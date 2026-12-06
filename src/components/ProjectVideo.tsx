import { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'

/* A silent looping project clip that loads and plays only while it is on
   screen. With reduced motion it stays on its poster frame, which sits beside
   the clip as <name>-poster.webp. */
export function ProjectVideo({ src, title, className }: { src: string; title: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const video = ref.current
    if (!video || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const seen = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {})
      else video.pause()
    })
    seen.observe(video)
    return () => seen.disconnect()
  }, [])
  return (
    <video
      ref={ref}
      src={src}
      poster={src.replace(/\.mp4$/, '-poster.webp')}
      muted
      loop
      playsInline
      preload="none"
      aria-label={`${title} in action`}
      className={cn('skeleton size-full object-cover', className)}
    />
  )
}
