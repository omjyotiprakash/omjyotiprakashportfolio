import type { ReactNode } from 'react'
import { useLocation } from 'react-router'
import { scrollToElement } from '@/components/SmoothScroll'

/* An in-page jump that works from any route: on the page it scrolls normally,
   from elsewhere it navigates to "/" with the hash and lets the browser land. */
export function HashLink({
  to,
  className,
  children,
  onNavigate,
}: {
  to: string
  className?: string
  children: ReactNode
  onNavigate?: () => void
}) {
  const { pathname } = useLocation()
  const onHome = pathname === '/'

  return (
    <a
      href={onHome ? to : `/${to}`}
      className={className}
      onClick={(e) => {
        onNavigate?.()
        if (onHome) {
          const el = document.getElementById(to.replace('#', ''))
          if (!el) return
          // Skip the browser's instant jump so the glide starts from where you are.
          e.preventDefault()
          history.replaceState(history.state, '', to)
          scrollToElement(el)
        }
      }}
    >
      {children}
    </a>
  )
}
