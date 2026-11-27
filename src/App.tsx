import { lazy, Suspense, useEffect } from 'react'
import { Route, Routes } from 'react-router'
import Home from '@/pages/Home'
import { Dock } from '@/components/Dock'
import { SiteFooter } from '@/components/SiteFooter'
import { SmoothScroll } from '@/components/SmoothScroll'
import { Toaster } from '@/components/ui/sonner'

// Code-split pages: the first visit only downloads the home page…
const pages = {
  About: () => import('@/pages/About'),
  Projects: () => import('@/pages/Projects'),
  ProjectCaseStudy: () => import('@/pages/ProjectCaseStudy'),
  Engineering: () => import('@/pages/Engineering'),
  Writing: () => import('@/pages/Writing'),
  ArticleDetail: () => import('@/pages/ArticleDetail'),
  Lab: () => import('@/pages/Lab'),
  Now: () => import('@/pages/Now'),
  Experience: () => import('@/pages/Experience'),
  Uses: () => import('@/pages/Uses'),
  Contact: () => import('@/pages/Contact'),
  Studio: () => import('@/pages/Studio'),
}
const About = lazy(pages.About)
const Projects = lazy(pages.Projects)
const ProjectCaseStudy = lazy(pages.ProjectCaseStudy)
const Engineering = lazy(pages.Engineering)
const Writing = lazy(pages.Writing)
const ArticleDetail = lazy(pages.ArticleDetail)
const Lab = lazy(pages.Lab)
const Now = lazy(pages.Now)
const Experience = lazy(pages.Experience)
const Uses = lazy(pages.Uses)
const Contact = lazy(pages.Contact)
const Studio = lazy(pages.Studio)
const NotFound = lazy(() => import('@/pages/NotFound'))

// …then, once the browser is idle, every other page is fetched in the
// background so tapping a link switches instantly (no loading screen).
function usePrefetchPages() {
  useEffect(() => {
    const run = () => Object.values(pages).forEach((load) => load().catch(() => {}))
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => number }
    if (w.requestIdleCallback) w.requestIdleCallback(run)
    else setTimeout(run, 1500)
  }, [])
}

function RouteFallback() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-content items-center justify-center px-gutter py-24">
      <div className="flex items-center gap-3 font-mono text-xs text-muted-foreground">
        <span className="size-2 animate-ping rounded-full bg-primary" />
        <span>Loading resource...</span>
      </div>
    </div>
  )
}

export default function App() {
  usePrefetchPages()
  return (
    <div className="mx-auto flex min-h-dvh max-w-[110rem] flex-col bg-background text-foreground antialiased selection:bg-primary/20 selection:text-primary">
      {/* Skip to Content for Accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-primary-foreground focus:shadow-lg"
      >
        Skip to main content
      </a>

      <SmoothScroll />
      <Dock />

      <div id="main-content" className="flex-1">
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="projects" element={<Projects />} />
            <Route path="projects/:slug" element={<ProjectCaseStudy />} />
            <Route path="engineering" element={<Engineering />} />
            <Route path="writing" element={<Writing />} />
            <Route path="writing/:slug" element={<ArticleDetail />} />
            <Route path="lab" element={<Lab />} />
            <Route path="now" element={<Now />} />
            <Route path="experience" element={<Experience />} />
            <Route path="uses" element={<Uses />} />
            <Route path="contact" element={<Contact />} />
            <Route path="studio" element={<Studio />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </div>

      <SiteFooter />
      <Toaster position="bottom-right" />
    </div>
  )
}
