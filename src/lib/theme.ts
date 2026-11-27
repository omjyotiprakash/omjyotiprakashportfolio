/* One place that reads, applies and stores the colour scheme, so the dock toggle,
   the command palette and the terminal all agree. The first paint is handled by
   the inline script in index.html, which reads the same key before CSS loads. */

export type Theme = 'light' | 'dark'

const KEY = 'ojp-theme'
/* Older builds of the palette and terminal stored the choice under this key. */
const LEGACY_KEY = 'theme'
const EVENT = 'ojp-theme-change'
/* Browser UI colour (mobile address bar), matching --background in theme.css. */
const CHROME_COLOR: Record<Theme, string> = { light: '#ffffff', dark: '#0a0a0a' }

export function storedTheme(): Theme | null {
  try {
    const v = localStorage.getItem(KEY) ?? localStorage.getItem(LEGACY_KEY)
    return v === 'dark' || v === 'light' ? v : null
  } catch {
    return null
  }
}

export function currentTheme(): Theme {
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
}

export function applyTheme(theme: Theme) {
  const root = document.documentElement
  root.classList.toggle('dark', theme === 'dark')
  root.style.colorScheme = theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', CHROME_COLOR[theme])
}

export function setTheme(theme: Theme) {
  applyTheme(theme)
  try {
    localStorage.setItem(KEY, theme)
    localStorage.removeItem(LEGACY_KEY)
  } catch {
    /* Private mode: the choice still holds for this visit. */
  }
  window.dispatchEvent(new CustomEvent<Theme>(EVENT, { detail: theme }))
}

export function toggleTheme(): Theme {
  const next: Theme = currentTheme() === 'dark' ? 'light' : 'dark'
  setTheme(next)
  return next
}

export function onThemeChange(listener: (theme: Theme) => void) {
  const handler = (e: Event) => listener((e as CustomEvent<Theme>).detail)
  window.addEventListener(EVENT, handler)
  return () => window.removeEventListener(EVENT, handler)
}
