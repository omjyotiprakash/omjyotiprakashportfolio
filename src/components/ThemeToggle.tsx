import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { cn } from '@/lib/utils'
import { applyTheme, currentTheme, onThemeChange, storedTheme, toggleTheme, type Theme } from '@/lib/theme'

/* The visitor's choice is theirs: it is stored, and it survives a reload. With
   nothing stored the site stays on the light scheme it was designed around.
   index.html applies a stored choice before first paint; this keeps the icon in
   sync when the palette or terminal switches the theme too. */
export function ThemeToggle({ className }: { className?: string }) {
  const [theme, setThemeState] = useState<Theme>(() => storedTheme() ?? currentTheme())

  useEffect(() => {
    // Fallback in case the inline script in index.html did not run.
    if (currentTheme() !== theme) applyTheme(theme)
    return onThemeChange(setThemeState)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function toggle() {
    setThemeState(toggleTheme())
  }

  const target = theme === 'dark' ? 'light' : 'dark'

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${target} theme`}
      title={`Switch to ${target} theme`}
      className={cn(
        'group inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors duration-[var(--motion-fast)] hover:border-foreground/30 hover:text-foreground',
        className,
      )}
    >
      <span className="relative inline-flex size-5 items-center justify-center">
        <Sun
          aria-hidden="true"
          className="absolute size-[1.05rem] scale-100 rotate-0 transition-[transform,opacity] duration-[var(--motion-fast)] group-hover:scale-110 [.dark_&]:scale-50 [.dark_&]:opacity-0"
        />
        <Moon
          aria-hidden="true"
          className="absolute size-[1.05rem] scale-50 opacity-0 transition-[transform,opacity] duration-[var(--motion-fast)] group-hover:scale-110 [.dark_&]:scale-100 [.dark_&]:opacity-100"
        />
      </span>
    </button>
  )
}
